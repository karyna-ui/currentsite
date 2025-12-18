"use client";

import { useEffect, useRef } from "react";
import Tempus from "tempus";
import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Line,
  LineBasicMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from "three";
import { useIntersectionObserver } from "usehooks-ts";
import "./style.scss";

interface SVGSurgeOptions {
  svgPath: string;
  lineColor?: string;
  surgeColor?: string;
}

interface SVGSurgeProps {
  options: SVGSurgeOptions;
  debug?: boolean;
}

interface LineSegment {
  points: number[][];
  line: Line;
  material: LineBasicMaterial;
  baseColor: Color;
  surgeOffset: number;
  surgeSpeed: number;
}

export function SVGSurge({ options, debug }: SVGSurgeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ref } = useIntersectionObserver({ threshold: 0 });
  const sceneRef = useRef<Scene | null>(null);
  const cameraRef = useRef<PerspectiveCamera | null>(null);
  const rendererRef = useRef<WebGLRenderer | null>(null);
  const segmentsRef = useRef<LineSegment[]>([]);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Create scene, camera, and renderer
    const scene = new Scene();
    const camera = new PerspectiveCamera(
      75,
      canvasRef.current.clientWidth / canvasRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 500);
    camera.lookAt(0, 0, 0);

    const renderer = new WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(
      canvasRef.current.clientWidth,
      canvasRef.current.clientHeight
    );
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    sceneRef.current = scene;
    cameraRef.current = camera;
    rendererRef.current = renderer;

    // Parse SVG path data
    const parseSVGPath = async () => {
      const response = await fetch(options.svgPath);
      const svgText = await response.text();


      // Extract gradient definition
      const gradientStops = [
        { offset: 0, color: new Color("#35DE9C") },      // cyan/teal
        { offset: 0.298077, color: new Color("#5527DE") }, // purple
        { offset: 0.956731, color: new Color("#ED3234") }, // red
      ];

      // Extract path d attribute
      const pathMatch = svgText.match(/d="([^"]+)"/);
      if (!pathMatch) return;

      const pathData = pathMatch[1];

      // Split by M commands to get individual segments
      const segments = pathData.split(/(?=M)/);

      const lineSegments: LineSegment[] = [];

      segments.forEach((segment, index) => {
        // Parse path commands into points
        const points = parsePathSegment(segment);

        if (points.length < 2) return;

        // Calculate line's position along gradient (0 to 1)
        const gradientProgress = index / segments.length;

        // Interpolate color from gradient
        let lineColor = new Color();
        if (gradientProgress <= gradientStops[0].offset) {
          lineColor = gradientStops[0].color.clone();
        } else if (gradientProgress >= gradientStops[2].offset) {
          lineColor = gradientStops[2].color.clone();
        } else if (gradientProgress < gradientStops[1].offset) {
          // Between cyan and purple
          const t = (gradientProgress - gradientStops[0].offset) /
                    (gradientStops[1].offset - gradientStops[0].offset);
          lineColor.lerpColors(gradientStops[0].color, gradientStops[1].color, t);
        } else {
          // Between purple and red
          const t = (gradientProgress - gradientStops[1].offset) /
                    (gradientStops[2].offset - gradientStops[1].offset);
          lineColor.lerpColors(gradientStops[1].color, gradientStops[2].color, t);
        }

        // Create Three.js line geometry
        const geometry = new BufferGeometry();
        const positions: number[] = [];

        points.forEach(([x, y]) => {
          // Center and scale the SVG coordinates
          // Assuming SVG viewBox is 696x599
          const scaledX = (x - 348) * 1.0;
          const scaledY = -(y - 299.5) * 1.0;
          positions.push(scaledX, scaledY, 0);
        });

        geometry.setAttribute(
          "position",
          new Float32BufferAttribute(positions, 3)
        );

        const material = new LineBasicMaterial({
          color: lineColor,
          transparent: true,
          opacity: 1,
        });

        const line = new Line(geometry, material);
        scene.add(line);

        // Random surge timing for each line
        lineSegments.push({
          points,
          line,
          material,
          baseColor: lineColor.clone(),
          surgeOffset: Math.random() * Math.PI * 2,
          surgeSpeed: 0.8 + Math.random() * 0.4, // Vary speed between 0.8-1.2
        });
      });

      segmentsRef.current = lineSegments;
    };

    // Simple path parser (supports M, L, C commands)
    const parsePathSegment = (segment: string): number[][] => {
      const points: number[][] = [];
      const commands = segment.match(/[MLCZ][^MLCZ]*/gi) || [];

      let currentX = 0;
      let currentY = 0;

      commands.forEach((cmd) => {
        const type = cmd[0];
        const coords = cmd
          .slice(1)
          .trim()
          .split(/[\s,]+/)
          .map(Number);

        switch (type) {
          case "M":
          case "L":
            currentX = coords[0];
            currentY = coords[1];
            points.push([currentX, currentY]);
            break;
          case "C":
            // Cubic bezier - take end point
            currentX = coords[4];
            currentY = coords[5];
            points.push([currentX, currentY]);
            break;
        }
      });

      return points;
    };

    parseSVGPath();

    // Handle window resize
    const handleResize = () => {
      if (!canvasRef.current || !camera || !renderer) return;
      const width = canvasRef.current.clientWidth;
      const height = canvasRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    let startTime = Date.now();
    let frameCount = 0;

    // Surge wave parameters
    const surgeDuration = 2.0; // 2 seconds for surge wave to travel
    const surgePause = 3.0; // 3 seconds between surges
    const totalCycle = surgeDuration + surgePause;

    const update = () => {
      frameCount++;
      const now = Date.now();
      const elapsed = (now - startTime) / 1000; // Convert to seconds

      // Calculate current position in surge cycle
      const cycleTime = elapsed % totalCycle;

      if (cycleTime < surgeDuration) {
        // Active surge - wave travels through lines
        const surgeProgress = cycleTime / surgeDuration; // 0 to 1

        segmentsRef.current.forEach((segment, index) => {
          // Each line has a normalized position (0 to 1) based on index
          const linePosition = index / segmentsRef.current.length;

          // Calculate how far the surge wave has traveled past this line
          const waveFront = surgeProgress + 0.1; // Slight lead
          const waveBack = surgeProgress - 0.15; // Wave width

          // Line lights up when wave passes through it
          let intensity = 0;
          if (linePosition >= waveBack && linePosition <= waveFront) {
            // Triangle wave - peak when surge is directly at this line
            const relativePos = (linePosition - waveBack) / 0.25;
            intensity = 1.0 - Math.abs(relativePos - 0.5) * 2;
            intensity = Math.max(0, Math.min(1, intensity));
          }

          // Add some variation with original random offset
          const variation = Math.sin(elapsed * 2 + segment.surgeOffset) * 0.1 + 0.9;
          intensity *= variation;

          // Create bright white surge color
          const white = new Color(1, 1, 1);
          const surgeColor = segment.baseColor.clone().lerp(white, 0.7);

          segment.material.color.lerpColors(segment.baseColor, surgeColor, intensity);
          segment.material.needsUpdate = true;
        });
      } else {
        // Pause - all lines return to their individual base colors
        segmentsRef.current.forEach((segment) => {
          segment.material.color.copy(segment.baseColor);
          segment.material.needsUpdate = true;
        });
      }

      // Render the scene
      if (scene && camera && renderer) {
        renderer.render(scene, camera);
      }
    };

    const unsubscribe = Tempus.add(update);

    return () => {
      unsubscribe?.();
      window.removeEventListener("resize", handleResize);
      segmentsRef.current.forEach((segment) => {
        segment.material.dispose();
        segment.line.geometry.dispose();
        scene.remove(segment.line);
      });
      renderer.dispose();
      scene.clear();
    };
  }, [options]);

  return (
    <div ref={ref} className={`svg-surge ${debug ? "debug" : ""}`}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
