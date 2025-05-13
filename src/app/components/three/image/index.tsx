"use client";
import { useMousePosition } from "@/hooks/useMouse";
import { useThreeReady } from "@/hooks/useThreeReady";
import threeStore from "@/libs/three/store";
import { useEffect, useRef } from "react";
import Tempus from "tempus";
import { Mesh, UniformsUtils, Vector2 } from "three";
import { useIntersectionObserver } from "usehooks-ts";
import "./style.scss";
interface GLImageOptions {
  texture: string;
}

interface GLImageProps {
  options: GLImageOptions;
  debug?: boolean;
}

export function GLImage({ options, debug }: GLImageProps) {
  const { position } = useMousePosition();
  const dom = useRef<HTMLDivElement>(null);
  const { loader, ready, scene, geometry, shader, items } = useThreeReady();
  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0,
  });

  const isIntersectingRef = useRef(isIntersecting);

  useEffect(() => {
    isIntersectingRef.current = isIntersecting;
  }, [isIntersecting]);

  useEffect(() => {
    if (!ready) return;

    loader.load(options.texture, (texture) => {
      //texture.wrapS = ClampToEdgeWrapping;
      //texture.wrapT = ClampToEdgeWrapping;
      texture.needsUpdate = true;

      const imageShader = shader.clone();
      imageShader.uniforms = UniformsUtils.clone(shader.uniforms);
      imageShader.uniforms.u_texture.value = texture;
      imageShader.uniforms.u_gradient.value = threeStore.gradient;
      imageShader.uniforms.u_size.value =
        texture.image.width / texture.image.height;

      const mesh = new Mesh(geometry, imageShader);

      items.push({
        dom: dom.current as HTMLElement,
        mesh,
        shader: imageShader,
        width: 1,
        height: 1,
        x: 0,
        y: 0,
        top: 0,
      });

      mesh.frustumCulled = false;
      scene?.add(mesh);

      const tmp = new Vector2(0, 0);
      const mouse = new Vector2(0, 0);
      const update = () => {
        const element = dom.current;
        if (!element) return;

        const rect = element.getBoundingClientRect();

        // Mouse in screen coords
        const { x, y } = position.current; // ← from useMousePosition ref

        // Calculate mouse relative to element
        const localX = (x - rect.left) / rect.width;
        const localY = (y - rect.top) / rect.height;

        // Optional: Clamp between 0 and 1
        const clampedX = Math.min(Math.max(localX, 0), 1);
        const clampedY = Math.min(Math.max(localY, 0), 1);
        tmp.set(clampedX, 1 - clampedY);
        mouse.lerpVectors(mouse, tmp, 0.15);

        imageShader.uniforms.u_mouse.value.copy(mouse);
        imageShader.uniforms.u_velocity.value = 1;
      };

      const unsubscribe = Tempus.add(update);

      return () => {
        unsubscribe?.();
        imageShader.dispose();
        mesh.geometry.dispose();
        scene?.remove(mesh);
      };
    });
  }, [
    ready,
    geometry,
    items,
    loader,
    options.texture,
    position,
    scene,
    shader,
  ]);

  return (
    <div ref={ref} className={`gl-image ${debug ? "debug" : ""}`}>
      <div ref={dom} data-options={options} className="absolute inset-0" />
    </div>
  );
}
