import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function Model() {
    const { scene } = useGLTF("../../public/models/girl.glb");
    return <primitive object={scene} />;
}

export default function Viewer() {
    return (
        <Canvas camera={{ position: [2, 2, 2], fov: 50 }}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 5, 5]} intensity={1} />

            <Model />

            <OrbitControls />
        </Canvas>
    );
}