"use client";

import React, { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

const BOX_COUNT = 40;

function AnimatedBoxes() {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const [phase, setPhase] = useState(0); // 0: forming, 1: formed, 2: crashing, 3: scattered
  const [timer, setTimer] = useState(0);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  // Random positions for "scattered" state
  const [randomPositions, setRandomPositions] = useState<{pos: THREE.Vector3, rot: THREE.Euler}[]>([]);

  React.useEffect(() => {
    const positions = Array.from({ length: BOX_COUNT }, () => ({
      pos: new THREE.Vector3(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      ),
      rot: new THREE.Euler(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      ),
    }));
    setRandomPositions(positions);
  }, []);

  // Target positions for "formed" state (forming a large cube)
  const targetPositions = useMemo(() => {
    const positions = [];
    // Let's do a 4x4x4 but only use 40
    let count = 0;
    for (let x = 0; x < 4; x++) {
      for (let y = 0; y < 4; y++) {
        for (let z = 0; z < 4; z++) {
          if (count < BOX_COUNT) {
            positions.push({
              pos: new THREE.Vector3(x - 1.5, y - 1.5, z - 1.5).multiplyScalar(1.2),
              rot: new THREE.Euler(0, 0, 0),
            });
            count++;
          }
        }
      }
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (randomPositions.length === 0) return;
    setTimer((t) => t + delta);
    
    // Cycle through phases every few seconds
    if (timer > 4) {
      setPhase((p) => (p + 1) % 4);
      setTimer(0);
    }

    const t = Math.min(timer / 2, 1); // transition factor

    for (let i = 0; i < BOX_COUNT; i++) {
      let startPos, endPos, startRot, endRot;

      if (phase === 0) { // Forming: scattered -> target
        startPos = randomPositions[i].pos;
        endPos = targetPositions[i].pos;
        startRot = randomPositions[i].rot;
        endRot = targetPositions[i].rot;
      } else if (phase === 1) { // Formed: stay at target
        startPos = targetPositions[i].pos;
        endPos = targetPositions[i].pos;
        startRot = targetPositions[i].rot;
        endRot = targetPositions[i].rot;
      } else if (phase === 2) { // Crashing: target -> scattered (fast)
        startPos = targetPositions[i].pos;
        endPos = new THREE.Vector3().copy(randomPositions[i].pos).multiplyScalar(2); // explode further
        startRot = targetPositions[i].rot;
        endRot = new THREE.Euler(
            randomPositions[i].rot.x * 2,
            randomPositions[i].rot.y * 2,
            randomPositions[i].rot.z * 2
        );
      } else { // Scattered: scattered -> random (slow float)
        startPos = new THREE.Vector3().copy(randomPositions[i].pos).multiplyScalar(2);
        endPos = randomPositions[i].pos;
        startRot = randomPositions[i].rot;
        endRot = randomPositions[i].rot;
      }

      const currentPos = new THREE.Vector3().lerpVectors(startPos, endPos, phase === 2 ? Math.pow(t, 0.5) : t);
      const currentRot = new THREE.Euler(
        THREE.MathUtils.lerp(startRot.x, endRot.x, t),
        THREE.MathUtils.lerp(startRot.y, endRot.y, t),
        THREE.MathUtils.lerp(startRot.z, endRot.z, t)
      );

      dummy.position.copy(currentPos);
      dummy.rotation.copy(currentRot);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    
    // Rotate the whole group slowly
    meshRef.current.rotation.y += delta * 0.2;
    meshRef.current.rotation.x += delta * 0.1;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, BOX_COUNT]}>
      <boxGeometry args={[0.8, 0.8, 0.8]} />
      <meshStandardMaterial color="#4f46e5" roughness={0.1} metalness={0.8} />
    </instancedMesh>
  );
}

export default function LoginBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#0A0A0B]">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 15]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <pointLight position={[-10, -10, -10]} color="#4f46e5" intensity={1} />
        <spotLight position={[0, 5, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
           <AnimatedBoxes />
        </Float>

        <mesh position={[0, 0, -10]} receiveShadow>
            <planeGeometry args={[100, 100]} />
            <meshStandardMaterial color="#0A0A0B" transparent opacity={0.5} />
        </mesh>
      </Canvas>
    </div>
  );
}
