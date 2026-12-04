
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import "./AICore.css";

/* =========================================
   CENTRAL AI PROCESSOR
========================================= */

function Processor() {
  const coreRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.24;
      coreRef.current.rotation.x += delta * 0.15;
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.4;
      innerRef.current.rotation.z += delta * 0.25;
    }

    if (outerRef.current) {
      outerRef.current.rotation.x += delta * 0.12;
      outerRef.current.rotation.y -= delta * 0.18;
    }

    if (ringsRef.current) {
      ringsRef.current.rotation.y += delta * 0.13;
      ringsRef.current.rotation.x += delta * 0.07;
    }

    if (coreRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.8) * 0.025;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group>
      {/* MAIN ENERGY CORE */}
      <Float
        speed={1.3}
        rotationIntensity={0.2}
        floatIntensity={0.3}
      >
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.92, 5]} />

          <MeshDistortMaterial
            color="#7542ed"
            emissive="#5518c5"
            emissiveIntensity={1.7}
            roughness={0.12}
            metalness={0.8}
            distort={0.2}
            speed={1.7}
          />
        </mesh>

        {/* INNER NEURAL STRUCTURE */}
        <mesh ref={innerRef} scale={0.7}>
          <octahedronGeometry args={[1, 2]} />

          <meshBasicMaterial
            color="#50edff"
            wireframe
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* OUTER GEOMETRIC SHELL */}
        <mesh ref={outerRef} scale={1.18}>
          <icosahedronGeometry args={[0.92, 2]} />

          <meshBasicMaterial
            color="#b99aff"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>

        {/* INNER LIGHT SPHERE */}
        <mesh scale={0.25}>
          <sphereGeometry args={[1, 32, 32]} />

          <meshBasicMaterial
            color="#a8f5ff"
            transparent
            opacity={0.9}
          />
        </mesh>
      </Float>

      {/* ORBITAL RINGS */}
      <group ref={ringsRef}>
        <mesh rotation={[Math.PI / 2.3, 0.3, 0]}>
          <torusGeometry args={[1.5, 0.012, 16, 160]} />
          <meshBasicMaterial
            color="#ad72ff"
            transparent
            opacity={0.9}
          />
        </mesh>

        <mesh rotation={[0.8, Math.PI / 2.8, 0.4]}>
          <torusGeometry args={[1.8, 0.009, 16, 160]} />
          <meshBasicMaterial
            color="#35e5ff"
            transparent
            opacity={0.85}
          />
        </mesh>

        <mesh rotation={[1.2, 0.4, 0.8]}>
          <torusGeometry args={[2.05, 0.008, 16, 160]} />
          <meshBasicMaterial
            color="#7545ff"
            transparent
            opacity={0.75}
          />
        </mesh>
      </group>

      {/* NEURAL NODES */}
      <NeuralNodes />

      {/* ENERGY PARTICLES */}
      <Sparkles
        count={100}
        scale={5}
        size={2}
        speed={0.35}
        color="#a78bfa"
        opacity={0.8}
      />

      <Sparkles
        count={55}
        scale={3.5}
        size={3}
        speed={0.55}
        color="#35e5ff"
        opacity={0.9}
      />
    </group>
  );
}

/* =========================================
   FLOATING NEURAL NODES
========================================= */

function NeuralNodes() {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = [
    [1.85, 0.55, 0.15],
    [-1.75, 0.8, 0.2],
    [0.25, 1.95, 0],
    [-0.55, -1.8, 0.3],
    [1.55, -1.1, 0.1],
    [-1.8, -0.85, 0],
    [0.15, 0.2, 2],
    [0.8, 1.1, -1.2],
  ];

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
      groupRef.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((position, index) => (
        <Float
          key={index}
          speed={1 + (index % 3) * 0.3}
          floatIntensity={0.3}
          rotationIntensity={0.2}
        >
          <mesh position={position as [number, number, number]}>
            <sphereGeometry args={[0.045, 16, 16]} />

            <meshBasicMaterial
              color={index % 2 === 0 ? "#45eaff" : "#b58aff"}
            />
          </mesh>

          <mesh position={position as [number, number, number]}>
            <sphereGeometry args={[0.09, 16, 16]} />

            <meshBasicMaterial
              color={index % 2 === 0 ? "#45eaff" : "#b58aff"}
              transparent
              opacity={0.12}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

/* =========================================
   MAIN AI CORE
========================================= */

export default function AICore() {
  return (
    <div className="ai-core-scene">
      <Canvas
        camera={{ position: [0, 0, 6.7], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.55} />

          <pointLight
            position={[3, 3, 3]}
            intensity={24}
            color="#8b5cf6"
          />

          <pointLight
            position={[-3, -2, 2]}
            intensity={18}
            color="#22d3ee"
          />

          <pointLight
            position={[0, 0, -3]}
            intensity={12}
            color="#7138ff"
          />

          <Processor />
        </Suspense>
      </Canvas>

      <div className="ai-core-label">
        <span className="ai-core-dot" />
        AI NEURAL PROCESSOR
      </div>
    </div>
  );
}
