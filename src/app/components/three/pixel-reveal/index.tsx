"use client";
import { useThreeReady } from "@/hooks/useThreeReady";
import { useEffect, useRef } from "react";
import Tempus from "tempus";
import { Mesh, UniformsUtils } from "three";
import { useIntersectionObserver } from "usehooks-ts";
import fragmentShader from "./glsl/fragment.glsl";
import vertexShader from "./glsl/vertex.glsl";
import "./style.scss";

interface GLPixelRevealOptions {
  texture: string;
  contain?: boolean;
  dynamic?: boolean;
}

interface GLPixelRevealProps {
  options: GLPixelRevealOptions;
  debug?: boolean;
  className?: string;
}

export function GLPixelReveal({
  options,
  debug,
  className,
}: GLPixelRevealProps) {
  const dom = useRef<HTMLDivElement>(null);
  const { loader, ready, scene, geometry, shader, items } = useThreeReady();
  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0,
  });

  const isIntersectingRef = useRef(isIntersecting);

  const glInitialized = useRef(false);

  useEffect(() => {
    isIntersectingRef.current = isIntersecting;
  }, [isIntersecting]);

  useEffect(() => {
    if (!ready || !dom.current || glInitialized.current) return;
    glInitialized.current = true;

    const imageShader = shader.clone();
    imageShader.vertexShader = vertexShader;
    imageShader.fragmentShader = fragmentShader;
    imageShader.uniforms = UniformsUtils.clone(shader.uniforms);
    imageShader.uniforms.u_texture.value = loader.load(options.texture);
    imageShader.uniforms.u_contain.value = options.contain;

    imageShader.uniforms.u_glitchInterval.value = 1;
    imageShader.uniforms.u_glitchFrequency.value = 2;
    imageShader.uniforms.u_bands.value = 8.0;

    imageShader.uniforms.u_size.value =
      dom.current.clientWidth / dom.current.clientHeight;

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
      dynamic: options.dynamic,
    });

    mesh.frustumCulled = false;
    scene?.add(mesh);

    const update = () => {
      if (!isIntersectingRef.current || !imageShader.uniforms.u_texture.value)
        return;

      if (debug) console.log(imageShader.uniforms.u_progress.value);

      const image = imageShader.uniforms.u_texture.value.image;
      imageShader.uniforms.u_size.value = image
        ? image.width / image.height
        : 1;

      // Calculate visibility progress based on element's position in viewport
      if (dom.current) {
        const rect = dom.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const padding = 0; // 50px padding

        const visibleTop = Math.max(0, rect.top - padding);
        const visibleBottom = Math.min(windowHeight, rect.bottom + padding);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);

        const progress = visibleHeight / (rect.height + 2 * padding);

        // Determine if element is disappearing from top or bottom
        const isDisappearingFromTop =
          rect.bottom < windowHeight && rect.top < 0;

        const isDown = isDisappearingFromTop ? 1 : -1;

        imageShader.uniforms.u_progress.value = progress;
        imageShader.uniforms.u_direction.value = isDown;
      }
    };

    const unsubscribe = Tempus.add(update);

    return () => {
      unsubscribe?.();
      imageShader.dispose();
      mesh.geometry.dispose();
      scene?.remove(mesh);
    };
  }, [ready]);

  return (
    <div
      ref={ref}
      className={`gl-image gl-pixel-reveal ${
        debug ? "debug" : ""
      } ${className}`}
    >
      <div ref={dom} data-options={options} className="absolute inset-0" />
    </div>
  );
}
