"use client";

import dynamic from "next/dynamic";
import type { SceneCanvasProps } from "./SceneCanvas";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), {
  ssr: false,
  loading: () => null,
});

export function SceneLayer(props: SceneCanvasProps) {
  return <SceneCanvas {...props} />;
}
