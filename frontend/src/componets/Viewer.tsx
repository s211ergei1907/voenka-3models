// import { Canvas } from "@react-three/fiber";
// import { OrbitControls, useGLTF, Html } from "@react-three/drei";
// import { useEffect, useState, useRef, useMemo } from "react";
// import * as THREE from "three";
// import type { GLTF } from "three/examples/jsm/loaders/GLTFLoader";
//
// // ===== Маркер =====
// function Marker({ position, targetPosition, label, description, onHover }: any) {
//     const points = [targetPosition.clone(), position.clone()];
//     const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
//
//     return (
//         <group>
//             <line geometry={lineGeometry}>
//                 <lineBasicMaterial color="#333" />
//             </line>
//
//             <Html position={position} distanceFactor={10}>
//                 <div
//                     onMouseEnter={() => onHover(description)}
//                     onMouseLeave={() => onHover(null)}
//                     style={{
//                         width: 28,
//                         height: 28,
//                         borderRadius: "50%",
//                         background: "#fff",
//                         color: "#000",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         fontWeight: 600,
//                         fontSize: "14px",
//                         cursor: "pointer",
//                         border: "1.5px solid #000",
//                         boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
//                     }}
//                 >
//                     {label}
//                 </div>
//             </Html>
//         </group>
//     );
// }
//
// // ===== Модель =====
// function AnnotatedModel({ onPartHover }: any) {
//     const { scene } = useGLTF("../../public/models/model_XY_kanal.glb") as GLTF;
//     const [markers, setMarkers] = useState<any[]>([]);
//     const hasLogged = useRef(false);
//
//     useEffect(() => {
//         if (!scene || hasLogged.current) return;
//         console.log("🔍 meshes:");
//         scene.traverse((c) => {
//             if ((c as THREE.Mesh).isMesh) console.log(c.name);
//         });
//         hasLogged.current = true;
//     }, [scene]);
//
//     // Правильное соответствие номеров деталей (по тексту) и имён mesh в модели
//     const annotations = useMemo(() => [
//         { namePart: "model_3",  label: "3", description: "Основание (3)" },
//         { namePart: "model_4",  label: "4", description: "Винты крепления (4)" },
//         { namePart: "model",    label: "5", description: "Корпус (5)" },
//         { namePart: "model_6",  label: "6", description: "Упругие шарниры (6)" },
//         { namePart: "model_7",  label: "7", description: "Основной постоянный магнит (7)" },
//         { namePart: "model_5",  label: "8", description: "Инерционная масса (8)" },
//         { namePart: "model_9",  label: "9", description: "Дополнительный магнит (9)" },
//         { namePart: "model_21", label: "10", description: "Астазирующая пружина (10)" },
//         { namePart: "model_22", label: "11", description: "Температурный компенсатор (11)" },
//         { namePart: "model_12", label: "12", description: "Винт регулировки положения (12)" },
//         { namePart: "model_13", label: "13", description: "Винт регулировки периода (13)" },
//         { namePart: "model_14", label: "14", description: "Осевые арретиры (14)" },
//         { namePart: "model_19", label: "15", description: "Центральный арретир (15)" },
//         { namePart: "model_20", label: "16", description: "Кабельный вывод (сальник)" },
//     ], []);
//
//     useEffect(() => {
//         if (!scene) return;
//
//         const newMarkers: any[] = [];
//
//         annotations.forEach((ann, index) => {
//             let targetMesh: THREE.Mesh | null = null;
//
//             scene.traverse((child) => {
//                 if ((child as THREE.Mesh).isMesh && child.name === ann.namePart) {
//                     targetMesh = child as THREE.Mesh;
//                 }
//             });
//
//             if (targetMesh) {
//                 const box = new THREE.Box3().setFromObject(targetMesh);
//                 const center = box.getCenter(new THREE.Vector3());
//
//                 const radius = 1.2;
//                 const angle = (index / annotations.length) * Math.PI * 2;
//
//                 const markerPos = new THREE.Vector3(
//                     center.x + Math.cos(angle) * radius,
//                     center.y + Math.sin(angle) * radius,
//                     center.z + 0.3
//                 );
//
//                 newMarkers.push({
//                     id: ann.label,
//                     position: markerPos,
//                     targetPosition: center,
//                     label: ann.label,
//                     description: ann.description,
//                 });
//             }
//         });
//
//         setMarkers(newMarkers);
//     }, [scene, annotations]);
//
//     return (
//         <>
//             <primitive object={scene} />
//             {markers.map((m) => (
//                 <Marker key={m.id} {...m} onHover={onPartHover} />
//             ))}
//         </>
//     );
// }
//
// // ===== Viewer =====
// export default function Viewer() {
//     const [hoveredDescription, setHoveredDescription] = useState<string | null>(null);
//
//     // Легенда теперь полностью соответствует номерам деталей
//     const legend = [
//         "3 — Основание",
//         "4 — Винты крепления",
//         "5 — Корпус",
//         "6 — Упругие шарниры",
//         "7 — Основной магнит",
//         "8 — Инерционная масса",
//         "9 — Дополнительный магнит",
//         "10 — Астазирующая пружина",
//         "11 — Температурный компенсатор",
//         "12 — Винт регулировки положения",
//         "13 — Винт регулировки периода",
//         "14 — Осевые арретиры",
//         "15 — Центральный арретир",
//         "16 — Кабельный вывод",
//     ];
//
//     return (
//         <div style={{ width: "100%", height: "100vh", position: "relative" }}>
//             <Canvas camera={{ position: [3, 2, 3], fov: 45 }}>
//                 <ambientLight intensity={0.6} />
//                 <directionalLight position={[5, 5, 5]} intensity={1} />
//                 <AnnotatedModel onPartHover={setHoveredDescription} />
//                 <OrbitControls />
//             </Canvas>
//
//             {/* легенда */}
//             <div style={{
//                 position: "absolute",
//                 right: 20,
//                 top: 20,
//                 background: "rgba(255,255,255,0.97)",
//                 padding: "18px",
//                 borderRadius: 14,
//                 color: "#000",
//                 fontSize: 16,
//                 lineHeight: 1.6,
//                 boxShadow: "0 8px 24px rgba(0,0,0,0.25)"
//             }}>
//                 <h3 style={{ marginTop: 0, fontSize: 18 }}>Обозначения (по тексту)</h3>
//                 {legend.map((item, i) => (
//                     <div key={i}>{item}</div>
//                 ))}
//             </div>
//
//             {/* описание при наведении */}
//             <div
//                 style={{
//                     position: "absolute",
//                     bottom: 20,
//                     left: 20,
//                     maxWidth: 420,
//                     background: "rgba(255,255,255,0.97)",
//                     borderRadius: 16,
//                     padding: "18px 20px",
//                     color: "#000",
//                     fontSize: 18,
//                     lineHeight: 1.5,
//                     boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
//                 }}
//             >
//                 {hoveredDescription || "Наведите курсор на номер детали"}
//             </div>
//         </div>
//     );
// }