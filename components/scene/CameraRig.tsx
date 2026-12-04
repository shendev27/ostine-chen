"use client";

import { useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/** Fixed cinematic angle with a gentle pointer parallax. */
export function CameraRig() {
  const pointer = useThree((state) => state.pointer);
  const size = useThree((state) => state.size);
  const camera = useThree((state) => state.camera);

  const desired = useMemo(() => new THREE.Vector3(), []);
  const lookAt = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const narrow = size.width < 820;

    if (narrow) {
      desired.set(1.0 + pointer.x * 0.1, 2.8 + pointer.y * 0.06, 4.9);
      lookAt.set(1.0, -0.08, 0);
    } else {
      desired.set(0.45 + pointer.x * 0.18, 3.0 + pointer.y * 0.1, 4.8);
      lookAt.set(0.6, 0.12, 0);
    }

    camera.position.lerp(desired, 1 - Math.exp(-3.4 * delta));
    camera.lookAt(lookAt);
  });

  return null;
}
