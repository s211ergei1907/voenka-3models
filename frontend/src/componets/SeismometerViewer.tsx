import {Canvas} from "@react-three/fiber";
import {Html, Line, OrbitControls, useGLTF} from "@react-three/drei";
import {useEffect, useState} from "react";
import * as THREE from "three";

// Маркер с номером и линией к детали
function Marker({
                    position,
                    targetPosition,
                    label,
                    description,
                    onHover,
                }: {
    position: THREE.Vector3;
    targetPosition: THREE.Vector3;
    label: string;
    description: string;
    onHover: (desc: string | null) => void;
}) {
    const points = [targetPosition, position];

    return (
        <group>
            <Line
                points={points}
                color="#888"
                lineWidth={1}
            />

            <Html position={position} distanceFactor={10}>
                <div
                    onMouseEnter={() => onHover(description)}
                    onMouseLeave={() => onHover(null)}
                    style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: "#1c7ed6",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 600,
                        fontSize: "14px",
                        cursor: "pointer",
                        border: "2px solid white",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                    }}
                >
                    {label}
                </div>
            </Html>
        </group>
    );
}

const ANNOTATIONS = [
    {namePart: "model_3", label: "3", description: "Основание (3)"},
    {namePart: "model_4", label: "4", description: "Винты крепления (4)"},
    {namePart: "model", label: "5", description: "Корпус (5)"},
    {namePart: "model_6", label: "6", description: "Упругие шарниры (6)"},
    {namePart: "model_7", label: "7", description: "Основной постоянный магнит (7)"},
    {namePart: "model_5", label: "8", description: "Инерционная масса (8)"},
    {namePart: "model_9", label: "9", description: "Дополнительный магнит (9)"},
    {namePart: "model_21", label: "10", description: "Астазирующая пружина (10)"},
    {namePart: "model_22", label: "11", description: "Температурный компенсатор (11)"},
    {namePart: "model_12", label: "12", description: "Винт регулировки положения (12)"},
    {namePart: "model_13", label: "13", description: "Винт регулировки периода (13)"},
    {namePart: "model_14", label: "14", description: "Осевые арретиры (14)"},
    {namePart: "model_19", label: "15", description: "Центральный арретир (15)"},
    {namePart: "model_20", label: "16", description: "Кабельный вывод (сальник)"},
    { namePart: "model_19", label: "19", description: "Шкала положения маятника (19)" },
    { namePart: "model_10", label: "10", description: "Астазирующая пружина" },
    { namePart: "model_8", label: "8", description: "Инерционная масса" },
];

function AnnotatedModel({
                            modelPath,
                            onPartHover,
                        }: {
    modelPath: string;
    onPartHover: (desc: string | null) => void;
}) {
    const {scene} = useGLTF(modelPath);
    const [markers, setMarkers] = useState<
        {
            id: string;
            position: THREE.Vector3;
            targetPosition: THREE.Vector3;
            label: string;
            description: string;
        }[]
    >([]);

    useEffect(() => {
        if (!scene) return;

        console.log("=== ВСЕ МЕШИ В СЦЕНЕ ===");

        scene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                const mesh = child as THREE.Mesh;

                console.log({
                    name: mesh.name
                });
            }
        });

    }, [scene]);

    useEffect(() => {
        if (!scene) return;

        const newMarkers: typeof markers = [];

        ANNOTATIONS.forEach((ann, idx) => {
            let targetMesh: THREE.Mesh | null = null;

            scene.traverse((child) => {
                if ((child as THREE.Mesh).isMesh && child.name === ann.namePart) {
                    targetMesh = child as THREE.Mesh;
                }
            });

            if (targetMesh) {
                const box = new THREE.Box3().setFromObject(targetMesh);
                const center = box.getCenter(new THREE.Vector3());

                const radius = 1.2;
                const angle = (idx / ANNOTATIONS.length) * Math.PI * 2;

                const markerPos = new THREE.Vector3(
                    center.x + Math.cos(angle) * radius,
                    center.y + Math.sin(angle) * radius,
                    center.z + 0.3
                );

                newMarkers.push({
                    id: ann.label,
                    position: markerPos,
                    targetPosition: center,
                    label: ann.label,
                    description: ann.description,
                });
            }
        });

        setMarkers(newMarkers);
    }, [scene]);

    return (
        <>
            <primitive object={scene}/>
            {markers.map((m) => (
                <Marker key={m.id} {...m} onHover={onPartHover}/>
            ))}
        </>
    );
}

export function SeismometerViewer({
                                      modelPath,
                                      onPartHover,
                                  }: {
    modelPath: string;
    onPartHover: (desc: string | null) => void;
}) {
    return (
        <Canvas
            camera={{position: [3, 2, 3], fov: 45}}
            style={{
                width: "100%",
                height: "100%",
                background: "#f5f7fa",
            }}
        >
            <ambientLight intensity={0.6}/>
            <directionalLight position={[5, 5, 5]} intensity={1}/>

            <AnnotatedModel
                modelPath={modelPath}
                onPartHover={onPartHover}
            />

            <OrbitControls/>
        </Canvas>
    );
}