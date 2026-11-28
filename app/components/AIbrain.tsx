
"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, useGLTF } from "@react-three/drei";
import * as THREE from "three";

export default function AIBrain() {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/models/ai-brain.glb");

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={1.5} />
      <pointLight position={[3, 3, 3]} intensity={3} color="#9333ea" />
      <pointLight position={[-3, 0, 2]} intensity={2} color="#22d3ee" />

      <Float speed={1.5} floatIntensity={0.4}>
        <group ref={group}>
          <primitive object={scene} scale={1.5} />
        </group>
      </Float>
    </>
  );
}

useGLTF.preload("/models/ai-brain.glb");
