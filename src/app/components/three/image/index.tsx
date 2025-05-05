"use client";
import { useThreeReady } from "@/hooks/useThreeReady";
import threeStore from "@/libs/three/store";
import { useEffect, useRef } from "react";
import { ClampToEdgeWrapping, LinearFilter, Mesh, UniformsUtils } from "three";
import "./style.scss";

interface GLImageOptions {
  texture: string;
}

interface GLImageProps {
  options: GLImageOptions;
  debug?: boolean;
}

export function GLImage({ options, debug }: GLImageProps) {
  const dom = useRef<HTMLDivElement>(null);
  const { loader, ready, scene, geometry, shader, items } = useThreeReady();

  useEffect(() => {
    if (!ready) return;

    loader.load(options.texture, (texture) => {
      texture.minFilter = LinearFilter;
      texture.magFilter = LinearFilter;
      texture.wrapS = ClampToEdgeWrapping;
      texture.wrapT = ClampToEdgeWrapping;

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

      return () => {
        imageShader.dispose();
        mesh.geometry.dispose();
        scene?.remove(mesh);
      };
    });
  }, [ready]);

  return (
    <div
      ref={dom}
      className={`gl-image ${debug ? "debug" : ""}`}
      data-options={options}
    />
  );
}

