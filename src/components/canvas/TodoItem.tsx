import { Text, useCursor } from '@react-three/drei'
import { useState } from 'react'
import { useTodoStore } from '../../store/useTodoStore'
import type { Todo } from '../../store/useTodoStore'

interface ThreeButtonProps {
    onClick: () => void
    color: string
    icon: string
    position: [number, number, number]
    hoverColor?: string
}

const ThreeButton = ({ onClick, color, icon, position, hoverColor }: ThreeButtonProps) => {
    const [hovered, setHovered] = useState(false)
    const [active, setActive] = useState(false)
    useCursor(hovered)

    return (
        <group
            position={position}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerDown={() => setActive(true)}
            onPointerUp={() => { setActive(false); onClick() }}
            scale={active ? 0.8 : hovered ? 1.1 : 1}
        >
            <mesh>
                <sphereGeometry args={[0.2, 32, 32]} />
                <meshStandardMaterial
                    color={hovered && hoverColor ? hoverColor : color}
                    emissive={hovered && hoverColor ? hoverColor : color}
                    emissiveIntensity={hovered ? 0.8 : 0.2}
                    roughness={0.2}
                    metalness={0.8}
                />
            </mesh>
            {/* Simple text icon - can be replaced with SVG/Texture if needed */}
            <Text
                position={[0, 0, 0.21]}
                fontSize={0.2}
                color="white"
                anchorX="center"
                anchorY="middle"
                font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
            >
                {icon}
            </Text>
        </group>
    )
}

interface TodoItemProps {
    todo: Todo
    index: number
}

export const TodoItem = ({ todo, index }: TodoItemProps) => {
    const toggleTodo = useTodoStore((state) => state.toggleTodo)
    const deleteTodo = useTodoStore((state) => state.deleteTodo)
    const [hovered, setHovered] = useState(false)

    // Position logic
    const yPos = 1.2 - index * 0.7

    return (
        <group
            position={[0, yPos, 0.1]}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
        >
            {/* Background panel (Clean dark strip) */}
            <mesh position={[0, 0, 0]}>
                <planeGeometry args={[6, 0.6]} />
                <meshStandardMaterial
                    color={todo.completed ? "#1a2e1a" : "#202025"}
                    transparent
                    opacity={0.8}
                    metalness={0.5}
                    roughness={0.5}
                />
            </mesh>

            {/* Border glow on hover */}
            {hovered && (
                <mesh position={[0, 0, -0.01]}>
                    <planeGeometry args={[6.1, 0.7]} />
                    <meshBasicMaterial color="#4f46e5" transparent opacity={0.3} />
                </mesh>
            )}

            {/* Text Label - Using 3D Text for integration, but keeping it clean */}
            <Text
                position={[-2.4, 0, 0.05]}
                fontSize={0.25}
                color={todo.completed ? "#666" : "white"}
                anchorX="left"
                anchorY="middle"
                maxWidth={4}
                font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
            >
                {todo.text}
                <meshBasicMaterial color={todo.completed ? "#666" : "white"} toneMapped={false} />
            </Text>

            {/* 3D Action Buttons */}
            <ThreeButton
                position={[2.0, 0, 0.1]}
                color={todo.completed ? "#22c55e" : "#555"}
                hoverColor="#22c55e"
                icon="✓"
                onClick={() => toggleTodo(todo.id)}
            />

            <ThreeButton
                position={[2.6, 0, 0.1]}
                color="#ef4444"
                icon="✕"
                onClick={() => deleteTodo(todo.id)}
            />

            {/* Strike through line if completed */}
            {todo.completed && (
                <mesh position={[-0.4, 0, 0.1]}>
                    <boxGeometry args={[4, 0.02, 0.01]} />
                    <meshBasicMaterial color="#666" />
                </mesh>
            )}
        </group>
    )
}
