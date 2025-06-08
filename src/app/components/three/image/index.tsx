"use client";

import { useTheme } from "@/hooks/ThemeProvider";
import useBreakpoints from "@/hooks/useBreakpoints";
import { useThreeReady } from "@/hooks/useThreeReady";
import { useEffect, useRef } from "react";
import Tempus from "tempus";
import { Mesh, ShaderMaterial, UniformsUtils, Vector2 } from "three";
import { clamp, lerp } from "three/src/math/MathUtils.js";
import { useIntersectionObserver } from "usehooks-ts";
import "./style.scss";

interface GLImageOptions {
  texture: string;
  heatMap?: string;
  contain?: boolean;
  dynamic?: boolean;
  radius?: number;
  hover?: boolean;
  autoplay?: boolean;
  lightMode?: boolean;
}

interface GLImageProps {
  options: GLImageOptions;
  debug?: boolean;
}

export function GLImage({ options, debug }: GLImageProps) {
  const { theme } = useTheme();
  const isHoverRef = useRef(options.dynamic);
  const isMouseHoverRef = useRef(false);
  const dom = useRef<HTMLDivElement>(null);
  const { loader, ready, scene, geometry, shader, items } = useThreeReady();
  const { isIntersecting, ref } = useIntersectionObserver({ threshold: 0 });
  const isIntersectingRef = useRef(isIntersecting);
  const shaderRef = useRef<ShaderMaterial>(null);
  const isDesktop = useBreakpoints();

  useEffect(() => {
    isIntersectingRef.current = isIntersecting;
  }, [isIntersecting]);

  useEffect(() => {
    if (!options.lightMode) return;
    if (!shaderRef.current) return;
    shaderRef.current.uniforms.u_lightMode.value = theme === "light";
  }, [theme]);

  useEffect(() => {
    if (!ready || !dom.current) return;

    // Initialize uniforms
    const imageShader = shader.clone();
    shaderRef.current = imageShader;
    imageShader.uniforms = UniformsUtils.clone(shader.uniforms);

    imageShader.uniforms.u_radius.value = options.radius || 1;
    imageShader.uniforms.u_heatmap.value = !!options.heatMap;
    imageShader.uniforms.u_contain.value = !!options.contain;
    imageShader.uniforms.u_texture.value = loader.load(options.texture);

    if (options.lightMode) {
      imageShader.uniforms.u_lightMode.value = theme === "light";
    }

    if (options.heatMap) {
      imageShader.uniforms.u_gradient.value = loader.load(options.heatMap);
    }

    const rect = dom.current.getBoundingClientRect();
    imageShader.uniforms.u_size.value = rect.width / rect.height;

    const mesh = new Mesh(geometry, imageShader);
    mesh.frustumCulled = false;
    scene?.add(mesh);

    items.push({
      dom: dom.current,
      mesh,
      shader: imageShader,
      width: 1,
      height: 1,
      x: 0,
      y: 0,
      top: 0,
    });

    // Animation and interaction
    const mouse = new Vector2();
    const mouseN = new Vector2();
    const tmpMouse = new Vector2();
    let hoverLerp = 0;

    let lastMouseMove = Date.now();
    let autoplayTime = 0;
    const autoplayOffset = Math.random() * Math.PI * 2;

    const onMouseMove = (e: MouseEvent) => {
      if (!isDesktop) return;
      lastMouseMove = Date.now();
      imageShader.uniforms.u_mouseP.value.set(e.clientX, e.clientY);
    };

    window.addEventListener("mousemove", onMouseMove);

    const update = () => {
      const now = Date.now();
      const idle = options.autoplay && now - lastMouseMove > 2000;

      if (idle && dom.current) {
        autoplayTime += 0.016; // Approx 60fps
        const rect = dom.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const r = Math.min(rect.width, rect.height) * 0.25;

        const t = autoplayTime + autoplayOffset;
        const x = cx + r * Math.sin(t);
        const y = cy + r * Math.sin(t) * Math.cos(t); // figure 8

        imageShader.uniforms.u_mouseP.value.set(x, y);
      }

      const maxHover = options.hover ? (isMouseHoverRef.current ? 1 : 0) : 1;
      hoverLerp = lerp(hoverLerp, maxHover, 0.1);

      mouse.copy(imageShader.uniforms.u_mouseP.value);

      if (!dom.current) return;
      const rect = dom.current.getBoundingClientRect();
      const localX = clamp((mouse.x - rect.left) / rect.width, 0, 1);
      const localY = clamp(1 - (mouse.y - rect.top) / rect.height, 0, 1);

      tmpMouse.set(localX, localY);
      mouseN.lerp(tmpMouse, 0.05);

      const prev = imageShader.uniforms.u_mouseN.value.clone();
      const velocity = mouseN.distanceTo(prev) * hoverLerp;
      const maxVelocity = 0.015;
      const normalizedVelocity =
        Math.min(velocity / maxVelocity, 1) * (idle ? 2 : 1);

      imageShader.uniforms.u_mouseN.value.copy(mouseN);
      imageShader.uniforms.u_velocity.value = lerp(
        imageShader.uniforms.u_velocity.value,
        isHoverRef.current || options.dynamic ? normalizedVelocity : 0,
        0.07
      );
    };

    const unsubscribe = Tempus.add(update);

    return () => {
      unsubscribe?.();
      window.removeEventListener("mousemove", onMouseMove);
      imageShader.dispose();
      mesh.geometry.dispose();
      scene?.remove(mesh);
      console.log("dispose");
    };
  }, [ready, isDesktop]);

  return (
    <div ref={ref} className={`gl-image ${debug ? "debug" : ""}`}>
      <div
        ref={dom}
        data-options={options}
        className="absolute inset-0"
        onMouseEnter={() => {
          if (!isDesktop) return;
          isHoverRef.current = true;
          isMouseHoverRef.current = true;
        }}
        onMouseLeave={() => {
          if (!isDesktop) return;
          isHoverRef.current = false;
          isMouseHoverRef.current = false;
        }}
      />
    </div>
  );
}
