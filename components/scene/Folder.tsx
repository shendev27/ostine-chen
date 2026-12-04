"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { makeCoverLabelTexture, makePaperTexture, makeTabTexture } from "@/lib/textures";
import { sectionTabs } from "@/lib/sections";

type FolderProps = {
  open: boolean;
  onToggle: () => void;
  onSelect: (id: string) => void;
};

const damp = THREE.MathUtils.damp;
const PAGE_COUNT = 6;

export function Folder({ open, onToggle, onSelect }: FolderProps) {
  const cover = useRef<THREE.Group>(null);

  const manila = useMemo(() => makePaperTexture("#d9b382"), []);
  const paper = useMemo(() => makePaperTexture("#f2e8d5"), []);
  const label = useMemo(
    () => makeCoverLabelTexture("Ostine Chen", "SOFTWARE ENGINEER · CASE FILE № 001"),
    [],
  );
  const tabs = useMemo(
    () =>
      sectionTabs.map((section) => ({
        ...section,
        texture: makeTabTexture(section.label, section.accent),
      })),
    [],
  );

  const targetRotation = open ? -2.8 : 0;

  useFrame((_, delta) => {
    const group = cover.current;
    if (!group) return;
    group.rotation.x = damp(group.rotation.x, targetRotation, 4.2, delta);
  });

  const setCursor = (active: boolean) => {
    document.body.style.cursor = active ? "pointer" : "auto";
  };

  return (
    <group position={[1.06, 0, 0.04]} rotation={[0, -0.38, 0]}>
      {/* back panel */}
      <mesh position={[0, 0.02, 0]} receiveShadow castShadow>
        <boxGeometry args={[2.6, 0.04, 1.8]} />
        <meshStandardMaterial map={manila} color="#ffffff" roughness={0.9} metalness={0.01} />
      </mesh>

      {/* the papers inside */}
      {Array.from({ length: PAGE_COUNT }).map((_, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, (i - PAGE_COUNT / 2) * 0.006]}
          position={[(i - PAGE_COUNT / 2) * 0.004, 0.049 + i * 0.0052, -0.02 + i * 0.004]}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(sectionTabs[i % sectionTabs.length].id);
          }}
          onPointerOver={() => setCursor(true)}
          onPointerOut={() => setCursor(false)}
        >
          <planeGeometry args={[2.36, 1.56]} />
          <meshStandardMaterial map={paper} color="#ffffff" roughness={0.95} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* divider tabs along the right edge */}
      {tabs.map((tab, i) => (
        <mesh
          key={tab.id}
          position={[1.31, 0.122, -0.58 + i * 0.24]}
          rotation={[-Math.PI / 2, 0, 0]}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(tab.id);
          }}
          onPointerOver={() => setCursor(true)}
          onPointerOut={() => setCursor(false)}
        >
          <planeGeometry args={[0.48, 0.12]} />
          <meshStandardMaterial map={tab.texture} roughness={0.9} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* hinged front cover */}
      <group ref={cover} position={[0, 0.1, -0.9]}>
        <mesh
          position={[0, 0, 0.9]}
          castShadow
          receiveShadow
          onClick={(event) => {
            event.stopPropagation();
            onToggle();
          }}
          onPointerOver={() => setCursor(true)}
          onPointerOut={() => setCursor(false)}
        >
          <boxGeometry args={[2.6, 0.03, 1.8]} />
          <meshStandardMaterial map={manila} color="#ffffff" roughness={0.86} metalness={0.01} />
        </mesh>

        <mesh
          position={[-0.5, 0.017, 0.5]}
          rotation={[-Math.PI / 2, 0, 0]}
          onClick={(event) => {
            event.stopPropagation();
            onToggle();
          }}
          onPointerOver={() => setCursor(true)}
          onPointerOut={() => setCursor(false)}
        >
          <planeGeometry args={[0.98, 0.61]} />
          <meshStandardMaterial map={label} transparent roughness={0.92} />
        </mesh>
      </group>
    </group>
  );
}
