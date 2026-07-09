"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Structure() {
  const groupRef = useRef<THREE.Group>(null);

  // Rotate group slowly
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.15;
      // Oscillate scale slightly to simulate active scanning
      const scaleVal = 1 + Math.sin(clock.getElapsedTime() * 0.8) * 0.03;
      groupRef.current.scale.set(1, scaleVal, 1);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central tower structure (wireframe boxes) */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[2, 3, 2]} />
        <meshBasicMaterial color="#C8A45C" wireframe opacity={0.4} transparent />
      </mesh>

      {/* Layer grids */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3, 3]} />
        <meshBasicMaterial color="#C8A45C" wireframe opacity={0.3} transparent />
      </mesh>
      <mesh position={[0, 1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3, 3]} />
        <meshBasicMaterial color="#C8A45C" wireframe opacity={0.3} transparent />
      </mesh>
      <mesh position={[0, 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3, 3]} />
        <meshBasicMaterial color="#C8A45C" wireframe opacity={0.3} transparent />
      </mesh>
      <mesh position={[0, 3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3, 3]} />
        <meshBasicMaterial color="#C8A45C" wireframe opacity={0.3} transparent />
      </mesh>

      {/* Supporting columns */}
      {[-1, 1].map((x, i) =>
        [-1, 1].map((z, j) => (
          <mesh key={`${i}-${j}`} position={[x, 1.5, z]}>
            <cylinderGeometry args={[0.05, 0.05, 3, 8]} />
            <meshBasicMaterial color="#C8A45C" wireframe opacity={0.6} transparent />
          </mesh>
        ))
      )}

      {/* Outer rotating rings */}
      <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0.2, 0]}>
        <ringGeometry args={[2.5, 2.52, 64]} />
        <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} opacity={0.15} transparent />
      </mesh>
      
      <mesh position={[0, 0.8, 0]} rotation={[Math.PI / 2, -0.4, 0]}>
        <ringGeometry args={[2.8, 2.82, 64]} />
        <meshBasicMaterial color="#C8A45C" side={THREE.DoubleSide} opacity={0.25} transparent />
      </mesh>
    </group>
  );
}

export default function BuildingWireframe() {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas camera={{ position: [5, 3.5, 5], fov: 42 }}>
        <color attach="background" args={["#070707"]} />
        <ambientLight intensity={0.6} />
        <Structure />
        <Grid
          position={[0, -0.01, 0]}
          args={[12, 12]}
          cellSize={0.6}
          cellThickness={0.5}
          cellColor="#C8A45C"
          sectionSize={3}
          sectionThickness={1}
          sectionColor="#C8A45C"
          fadeDistance={25}
          infiniteGrid
        />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.3} />
      </Canvas>
    </div>
  );
}
