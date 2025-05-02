"use client";
import { useThreeReady } from "@/hooks/useThreeReady";
import { useEffect, useRef } from "react";
import { Mesh, UniformsUtils } from "three";
import "./style.scss";

interface GLImageProps {
  options?: object;
  debug?: boolean;
}

export function GLImage({ options, debug }: GLImageProps) {
  const dom = useRef<HTMLDivElement>(null);
  const { ready, scene, geometry, shader, items } = useThreeReady();

  useEffect(() => {
    if (!ready) return;

    const imageShader = shader.clone();
    imageShader.uniforms = UniformsUtils.clone(shader.uniforms);
    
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
      imageShader.dispose();
      mesh.geometry.dispose();
      scene?.remove(mesh);
    };
  }, [ready]);

  return (
    <div
      ref={dom}
      className={`gl-image ${debug ? "debug" : ""}`}
      data-options={options}
    />
  );
}

