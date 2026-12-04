"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { makeGlowTexture, makeWoodTexture } from "@/lib/textures";

export function Desk() {
  const wood = useMemo(() => makeWoodTexture(), []);
  const glow = useMemo(() => makeGlowTexture(), []);

  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[18, 14]} />
        <meshStandardMaterial map={wood} roughness={0.92} metalness={0.02} />
      </mesh>

      {/* warm light pool */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.7, 0.004, 0.15]}>
        <planeGeometry args={[6.2, 4.6]} />
        <meshBasicMaterial
          map={glow}
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  );
}
