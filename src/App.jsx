import { Canvas } from "@react-three/fiber";
import "./App.css";
import Ring from "./components/Ring";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function App() {
  return (
    <>
      <Canvas
        camera={{
          fov: 45,
          near: 0.1,
          far: 100,
        }}
        gl={{
          toneMapping: THREE.ACESFilmicToneMapping,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
      >
        <Ring />
        <OrbitControls />
      </Canvas>
    </>
  );
}

export default App;
