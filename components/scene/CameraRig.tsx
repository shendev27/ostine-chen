"use client";

import { useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Fixed cinematic angle with a gentle pointer parallax, dollying in when the folder opens. */
export function CameraRig({ open }: { open: boolean }) {
  const pointer = useThree((state) => state.pointer);
  const size = useThree((state) => state.size);
  const camera = useThree((state) => state.camera);
  const reduced = useReducedMotion();

  const desired = useMemo(() => new THREE.Vector3(), []);
  const lookAt = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const narrow = size.width < 820;
    const sway = reduced ? 0 : 1;

    if (narrow) {
      desired.set(
        (open ? 1.36 : 1.32) + pointer.x * 0.06 * sway,
        (open ? 2.4 : 2.9) + pointer.y * 0.04 * sway,
        open ? 3.55 : 5.1,
      );
      lookAt.set(1.34, open ? 0.02 : -0.04, 0);
    } else {
      desired.set(
        (open ? 1.2 : 0.45) + pointer.x * 0.12 * sway,
        (open ? 2.55 : 3.0) + pointer.y * 0.07 * sway,
        open ? 2.6 : 4.8,
      );
      lookAt.set(open ? 1.2 : 0.6, open ? 0.05 : 0.12, 0);
    }

    if (reduced) {
      camera.position.copy(desired);
    } else {
      camera.position.lerp(desired, 1 - Math.exp(-(open ? 4.2 : 3.4) * delta));
    }
    camera.lookAt(lookAt);
  });

  return null;
}
