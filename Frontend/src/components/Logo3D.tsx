import { Canvas } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

function Ribbon({
  color,
  position,
}: {
  color: string;
  position: [number, number, number];
}) {
  const shape = new THREE.Shape();

  shape.moveTo(0, 1);

  shape.bezierCurveTo(
    -0.9, 0.3,
    -0.5, -0.1,
    0.2, -0.4
  );

  shape.bezierCurveTo(
    0.6, -0.6,
    0.7, -0.8,
    0.5, -1
  );

  shape.bezierCurveTo(
    1.2, -0.4,
    0.7, 0.2,
    0.2, 0.4
  );

  shape.bezierCurveTo(
    -0.1, 0.6,
    -0.1, 0.8,
    0, 1
  );

  const settings = {
    depth: 0.15,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.06,
    bevelSegments: 5,
    steps: 1,
    curveSegments: 40,
  };

  return (
    <mesh position={position}>
      <extrudeGeometry args={[shape, settings]} />

      <meshPhysicalMaterial
        color={color}
        metalness={0.35}
        roughness={0.2}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </mesh>
  );
}

function Logo() {
  return (
    <Float
      speed={2}
      rotationIntensity={0.35}
      floatIntensity={0.6}
    >
      <group
        rotation={[0.1, -0.15, -0.15]}
        scale={0.85}
        position={[-0.2, 0, 0]}
      >
        <Ribbon
          color="#f5f8ff"
          position={[0.35, 0.65, 0]}
        />

        <Ribbon
          color="#168bff"
          position={[-0.1, 0.05, 0.1]}
        />

        <Ribbon
          color="#0638db"
          position={[-0.55, -0.55, 0.2]}
        />
      </group>
    </Float>
  );
}

export default function Logo3D() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 5],
        fov: 40,
      }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[3, 5, 5]}
        intensity={3}
      />

      <pointLight
        position={[-3, -2, 3]}
        color="#397dff"
        intensity={10}
      />

      <Logo />

      <Environment preset="studio" />
    </Canvas>
  );
}