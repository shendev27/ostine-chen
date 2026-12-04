"use client";

export function Lighting() {
  return (
    <>
      <ambientLight intensity={0.55} color="#ffe3bd" />
      <hemisphereLight args={["#ffd9a0", "#2a1a10", 0.55]} />

      {/* late-afternoon sun through a window */}
      <directionalLight
        position={[3.6, 5.6, 2.4]}
        intensity={3.1}
        color="#ffd2a0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      >
        <orthographicCamera attach="shadow-camera" args={[-5, 5, 5, -5, 0.1, 22]} />
      </directionalLight>

      {/* cool bounce from the room */}
      <directionalLight position={[-3.5, 3, -3]} intensity={0.75} color="#9fb4d0" />

      {/* warm pool over the desk */}
      <pointLight position={[0.8, 2.3, 0.5]} intensity={7} distance={9} decay={2} color="#ffb45e" />
    </>
  );
}
