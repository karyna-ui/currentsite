import threeStore from "@/libs/three/store";
import { useEffect, useState } from "react";

export function useThreeReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const checkReady = () => {
      if (threeStore.scene && threeStore.camera && threeStore.renderer) {
        setReady(true);
      }
    };

    if (threeStore.scene && threeStore.camera && threeStore.renderer) {
      setReady(true);
    } else {
      threeStore.emitter.on("ready", checkReady);
    }

    return () => {
      threeStore.emitter.off("ready", checkReady);
    };
  }, []);

  return {
    scene: ready ? threeStore.scene : null,
    camera: ready ? threeStore.camera : null,
    renderer: ready ? threeStore.renderer : null,
    geometry: threeStore.geometry,
    shader: threeStore.shader,
    items: threeStore.items,
    loader: threeStore.loader,
    gradient: ready ? threeStore.gradient : null,
    ready,
  };
}

