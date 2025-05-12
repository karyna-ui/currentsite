import { useEffect, useRef } from "react";

export function useMousePosition() {
  const position = useRef({ x: 0, y: 0 });
  const ndc = useRef({ x: 0, y: 0 });
  const lastPosition = useRef({ x: 0, y: 0 });
  const lastTime = useRef(0); // To store the last timestamp
  const velocity = useRef({ x: 0, y: 0 }); // Ref for velocity
  const strength = useRef(0); // Ref for the general velocity (speed)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      // Get the current time
      const currentTime = performance.now();

      // Calculate the time difference (deltaTime) from the last move
      const deltaTime = (currentTime - lastTime.current) / 1000; // Convert to seconds

      // Calculate the change in position
      const deltaX = x - lastPosition.current.x;
      const deltaY = y - lastPosition.current.y;

      // Calculate velocity (change in position / time)
      velocity.current.x = deltaX / deltaTime;
      velocity.current.y = deltaY / deltaTime;

      // Calculate the general velocity (speed)
      strength.current = Math.sqrt(deltaX ** 2 + deltaY ** 2) / deltaTime;

      // Update position and last time for the next move
      position.current = { x, y };
      lastPosition.current = { x, y };
      lastTime.current = currentTime;

      // Update normalized device coordinates (NDC)
      ndc.current = {
        x: (x / window.innerWidth) * 2 - 1,
        y: -(y / window.innerHeight) * 2 + 1,
      };
    };

    // Add mouse move event listener
    window.addEventListener("mousemove", handleMouseMove);

    // Cleanup the event listener on unmount
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return { position, ndc, velocity, strength };
}
