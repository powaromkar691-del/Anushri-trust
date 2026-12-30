"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";\nimport type { MutableRefObject } from "react";
import * as THREE from "three";

const palettes = [
  ["#ff4fa3", "#8b5cf6", "#54e7c4"],
  ["#ff7b54", "#d946ef", "#60a5fa"],
  ["#f472b6", "#34d399", "#a78bfa"],
  ["#fb7185", "#22d3ee", "#c084fc"],
];

function Trail({ color, phase, pointer }: { color: string; phase: number; pointer: MutableRefObject<THREE.Vector2> }) {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useMemo(() => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .86 }), [color]);
  const frame = useRef(0);
  useFrame(({ clock, viewport }) => {
    if (!mesh.current) return;
    frame.current += 1;
    if (frame.current % 2 !== 0) return;
    const t = clock.elapsedTime;
    const points: THREE.Vector3[] = [];
    const px = pointer.current.x * viewport.width * .42;
    const py = pointer.current.y * viewport.height * .42;
    for (let i = 0; i <= 64; i++) {
      const u = i / 64;
      const wave = u * Math.PI * 3.6 + t * (.46 + phase * .06) + phase * 1.8;
      const x = (u - .5) * viewport.width * 1.85 + Math.sin(wave) * (.34 + phase * .1) + px * (.16 + u * .2);
      const y = Math.sin(wave * .78) * (.5 + phase * .12) + Math.cos(wave * .38) * .34 + py * (.12 + u * .16);
      points.push(new THREE.Vector3(x, y, -phase * .22));
    }
    const curve = new THREE.CatmullRomCurve3(points);
    const next = new THREE.TubeGeometry(curve, 96, .012 + phase * .002, 8, false);
    const old = mesh.current.geometry;
    mesh.current.geometry = next;
    old.dispose();
  });
  return <mesh ref={mesh} material={material} geometry={new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-1,0,0),new THREE.Vector3(0,0,0),new THREE.Vector3(1,0,0)]),8,.012,6,false)} />;
}

function Scene({ palette }: { palette: string[] }) {
  const pointer = useRef(new THREE.Vector2(0, 0));
  const { viewport } = useThree();
  return (
    <group onPointerMove={(event) => {
      const x = (event.point.x / (viewport.width / 2));
      const y = (event.point.y / (viewport.height / 2));
      pointer.current.set(THREE.MathUtils.clamp(x, -1, 1), THREE.MathUtils.clamp(y, -1, 1));
    }}>
      {palette.map((color, index) => <Trail key={color} color={color} phase={index} pointer={pointer} />)}
      <ambientLight intensity={1} />
    </group>
  );
}

export default function IntroTubes({ onRandomize }: { onRandomize?: () => void }) {
  const [paletteIndex, setPaletteIndex] = useState(0);
  const palette = palettes[paletteIndex];
  const changePalette = () => {
    setPaletteIndex((current) => (current + 1) % palettes.length);
    onRandomize?.();
  };
  return (
    <div className="intro-tubes" onClick={changePalette} aria-label="Interactive animated light trails. Click to change colours.">
      <Canvas dpr={[1, 1.35]} camera={{ position: [0, 0, 8], fov: 48 }} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}>
        <Scene palette={palette} />
      </Canvas>
      <span className="intro-tubes-hint">MOVE YOUR CURSOR · CLICK TO SHIFT THE LIGHT</span>
    </div>
  );
}
