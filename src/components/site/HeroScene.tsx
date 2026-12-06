import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshTransmissionMaterial, Text } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

const techs = [
  { label: "React", color: "#38BDF8" }, { label: "JS", color: "#FACC15" }, { label: "Python", color: "#8B5CF6" },
  { label: "Node", color: "#4ADE80" }, { label: "Mongo", color: "#22D3EE" },
];

function Orbit() {
  const g = useRef<THREE.Group>(null);
  useFrame((s, d) => {
    if (!g.current) return;
    g.current.rotation.y += Math.min(d, 0.05) * 0.25;
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, s.pointer.y * 0.3, 0.05);
    g.current.rotation.z = THREE.MathUtils.lerp(g.current.rotation.z, -s.pointer.x * 0.2, 0.05);
  });
  return (
    <group ref={g}>
      <Float speed={2} rotationIntensity={1.2} floatIntensity={1}>
        <mesh>
          <icosahedronGeometry args={[1.25, 1]} />
          <MeshTransmissionMaterial thickness={1} roughness={0.05} chromaticAberration={0.4} color="#c4b5fd" backside samples={4} resolution={256} />
        </mesh>
      </Float>
      <mesh rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[2.3, 0.025, 16, 160]} /><meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1.5} />
      </mesh>
      <mesh rotation={[Math.PI / 1.7, 0.4, 0]}>
        <torusGeometry args={[2.9, 0.018, 16, 160]} /><meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={1.5} />
      </mesh>
      {techs.map((t, i) => {
        const a = (i / techs.length) * Math.PI * 2;
        return (
          <Float key={t.label} speed={1.5 + i * 0.2} floatIntensity={1.5}>
            <group position={[Math.cos(a) * 2.6, Math.sin(a * 2) * 0.6, Math.sin(a) * 2.6]}>
              <mesh>
                <boxGeometry args={[0.7, 0.7, 0.12]} />
                <meshPhysicalMaterial color="#101321" metalness={0.9} roughness={0.15} clearcoat={1} emissive={t.color} emissiveIntensity={0.25} />
              </mesh>
              <Text position={[0, 0, 0.07]} fontSize={0.16} color={t.color} anchorX="center" anchorY="middle">{t.label}</Text>
            </group>
          </Float>
        );
      })}
    </group>
  );
}

function Rig() {
  useFrame((s) => {
    s.camera.position.x = THREE.MathUtils.lerp(s.camera.position.x, s.pointer.x * 0.8, 0.04);
    s.camera.position.y = THREE.MathUtils.lerp(s.camera.position.y, s.pointer.y * 0.5, 0.04);
    s.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 9], fov: 45 }} gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => gl.domElement.parentElement?.setAttribute("data-scene-ready", "true")}>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 4, 4]} intensity={40} color="#38BDF8" />
      <pointLight position={[-4, -2, 2]} intensity={40} color="#8B5CF6" />
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 5, 0]} scale={[10, 10, 1]} />
        <Lightformer intensity={2} color="#8B5CF6" position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} />
        <Lightformer intensity={2} color="#22D3EE" position={[5, -1, -1]} rotation-y={-Math.PI / 2} scale={[20, 1, 1]} />
      </Environment>
      <Suspense fallback={null}><Orbit /></Suspense>
      <Rig />
    </Canvas>
  );
}
