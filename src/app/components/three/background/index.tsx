"use client";

import { useThreeReady } from "@/hooks/useThreeReady";
import { useEffect, useRef } from "react";
import Tempus from "tempus";
import { Mesh, UniformsUtils, Vector2 } from "three";
import { lerp } from "three/src/math/MathUtils.js";
import fragmentShader from "./glsl/fragment.glsl";
import vertexShader from "./glsl/vertex.glsl";
import "./style.scss";
interface BackgroundProps {
  className?: string;
  full?: boolean;
  scale?: number;
}

export function GLBackground({
  className = "",
  full = false,
  scale = 1,
}: BackgroundProps) {
  const dom = useRef<HTMLDivElement>(null);

  const { geometry, ready, items, scene, shader } = useThreeReady();
  const imageShader = shader.clone();
  imageShader.fragmentShader = fragmentShader;
  imageShader.vertexShader = vertexShader;
  imageShader.uniforms = UniformsUtils.clone(shader.uniforms);
  imageShader.uniforms.u_full = { value: full ? 1 : 0 };
  imageShader.uniforms.u_scale = { value: scale };

  useEffect(() => {
    if (!ready) return;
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

    const mouse = new Vector2(0, 0);
    const mouseN = new Vector2(0, 0);
    const tmpMouse = new Vector2(0, 0);
    const update = () => {
      mouse.copy(imageShader.uniforms.u_mouseP.value);
      // Get the element and its bounding rectangle
      const element = dom.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const localX = Math.min(
        Math.max((mouse.x - rect.left) / rect.width, 0),
        1
      );
      const localY = Math.min(
        Math.max(1 - (mouse.y - rect.top) / rect.height, 0),
        1
      );

      tmpMouse.set(localX, localY);
      mouseN.lerp(tmpMouse, 0.1);

      // Calculate mouse velocity
      const prevMousePos = imageShader.uniforms.u_mouseN.value.clone();
      const velocity = mouseN.distanceTo(prevMousePos);

      // Normalize velocity to a 0-1 range
      // Using a threshold to cap the maximum velocity
      const maxVelocity = 0.05;
      const normalizedVelocity = Math.min(velocity / maxVelocity, 1);

      // Update velocity uniform

      imageShader.uniforms.u_velocity.value = lerp(
        imageShader.uniforms.u_velocity.value,
        normalizedVelocity,
        0.1
      );
      imageShader.uniforms.u_mouseN.value.copy(mouseN);
    };

    mesh.frustumCulled = false;
    scene?.add(mesh);
    const callback = Tempus.add(update);

    return () => {
      callback?.();
      shader.dispose();
      mesh.geometry.dispose();
      scene?.remove(mesh);
    };
  }, [ready]);

  return <div ref={dom} className={`gl-background ${className}`} />;
}
