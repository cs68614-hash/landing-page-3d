import { Canvas, useFrame } from '@react-three/fiber'
import { ScrollControls, Scroll, Float, MeshDistortMaterial, useScroll } from '@react-three/drei'
import { Background } from './Background'
import { HeroModel } from './HeroModel'
import { editable as e, SheetProvider } from '@theatre/r3f'
import { getProject } from '@theatre/core'
import { useState, Suspense } from 'react'

// Create a Theatre.js project and sheet
const project = getProject('Landing Page')
const sheet = project.sheet('Scene')

function SceneContent() {
    const scrollData = useScroll()
    const [scrollPos, setScrollPos] = useState(0)

    useFrame(() => {
        // Map scroll to Theatre.js sequence position (0 to 10 seconds for example)
        const sequenceLength = 10
        const currentPos = scrollData.offset * sequenceLength
        sheet.sequence.position = currentPos
        setScrollPos(scrollData.offset)
    })

    return (
        <>
            <Background scroll={scrollPos} />

            <SheetProvider sheet={sheet}>
                <e.group theatreKey="Main Group">
                    <Suspense fallback={null}>
                        <HeroModel sheet={sheet} scrollProgress={scrollPos} />
                    </Suspense>

                    {/* <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                        <e.mesh theatreKey="Central Sphere">
                            <sphereGeometry args={[1, 64, 64]} />
                            <MeshDistortMaterial
                                color="#8844ff"
                                speed={2}
                                distort={0.4}
                                radius={1}
                            />
                        </e.mesh>
                    </Float> */}

                    <e.pointLight theatreKey="Primary Light" position={[5, 5, 5]} intensity={1.5} color="#00ffff" />
                    <e.pointLight theatreKey="Secondary Light" position={[-5, -5, 5]} intensity={1} color="#ff00ff" />
                </e.group>
            </SheetProvider>

            <Scroll html>
                <div style={{ width: '100vw', height: '400vh', pointerEvents: 'none' }}>
                    <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'auto' }}>
                        <h1 style={{ fontSize: '10vw', color: 'white', fontWeight: 'bold', textShadow: '0 0 20px rgba(0,0,0,0.5)' }}>
                            FUTURE
                        </h1>
                    </section>
                    <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'auto' }}>
                        <h2 style={{ fontSize: '8vw', color: 'white', textShadow: '0 0 20px rgba(0,0,0,0.5)' }}>
                            CREATIVITY
                        </h2>
                    </section>
                    <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'auto' }}>
                        <h2 style={{ fontSize: '8vw', color: 'white', textShadow: '0 0 20px rgba(0,0,0,0.5)' }}>
                            TECHNOLOGY
                        </h2>
                    </section>
                    <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'auto' }}>
                        <h2 style={{ fontSize: '8vw', color: 'white', textShadow: '0 0 20px rgba(0,0,0,0.5)' }}>
                            REVOLUTION
                        </h2>
                    </section>
                </div>
            </Scroll>
        </>
    )
}

export const Scene = () => {
    return (
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
            <color attach="background" args={['#050505']} />
            <ambientLight intensity={0.5} />
            <ScrollControls pages={4} damping={0.1}>
                <SceneContent />
            </ScrollControls>
        </Canvas>
    )
}
