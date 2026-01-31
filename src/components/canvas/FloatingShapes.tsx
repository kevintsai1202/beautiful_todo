import { Float } from '@react-three/drei'

export const FloatingShapes = () => {
    return (
        <group>
            <Float speed={1.5} rotationIntensity={1} floatIntensity={2} floatingRange={[-1, 1]}>
                <mesh position={[-3, 2, -2]} rotation={[0, Math.PI / 4, 0]}>
                    <torusKnotGeometry args={[0.5, 0.15, 100, 16]} />
                    <meshStandardMaterial color="#8b5cf6" roughness={0.1} metalness={0.8} />
                </mesh>
            </Float>

            <Float speed={1.2} rotationIntensity={0.8} floatIntensity={1.5} floatingRange={[-0.5, 0.5]}>
                <mesh position={[3, -1, -3]} rotation={[Math.PI / 6, 0, 0]}>
                    <octahedronGeometry args={[0.8]} />
                    <meshStandardMaterial color="#3b82f6" roughness={0.1} metalness={0.8} />
                </mesh>
            </Float>

            <Float speed={2} rotationIntensity={1.5} floatIntensity={2.5}>
                <mesh position={[-2, -3, -1]} scale={0.5}>
                    <sphereGeometry args={[1, 32, 32]} />
                    <meshStandardMaterial color="#ec4899" roughness={0.2} metalness={0.5} />
                </mesh>
            </Float>
        </group>
    )
}
