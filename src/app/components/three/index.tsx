"use client";
import threeStore from "@/libs/three/store";
import { useEffect, useRef } from "react";
import Tempus from "tempus";
import { Camera, Scene, WebGLRenderer } from "three";
import { useWindowSize } from "usehooks-ts";
import "./style.scss";

export function Three() {
  const sceneRef = useRef<Scene | null>(null);
  const cameraRef = useRef<Camera | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<WebGLRenderer | null>(null);
  const { width, height } = useWindowSize();

  const animate = () => {
    if (sceneRef.current && cameraRef.current) {
      rendererRef.current?.render(sceneRef.current, cameraRef.current);
    }
  };

  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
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
      Tempus.add(animate, { priority: -10 });
    }
  }, []);

  // Resize the renderer when the window size changes
  useEffect(() => {
    if (rendererRef.current) {
      rendererRef.current.setSize(width, height);
    }
  }, [width, height]);

  return (
    <div id="gl">
      <canvas ref={canvasRef} />
    </div>
  );
}
