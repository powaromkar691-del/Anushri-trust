"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function OpenBookCrest() {
  const group = useRef<THREE.Group | null>(null);
  const left = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(-.62, .46, -1.22, .18);
    shape.lineTo(-1.22, -.42);
    shape.quadraticCurveTo(-.58, -.18, 0, -.5);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth: .09, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .035, bevelThickness: .025 });
  }, []);
  const right = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(.62, .46, 1.22, .18);
    shape.lineTo(1.22, -.42);
    shape.quadraticCurveTo(.58, -.18, 0, -.5);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth: .09, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .035, bevelThickness: .025 });
  }, []);
  const flame = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(-.36, .36, -.12, .74, .08, .96);
    shape.bezierCurveTo(.13, .67, .48, .48, .28, .12);
    shape.bezierCurveTo(.18, -.02, .07, -.04, 0, 0);
    return new THREE.ExtrudeGeometry(shape, { depth: .06, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .015, bevelThickness: .015 });
  }, []);
  useFrame(({ pointer }, delta) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * .16, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * .08, 3, delta);
  });
  return (
    <group ref={group} position={[0, -.1, 0]}>
      <mesh geometry={left} position={[0, -.16, 0]}><meshPhysicalMaterial color="#d6c4ad" metalness={.12} roughness={.48} /></mesh>
      <mesh geometry={right} position={[0, -.16, -.015]}><meshPhysicalMaterial color="#f0e7d8" metalness={.08} roughness={.42} /></mesh>
      <mesh geometry={flame} position={[-.1, .32, .15]} scale={.78}><meshPhysicalMaterial color="#b45d3e" metalness={.42} roughness={.3} emissive="#421c12" emissiveIntensity={.12} /></mesh>
      <mesh position={[0, -.64, -.02]}><boxGeometry args={[2.55, .07, .2]} /><meshStandardMaterial color="#8d4b35" metalness={.55} roughness={.35} /></mesh>
      <mesh position={[0, -.72, -.03]}><boxGeometry args={[2.34, .045, .17]} /><meshStandardMaterial color="#d5b99c" metalness={.2} roughness={.5} /></mesh>
    </group>
  );
}

export default function BrandScene() {
  return (
    <div aria-hidden="true" style={{ width: "100%", height: "100%", pointerEvents: "none" }}>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.8], fov: 34 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.35} />
        <directionalLight position={[3, 4, 5]} intensity={2.1} color="#fff1df" />
        <pointLight position={[-3, -1, 2]} intensity={1.1} color="#b85f3e" />
        <OpenBookCrest />
      </Canvas>
    </div>
  );
}