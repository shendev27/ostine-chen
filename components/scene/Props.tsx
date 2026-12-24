"use client";

import { useMemo } from "react";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { makePaperTexture } from "@/lib/textures";

export function Props({ reduced = false }: { reduced?: boolean }) {
  const paper = useMemo(() => makePaperTexture("#f4ead7"), []);
  const photo = useTexture("/images/train-in-the-countryside.jpg");

  return (
    <group>
      {/* loose sheet, left */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0.22]}
        position={[-2.05, 0.006, -0.15]}
        receiveShadow
      >
        <planeGeometry args={[1.1, 0.82]} />
        <meshStandardMaterial map={paper} roughness={0.95} side={THREE.DoubleSide} />
      </mesh>

      {/* Monet's train painting, as a postcard */}
      <group position={[2.2, 0.015, -1.05]} rotation={[0, -0.52, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.02, 0.016, 0.74]} />
          <meshStandardMaterial color="#f8f0dd" roughness={0.9} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0095, 0.03]}>
          <planeGeometry args={[0.92, 0.6]} />
          <meshStandardMaterial map={photo} roughness={0.55} color="#f2e3c8" />
        </mesh>
      </group>

      {/* fountain pen */}
      <group position={[-0.45, 0.05, 1.55]} rotation={[0, 0.18, Math.PI / 2]}>
        {/* gold nib */}
        <mesh position={[0, 0.535, 0]} castShadow>
          <coneGeometry args={[0.028, 0.13, 20]} />
          <meshStandardMaterial color="#d8b45a" roughness={0.28} metalness={0.9} />
        </mesh>

        {/* grip section */}
        <mesh position={[0, 0.43, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.036, 0.12, 20]} />
          <meshStandardMaterial color="#1f1511" roughness={0.35} metalness={0.1} />
        </mesh>

        {/* gold band at the section joint */}
        <mesh position={[0, 0.36, 0]} castShadow>
          <cylinderGeometry args={[0.039, 0.039, 0.022, 20]} />
          <meshStandardMaterial color="#d8b45a" roughness={0.26} metalness={0.9} />
        </mesh>

        {/* lacquered barrel */}
        <mesh position={[0, 0.02, 0]} castShadow>
          <cylinderGeometry args={[0.038, 0.043, 0.66, 24]} />
          <meshStandardMaterial color="#1e3a5f" roughness={0.22} metalness={0.15} />
        </mesh>

        {/* posted cap */}
        <mesh position={[0, -0.31, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.02, 24]} />
          <meshStandardMaterial color="#d8b45a" roughness={0.26} metalness={0.9} />
        </mesh>
        <mesh position={[0, -0.45, 0]} castShadow>
          <cylinderGeometry args={[0.048, 0.044, 0.27, 24]} />
          <meshStandardMaterial color="#1e3a5f" roughness={0.22} metalness={0.15} />
        </mesh>
        <mesh position={[0, -0.59, 0]} scale={[1, 0.5, 1]} castShadow>
          <sphereGeometry args={[0.044, 20, 12]} />
          <meshStandardMaterial color="#1e3a5f" roughness={0.22} metalness={0.15} />
        </mesh>

        {/* gold clip */}
        <mesh position={[0.052, -0.45, 0]} castShadow>
          <boxGeometry args={[0.012, 0.25, 0.02]} />
          <meshStandardMaterial color="#d8b45a" roughness={0.26} metalness={0.9} />
        </mesh>
        <mesh position={[0.052, -0.32, 0]} castShadow>
          <sphereGeometry args={[0.014, 12, 10]} />
          <meshStandardMaterial color="#d8b45a" roughness={0.26} metalness={0.9} />
        </mesh>
      </group>

      {/* paper clip resting on the folder */}
      <mesh
        position={[1.4, 0.135, -0.82]}
        rotation={[-Math.PI / 2, 0, 0.5]}
        scale={[0.8, 1.45, 0.8]}
        castShadow
      >
        <torusGeometry args={[0.055, 0.008, 10, 40]} />
        <meshStandardMaterial color="#b9bec7" roughness={0.25} metalness={0.85} />
      </mesh>

      {/* coffee ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.95, 0.007, 1.2]}>
        <ringGeometry args={[0.15, 0.19, 48]} />
        <meshBasicMaterial color="#2e1a0e" transparent opacity={0.16} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.95, 0.0072, 1.2]}>
        <ringGeometry args={[0.08, 0.095, 40]} />
        <meshBasicMaterial color="#2e1a0e" transparent opacity={0.1} depthWrite={false} />
      </mesh>

      {/* rubber stamp */}
      <group position={[1.62, 0.012, 0.92]} rotation={[0, -0.35, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.24, 0.03, 0.17]} />
          <meshStandardMaterial color="#5b3b24" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.075, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.055, 0.12, 20]} />
          <meshStandardMaterial color="#7a5334" roughness={0.65} />
        </mesh>
        <mesh position={[0, -0.017, 0]}>
          <boxGeometry args={[0.22, 0.01, 0.15]} />
          <meshStandardMaterial color="#8e2f26" roughness={0.85} />
        </mesh>
      </group>

      {/* brass compass */}
      {!reduced ? (
        <group position={[2.0, 0.018, 1.35]} rotation={[0, 0.6, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.15, 0.15, 0.03, 40]} />
            <meshStandardMaterial color="#b08a4a" roughness={0.35} metalness={0.7} />
          </mesh>
          <mesh position={[0, 0.017, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.12, 40]} />
            <meshStandardMaterial color="#efe2c4" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0.7]}>
            <boxGeometry args={[0.015, 0.19, 0.004]} />
            <meshStandardMaterial color="#a33227" roughness={0.6} />
          </mesh>
        </group>
      ) : null}

      {/* loose sheet, right */}
      {!reduced ? (
        <mesh rotation={[-Math.PI / 2, 0, -0.16]} position={[2.12, 0.007, -0.35]}>
          <planeGeometry args={[0.98, 0.74]} />
          <meshStandardMaterial map={paper} roughness={0.95} side={THREE.DoubleSide} />
        </mesh>
      ) : null}
    </group>
  );
}
