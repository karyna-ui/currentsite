import { useEffect, useRef } from "react";

export function useMousePosition() {
  const position = useRef({ x: 0, y: 0 });
  const ndc = useRef({ x: 0, y: 0 });
  const lastPosition = useRef({ x: 0, y: 0 });
  const lastTime = useRef(0);
  const velocity = useRef({ x: 0, y: 0 });
  const strength = useRef(0);

  const updatePosition = (x: number, y: number) => {
    const currentTime = performance.now();
    const deltaTime = (currentTime - lastTime.current) / 1000 || 0.016; // Avoid divide by zero

    const deltaX = x - lastPosition.current.x;
    const deltaY = y - lastPosition.current.y;

    velocity.current.x = deltaX / deltaTime;
    velocity.current.y = deltaY / deltaTime;
    strength.current = Math.sqrt(deltaX ** 2 + deltaY ** 2) / deltaTime;

    position.current = { x, y };
    lastPosition.current = { x, y };
    lastTime.current = currentTime;

    ndc.current = {
      x: (x / window.innerWidth) * 2 - 1,
      y: -(y / window.innerHeight) * 2 + 1,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      updatePosition(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        updatePosition(touch.clientX, touch.clientY);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  return { position, ndc, velocity, strength };
}
