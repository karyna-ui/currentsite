"use client";
import { useThreeReady } from "@/hooks/useThreeReady";
import { useEffect, useRef } from "react";
import Tempus from "tempus";
import { Mesh, UniformsUtils, Vector2 } from "three";
import { lerp } from "three/src/math/MathUtils.js";
import { useIntersectionObserver } from "usehooks-ts";
import "./style.scss";
interface GLImageOptions {
  texture: string;
  heatMap?: string;
}

interface GLImageProps {
  options: GLImageOptions;
  debug?: boolean;
}

export function GLImage({ options, debug }: GLImageProps) {
  const isHoverRef = useRef(false);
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
      texture.needsUpdate = true;

      const imageShader = shader.clone();

      imageShader.uniforms = UniformsUtils.clone(shader.uniforms);
      imageShader.uniforms.u_contain.value = options.heatMap ? false : true;
      imageShader.uniforms.u_texture.value = texture;
      if (options.heatMap) {
        imageShader.uniforms.u_gradient.value = loader.load(options.heatMap);
      }
      // imageShader.uniforms.u_gradient.value = threeStore.gradient;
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
        mouseN.lerp(tmpMouse, 0.05);

        // Calculate mouse velocity
        const prevMousePos = imageShader.uniforms.u_mouseN.value.clone();
        const velocity = mouseN.distanceTo(prevMousePos);

        // Normalize velocity to a 0-1 range
        // Using a threshold to cap the maximum velocity
        const maxVelocity = 0.05;
        const normalizedVelocity = Math.min(velocity / maxVelocity, 1);
        console.log(normalizedVelocity);

        // Update velocity uniform

        imageShader.uniforms.u_mouseN.value.copy(mouseN);
        imageShader.uniforms.u_velocity.value = lerp(
          imageShader.uniforms.u_velocity.value,
          normalizedVelocity,
          0.5
        );
      };

      const unsubscribe = Tempus.add(update);

      return () => {
        unsubscribe?.();
        imageShader.dispose();
        mesh.geometry.dispose();
        scene?.remove(mesh);
      };
    });
  }, [ready]);

  return (
    <div
      ref={ref}
      className={`gl-image ${debug ? "debug" : ""}`}
      onMouseEnter={() => {
        isHoverRef.current = true;
      }}
      onMouseLeave={() => {
        isHoverRef.current = false;
      }}
    >
      <div ref={dom} data-options={options} className="absolute inset-0" />
    </div>
  );
}
