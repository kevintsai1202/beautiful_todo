import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, ContactShadows } from '@react-three/drei'
import { Suspense } from 'react'
import { TodoContainer } from './TodoContainer'
import { FloatingShapes } from './FloatingShapes'

export const Experience = () => {
    return (
        <Canvas
            shadows
            camera={{ position: [0, 0, 8], fov: 45 }}
            className="!absolute !top-0 !left-0 !w-full !h-full bg-slate-950"
        >
            <Suspense fallback={null}>
                {/* Environment & Lighting */}
                <Environment preset="city" />
                <ambientLight intensity={0.5} />
                <spotLight
                    position={[10, 10, 10]}
                    angle={0.15}
                    penumbra={1}
                    intensity={1}
                    castShadow
                />

                {/* Background Elements */}
                <FloatingShapes />

                {/* Main Glass Container */}
                <TodoContainer />

                <ContactShadows position={[0, -4, 0]} opacity={0.5} scale={20} blur={2} far={10} resolution={256} color="#000000" />

                <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 2.5} maxPolarAngle={Math.PI / 2} />
            </Suspense>
        </Canvas>
    )
}
