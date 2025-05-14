"use client";

import { useThreeReady } from "@/hooks/useThreeReady";
import { useEffect, useRef } from "react";
import { Mesh, UniformsUtils } from "three";
import fragmentShader from "./glsl/fragment.glsl";
import vertexShader from "./glsl/vertex.glsl";
import "./style.scss";

interface BackgroundProps {
  className?: string;
}

export function GLBackground({ className = "" }: BackgroundProps) {
  const dom = useRef<HTMLDivElement>(null);
  const { geometry, ready, items, scene, shader } = useThreeReady();
  const imageShader = shader.clone();
  imageShader.fragmentShader = fragmentShader;
  imageShader.vertexShader = vertexShader;
  imageShader.uniforms = UniformsUtils.clone(shader.uniforms);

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

    mesh.frustumCulled = false;
    scene?.add(mesh);

    return () => {
      shader.dispose();
      mesh.geometry.dispose();
      scene?.remove(mesh);
    };
  }, [ready]);

  return <div ref={dom} className={`gl-background ${className}`} />;
}
