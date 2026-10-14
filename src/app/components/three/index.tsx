"use client";
import { useMousePosition } from "@/hooks/useMouse";
import { useThreeReady } from "@/hooks/useThreeReady";
import { useLenis } from "@/libs/lenis";
import threeStore, { iItem } from "@/libs/three/store";
import { useEffect, useRef, useState } from "react";
import Tempus from "tempus";
import { Camera, Scene, Vector2, WebGLRenderer } from "three";
import "./style.scss";
export function Three() {
  const { position } = useMousePosition();
  const { items } = useThreeReady();
  const [ready, setReady] = useState(false);
  const sceneRef = useRef<Scene | null>(null);
  const cameraRef = useRef<Camera | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<WebGLRenderer | null>(null);

  const lenis = useLenis();
  const resolution = useRef(new Vector2(window.innerWidth, window.innerHeight));
  const scrollOffset = useRef(new Vector2(0, 0));
  const padding = 0;
  let strength = 0;
  let previousScroll = 0;

  const updateStrength = (scrollDelta: number, dt: number) => {
    const targetStrength = (Math.abs(scrollDelta) * 10) / window.innerHeight;
    strength *= Math.exp(-dt * 10);
    strength += Math.min(targetStrength, 5);
  };

  const updateUniforms = (dt: number, scroll: number) => {
    for (let i = 0; i < items.length; i++) {
      const item = items[i];

      item.shader.uniforms.u_time.value += dt;
      item.shader.uniforms.u_strength.value = Math.min(1, strength);
      item.shader.uniforms.u_resolution.value.copy(resolution.current);
      item.shader.uniforms.u_scrollOffset.value.copy(scrollOffset.current);
      item.shader.uniforms.u_mouseP.value.copy(position.current);
      scrollOffset.current.set(0, scroll - window.innerHeight * padding);
    }
  };

  const updateCanvasPosition = () => {
    if (canvasRef.current) {
      if (lenis && lenis.progress <= 1) {
        canvasRef.current.style.transform = `translate(${scrollOffset.current.x}px, ${scrollOffset.current.y}px)`;
      }
    }
  };

  const updateItemPositions = (item: iItem | undefined) => {
    if (!item) {
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const rect = item.dom.getBoundingClientRect();

        item.width = rect.width;
        item.height = rect.height;
        item.x = rect.left + scrollOffset.current.x;
        item.y = rect.top + scrollOffset.current.y;

        item.shader.uniforms.u_domWH.value.set(item.width, item.height);
        item.shader.uniforms.u_aspect.value = rect.width / rect.height;
      }
    } else {
      const rect = item.dom.getBoundingClientRect();

      item.width = rect.width;
      item.height = rect.height;
      item.x = rect.left + scrollOffset.current.x;
      item.y = rect.top + scrollOffset.current.y;

      item.shader.uniforms.u_domWH.value.set(item.width, item.height);
      item.shader.uniforms.u_aspect.value = rect.width / rect.height;
    }
  };

  const updateMeshes = () => {
    const canvasTop = scrollOffset.current.y;
    const canvasBottom = canvasTop + resolution.current.y;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];

      item.shader.uniforms.u_domXY.value.set(item.x, item.y);

      item.mesh.visible =
        item.y < canvasBottom && item.y + item.height > canvasTop;
    }
  };

  let lastItemsLength = items.length;
  // Most redesigned pages register no WebGL images, but this loop still drew
  // the full-screen canvas every frame. With nothing to show, clear it once
  // and then skip the per-frame work until an item registers.
  let idleCleared = false;
  const animate = (t: number, dt: number) => {
    if (sceneRef.current && cameraRef.current) {
      if (items.length === 0) {
        if (!idleCleared) {
          rendererRef.current?.render(sceneRef.current, cameraRef.current);
          idleCleared = true;
        }
        previousScroll = window.scrollY;
        return;
      }
      idleCleared = false;

      const scroll = window.scrollY;
      const scrollDelta = previousScroll - scroll;
      scrollOffset.current.y = window.scrollY;

      // updateItemPositions();

      if (lastItemsLength !== items.length) {
        lastItemsLength = items.length;
        onResize();
      }

      for (let i = 0; i < items.length; i++) {
        if (items[i].dynamic) {
          updateItemPositions(items[i]);
        }
      }

      updateStrength(scrollDelta, dt);
      updateUniforms(dt, scroll);
      updateCanvasPosition();
      updateMeshes();

      rendererRef.current?.render(sceneRef.current, cameraRef.current);
      previousScroll = scroll;
    }
  };

  const onResize = () => {
    if (rendererRef.current && canvasRef.current) {
      const canvasHeight = window.innerHeight * (1 + padding * 2);
      resolution.current.set(window.innerWidth, canvasHeight);

      rendererRef.current.setSize(window.innerWidth, canvasHeight);
      canvasRef.current.style.width = `${window.innerWidth}px`;
      canvasRef.current.style.height = `${canvasHeight}px`;

      scrollOffset.current.y = window.scrollY;

      updateItemPositions(undefined);
    }
  };

  useEffect(() => {
    if (rendererRef.current) return; // Already initialized

    const canvas = canvasRef.current as HTMLCanvasElement;
    const renderer = new WebGLRenderer({ canvas, alpha: true });
    const scene = new Scene();
    const camera = new Camera();

    sceneRef.current = scene;
    cameraRef.current = camera;
    rendererRef.current = renderer;

    threeStore.scene = scene;
    threeStore.camera = camera;
    threeStore.renderer = renderer;

    // renderer.setClearColor(0x000000);
    // Cap at the device's actual pixel ratio — a fixed 2 renders 4x the
    // pixels on 1x displays and dominates GPU time on low-end mobiles.
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    // renderer.setSize(window.innerWidth, window.innerHeight);

    threeStore.emitter.emit("ready");
    const unsubscribe = Tempus.add(animate, { priority: 1 });

    setTimeout(() => {
      setReady(true);
    }, 500);

    if (window.ResizeObserver) {
      new ResizeObserver(onResize).observe(document.documentElement);
    }

    return () => {
      unsubscribe?.();
      renderer.dispose();
      sceneRef.current = null;
      cameraRef.current = null;
      rendererRef.current = null;
    };
  }, []);

  // Resize the renderer when the window size changes
  useEffect(onResize, [ready]);

  return <canvas ref={canvasRef} />;
}
