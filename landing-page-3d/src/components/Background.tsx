import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { backgroundVertexShader, backgroundFragmentShader } from '../shaders/background'

export const Background = ({ scroll }: { scroll: number }) => {
    const meshRef = useRef<THREE.Mesh>(null)
    const { viewport } = useThree()

    const uniforms = useMemo(() => ({
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2() },
        uScroll: { value: 0 }
    }), [])

    useFrame((state) => {
        if (meshRef.current) {
            const material = meshRef.current.material as THREE.ShaderMaterial
            material.uniforms.uTime.value = state.clock.getElapsedTime()
            material.uniforms.uScroll.value = scroll
            material.uniforms.uResolution.value.set(viewport.width, viewport.height)
        }
    })

    return (
        <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
            <planeGeometry args={[1, 1]} />
            <shaderMaterial
                vertexShader={backgroundVertexShader}
                fragmentShader={backgroundFragmentShader}
                uniforms={uniforms}
                depthWrite={false}
            />
        </mesh>
    )
}
