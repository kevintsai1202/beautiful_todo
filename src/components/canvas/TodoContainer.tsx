import { MeshTransmissionMaterial, Text } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useTodoStore } from '../../store/useTodoStore'
import { TodoItem } from './TodoItem'

export const TodoContainer = () => {
    const { viewport } = useThree()
    const todos = useTodoStore((state) => state.todos)

    return (
        <group>
            {/* The Glass Card */}
            <mesh position={[0, 0, 0]}>
                <planeGeometry args={[viewport.width * 0.8, viewport.height * 0.8]} />
                <MeshTransmissionMaterial
                    backside
                    backsideThickness={1}
                    thickness={0.5}
                    roughness={0.05}
                    transmission={0.99}
                    distortion={0.1}
                    distortionScale={0.2}
                    chromaticAberration={0.02}
                    anisotropy={10}
                    color={"#ffffff"}
                />
            </mesh>

            {/* Title inside the 3D space (floating slightly in front) */}
            <Text
                position={[0, viewport.height * 0.35, 0.1]}
                fontSize={0.5}

                color="white"
                anchorX="center"
                anchorY="middle"
                font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
            >
                My Tasks
            </Text>

            {/* Todo Items */}
            <group position={[0, 1, 0.2]}>
                {todos.map((todo, index) => (
                    <TodoItem key={todo.id} todo={todo} index={index} />
                ))}
            </group>
        </group>
    )
}
