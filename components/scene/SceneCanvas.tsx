"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { CameraRig } from "./CameraRig";
import { Desk } from "./Desk";
import { Folder } from "./Folder";
import { Lighting } from "./Lighting";
import { Props } from "./Props";

export type SceneCanvasProps = {
  open: boolean;
  active: number;
  onToggle: () => void;
  onTab: (id: string) => void;
  onFlip: (direction: 1 | -1) => void;
};

export default function SceneCanvas({ open, active, onToggle, onTab, onFlip }: SceneCanvasProps) {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 820px)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <Canvas
      shadows
      dpr={[1, compact ? 1.3 : 1.75]}
      camera={{ position: [0.5, 3, 4.8], fov: 35, near: 0.1, far: 45 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 0.94;
      }}
    >
      <color attach="background" args={["#241a12"]} />
      <fog attach="fog" args={["#241a12", 9, 20]} />

      <Lighting />
      <Desk />

      <Props reduced={compact} />

      <Folder open={open} active={active} onToggle={onToggle} onTab={onTab} onFlip={onFlip} />

      <ContactShadows
        position={[0, 0.003, 0.1]}
        opacity={0.62}
        scale={12}
        blur={2.6}
        far={5}
        color="#140b05"
        resolution={compact ? 512 : 1024}
      />

      <CameraRig open={open} />
    </Canvas>
  );
}
