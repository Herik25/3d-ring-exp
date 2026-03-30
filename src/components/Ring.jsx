import { Environment, useEnvironment, useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import * as THREE from "three";

function Ring() {
  const env = useEnvironment({ files: "gem_2.hdr" });
  const { scene } = useGLTF("/ring1.glb");

  const diamondMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0,
    roughness: 0,
    transmission: 1,
    ior: 2.42,
    thickness: 1,
    envMap: env,
    envMapIntensity: 3,
    clearcoat: 1,
    clearcoatRoughness: 0,
    reflectivity: 1,
  });

  useThree(({ camera }) => {
    camera.position.set(0, 0, 5);
  });

  useEffect(() => {
    scene.traverse((child) => {
      if (child.name.toLowerCase().includes("diamond")) {
        child.material = diamondMaterial;
      }
    });
  }, [scene]);

  return (
    <>
      <mesh>
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Environment map={env} background={false} blur={0.1} />
        <primitive object={scene} />
      </mesh>
    </>
  );
}

export default Ring;
