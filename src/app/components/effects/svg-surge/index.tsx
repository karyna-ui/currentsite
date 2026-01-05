"use client";

import { useEffect, useRef, useState } from "react";
import Tempus from "tempus";
import "./style.scss";

interface SVGSurgeProps {
  svgPath: string;
  debug?: boolean;
}

interface Segment {
  path: string;
  index: number;
}

export function SVGSurge({ svgPath, debug }: SVGSurgeProps) {
  const [pathData, setPathData] = useState<string>("");
  const [segments, setSegments] = useState<Segment[]>([]);
  const overlayRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const loadSVG = async () => {
      const response = await fetch(svgPath);
      const svgText = await response.text();

      // Extract path d attribute
      const pathMatch = svgText.match(/d="([^"]+)"/);
      if (!pathMatch) return;

      const fullPath = pathMatch[1];
      setPathData(fullPath);

      // Split by M commands to get individual segments for surge animation
      const pathSegments = fullPath.split(/(?=M)/);

      const parsedSegments: Segment[] = [];

      pathSegments.forEach((segment, index) => {
        if (segment.trim().length < 2) return;

        parsedSegments.push({
          path: segment,
          index,
        });
      });

      setSegments(parsedSegments);
      overlayRefs.current = new Array(parsedSegments.length).fill(null);
    };

    loadSVG();
  }, [svgPath]);

  useEffect(() => {
    if (segments.length === 0) return;

    const startTime = Date.now();
    const surgeDuration = 4.0;
    const fadeOutDuration = 0.5;
    const surgePause = 2.5;
    const totalCycle = surgeDuration + fadeOutDuration + surgePause;

    const update = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      const cycleTime = elapsed % totalCycle;

      if (cycleTime < surgeDuration) {
        // Active surge
        const surgeProgress = cycleTime / surgeDuration;

        overlayRefs.current.forEach((overlay, index) => {
          if (!overlay) return;

          const linePosition = index / segments.length;
          const waveFront = surgeProgress + 0.1;
          const waveBack = surgeProgress - 0.15;

          let intensity = 0;

          // Helper function to calculate intensity for a given position
          const calculateIntensity = (pos: number, back: number, front: number) => {
            if (pos >= back && pos <= front) {
              const relativePos = (pos - back) / 0.25;
              return 1.0 - Math.abs(relativePos - 0.5) * 2;
            }
            return 0;
          };

          // Check normal position
          intensity = calculateIntensity(linePosition, waveBack, waveFront);

          // Handle wrapping when wave extends past 1.0 (end wraps to start)
          if (waveFront > 1) {
            const wrappedIntensity = calculateIntensity(linePosition, waveBack - 1, waveFront - 1);
            intensity = Math.max(intensity, wrappedIntensity);
          }

          // Handle wrapping when wave extends before 0 (start wraps to end)
          if (waveBack < 0) {
            const wrappedIntensity = calculateIntensity(linePosition, waveBack + 1, waveFront + 1);
            intensity = Math.max(intensity, wrappedIntensity);
          }

          intensity = Math.max(0, Math.min(1, intensity));
          overlay.style.opacity = String(intensity * 0.8);
        });
      } else if (cycleTime < surgeDuration + fadeOutDuration) {
        // Fade out
        const fadeProgress = (cycleTime - surgeDuration) / fadeOutDuration;
        const fadeMultiplier = 1 - fadeProgress;

        overlayRefs.current.forEach((overlay) => {
          if (!overlay) return;
          const currentOpacity = parseFloat(overlay.style.opacity || "0");
          overlay.style.opacity = String(currentOpacity * fadeMultiplier);
        });
      } else {
        // Pause - hide all overlays
        overlayRefs.current.forEach((overlay) => {
          if (overlay) overlay.style.opacity = "0";
        });
      }
    };

    const unsubscribe = Tempus.add(update);

    return () => {
      unsubscribe?.();
    };
  }, [segments]);

  if (!pathData) return null;

  return (
    <div className={`svg-surge ${debug ? "debug" : ""}`}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 696 599"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0"
      >
        <defs>
          <linearGradient
            id="paint0_linear"
            x1="148.834"
            y1="-26.8348"
            x2="550.317"
            y2="578.724"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#35DE9C" />
            <stop offset="0.298077" stopColor="#5527DE" />
            <stop offset="0.956731" stopColor="#ED3234" />
          </linearGradient>
        </defs>

        {/* Single base path with native gradient (like original SVG) */}
        <path
          d={pathData}
          stroke="url(#paint0_linear)"
          strokeWidth="1"
          fill="none"
        />

        {/* Overlay paths for surge effect (split into segments) */}
        {segments.map((segment, i) => (
          <path
            key={`overlay-${i}`}
            ref={(el) => {
              overlayRefs.current[i] = el;
            }}
            d={segment.path}
            stroke="white"
            strokeWidth="3"
            fill="none"
            style={{
              opacity: 0,
              filter: "blur(2px)",
              mixBlendMode: "screen",
            }}
          />
        ))}
      </svg>
    </div>
  );
}
