"use client";
import { useThreeReady } from "@/hooks/useThreeReady";
import threeStore from "@/libs/three/store";
import { useEffect, useRef, useState } from "react";
import Tempus from "tempus";
import {
  Camera,
  ClampToEdgeWrapping,
  LinearFilter,
  Scene,
  Vector2,
  WebGLRenderer,
} from "three";
import { useWindowSize } from "usehooks-ts";
import "./style.scss";

export function Three() {
  const { items, loader } = useThreeReady();
  const [ready, setReady] = useState(false);
  const sceneRef = useRef<Scene | null>(null);
  const cameraRef = useRef<Camera | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<WebGLRenderer | null>(null);
  const { width = 0, height = 0 } = useWindowSize();

  const resolution = useRef(new Vector2(width, height));
  const scrollOffset = useRef(new Vector2(0, 0));
  const padding = 0;
  let time = 0;
  let strength = 0;
  let previousScroll = 0;

  const updateStrength = (scrollDelta: number, dt: number) => {
    const targetStrength = (Math.abs(scrollDelta) * 10) / height;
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

      scrollOffset.current.set(0, scroll - height * padding);
    }
  };

  const updateCanvasPosition = () => {
    if (canvasRef.current) {
      canvasRef.current.style.transform = `translate(${scrollOffset.current.x}px, ${scrollOffset.current.y}px)`;
    }
  };

  const updateItemPositions = () => {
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

  const animate = (t: number, _dt: number) => {
    if (sceneRef.current && cameraRef.current) {
      const scroll = window.scrollY;
      const scrollDelta = previousScroll - scroll;

      const newTime = performance.now() / 1000;
      const dt = newTime - time;
      time = newTime;

      updateStrength(scrollDelta, dt);
      updateUniforms(dt, scroll);
      updateCanvasPosition();
      updateMeshes();

      rendererRef.current?.render(sceneRef.current, cameraRef.current);
      previousScroll = scroll;
    }
  };

  useEffect(() => {
    let isCancelled = false;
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
    renderer.setPixelRatio(1.5);
    renderer.setSize(width, height);

    threeStore.emitter.emit("ready");
    const unsubscribe = Tempus.add(animate, { priority: -10 });

    time = performance.now() / 1000;
    loader.load("/textures/gradient-map.png", (texture) => {
      if (isCancelled) return;
      texture.minFilter = LinearFilter;
      texture.magFilter = LinearFilter;
      texture.wrapS = ClampToEdgeWrapping;
      texture.wrapT = ClampToEdgeWrapping;
      threeStore.gradient = texture;

      setTimeout(() => {
        setReady(true);
      }, 1000);
    });

    return () => {
      isCancelled = true;
      unsubscribe?.();
      renderer.dispose();
    };
  }, []);

  // Resize the renderer when the window size changes
  useEffect(() => {
    if (rendererRef.current && canvasRef.current) {
      const canvasHeight = height * (1 + padding * 2);

      rendererRef.current.setSize(width, canvasHeight);
      canvasRef.current.style.width = `${width}px`;
      canvasRef.current.style.height = `${canvasHeight}px`;

      resolution.current.set(width, canvasHeight);
      scrollOffset.current.set(0, window.scrollY || 0);

      updateItemPositions();
    }
  }, [width, height, ready]);

  return <canvas ref={canvasRef} />;
}

