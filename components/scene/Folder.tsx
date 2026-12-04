"use client";

import { useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { makeCoverLabelTexture, makePaperTexture, makeTabTexture } from "@/lib/textures";
import { makePageTexture } from "@/lib/pageTextures";
import { sectionTabs } from "@/lib/sections";
import { useReducedMotion } from "@/lib/useReducedMotion";

type FolderProps = {
  open: boolean;
  active: number;
  onToggle: () => void;
  onTab: (id: string) => void;
  onFlip: (direction: 1 | -1) => void;
};

const damp = THREE.MathUtils.damp;

export function Folder({ open, active, onToggle, onTab, onFlip }: FolderProps) {
  const cover = useRef<THREE.Group>(null);
  const pageRefs = useRef<Array<THREE.Mesh | null>>([]);
  const dragStart = useRef<number | null>(null);
  const reduced = useReducedMotion();

  const manila = useMemo(() => makePaperTexture("#d9b382"), []);
  const label = useMemo(
    () => makeCoverLabelTexture("Ostine Chen", "SOFTWARE ENGINEER · CASE FILE № 001"),
    [],
  );
  const pageTextures = useMemo(() => sectionTabs.map((tab) => makePageTexture(tab.id)), []);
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
    if (cover.current) {
      cover.current.rotation.x = reduced
        ? targetRotation
        : damp(cover.current.rotation.x, targetRotation, 4.2, delta);
    }

    pageRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const material = mesh.material as THREE.MeshBasicMaterial;
      const isActive = i === active;

      const targetY = isActive ? 0.079 : i < active ? 0.36 : 0.05 - i * 0.0008;
      const targetX = isActive ? 0 : i < active ? -0.3 : 0;
      const targetTilt = isActive ? 0 : i < active ? -0.16 : 0.04;

      if (reduced) {
        mesh.position.set(targetX, targetY, mesh.position.z);
        mesh.rotation.z = targetTilt;
        material.opacity = isActive ? 1 : 0;
        return;
      }

      mesh.position.y = damp(mesh.position.y, targetY, isActive ? 9 : 6, delta);
      mesh.position.x = damp(mesh.position.x, targetX, 6, delta);
      mesh.rotation.z = damp(mesh.rotation.z, targetTilt, 6, delta);
      material.opacity = damp(material.opacity, isActive ? 1 : 0, isActive ? 10 : 7, delta);
    });
  });

  const setCursor = (cursor: string) => {
    document.body.style.cursor = cursor;
  };

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    dragStart.current = event.nativeEvent.clientX;
    setCursor("grabbing");
  };

  const handlePointerUp = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setCursor("grab");
    const start = dragStart.current;
    dragStart.current = null;
    if (start === null) return;

    const dx = event.nativeEvent.clientX - start;
    if (dx < -40) onFlip(1);
    else if (dx > 40) onFlip(-1);
    else onFlip(1);
  };

  return (
    <group position={[1.24, 0, 0.04]} rotation={[0, -0.38, 0]}>
      {/* back panel */}
      <mesh position={[0, 0.02, 0]} receiveShadow castShadow>
        <boxGeometry args={[2.6, 0.04, 1.8]} />
        <meshStandardMaterial map={manila} color="#ffffff" roughness={0.9} metalness={0.01} />
      </mesh>

      {/* the pages */}
      {sectionTabs.map((section, i) => (
        <mesh
          key={section.id}
          ref={(el) => {
            pageRefs.current[i] = el;
          }}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.05 + i * 0.001, 0.02]}
          raycast={i === active ? undefined : () => null}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerOver={() => setCursor("grab")}
          onPointerOut={() => setCursor("auto")}
        >
          <planeGeometry args={[2.34, 1.55]} />
          <meshBasicMaterial
            map={pageTextures[i]}
            toneMapped={false}
            transparent
            side={THREE.DoubleSide}
          />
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
            onTab(tab.id);
          }}
          onPointerOver={() => setCursor("pointer")}
          onPointerOut={() => setCursor("auto")}
        >
          <planeGeometry args={[0.48, 0.12]} />
          <meshStandardMaterial
            map={tab.texture}
            roughness={0.9}
            side={THREE.DoubleSide}
            emissive={i === active ? "#b23a2e" : "#000000"}
            emissiveIntensity={i === active ? 0.22 : 0}
          />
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
          onPointerOver={() => setCursor("pointer")}
          onPointerOut={() => setCursor("auto")}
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
          onPointerOver={() => setCursor("pointer")}
          onPointerOut={() => setCursor("auto")}
        >
          <planeGeometry args={[0.98, 0.61]} />
          <meshStandardMaterial map={label} transparent roughness={0.92} />
        </mesh>
      </group>
    </group>
  );
}
