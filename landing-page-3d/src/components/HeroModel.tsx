import { useRef, useEffect } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { editable as e } from '@theatre/r3f'
import * as THREE from 'three'
import { KTX2Loader, MeshoptDecoder } from 'three-stdlib'

interface HeroModelProps {
    sheet: any
    scrollProgress: number
}

export const HeroModel = ({ sheet, scrollProgress }: HeroModelProps) => {
    const group = useRef<THREE.Group>(null)
    const actionRef = useRef<THREE.AnimationAction | null>(null)
    const frameCount = useRef(0) // Add frame counter for throttled logging
    const gl = useThree((state) => state.gl)

    const ktx2TranscoderPath = 'https://cdn.jsdelivr.net/gh/pmndrs/drei-assets@master/basis/'
    const dracoDecoderPath = 'https://www.gstatic.com/draco/v1/decoders/'

    const { nodes, materials, animations } = useGLTF(
        '/EW26_Hero_251207v3_compressed-optimized.glb',
        dracoDecoderPath,
        true, // useMeshopt
        (loader) => {
            const ktx2Loader = new KTX2Loader()
            ktx2Loader.setTranscoderPath(ktx2TranscoderPath)
            ktx2Loader.detectSupport(gl)
            loader.setKTX2Loader(ktx2Loader)

            // Explicitly set Meshopt if needed
            loader.setMeshoptDecoder(MeshoptDecoder)
        }
    )
    const { mixer } = useAnimations(animations, group)

    useEffect(() => {
        console.log('=== Animation Debug Info ===')
        console.log('Animations:', animations)
        console.log('Mixer:', mixer)
        
        if (mixer && animations && animations.length > 0) {
            // Manually create and play the animation action
            const clip = animations[0]
            console.log(`Setting up animation: ${clip.name}, duration: ${clip.duration}s`)
            const action = mixer.clipAction(clip)
            action.play()
            action.paused = true // Start paused for manual control
            
            // Set initial animation position - the desired flying pose
            const initialTime = 2.37 // The pose at 47% scroll (2.37s / 5s)
            action.time = initialTime
            mixer.update(0) // Force initial update
            
            actionRef.current = action
            console.log(`Action created, initial time set to: ${initialTime}s`)
            console.log('💡 Tip: Adjust initialTime (0-5) to find your desired starting pose')
        }
    }, [animations, mixer])

    useFrame(() => {
        if (actionRef.current && animations && animations.length > 0) {
            const animationDuration = animations[0].duration // 5s
            const startOffset = 2.37 // Start from this time
            
            // Map scroll progress (0-1) to animation time (2.37s - 5s), then loop back to start
            // This creates a range of 2.63s (5 - 2.37)
            const remainingDuration = animationDuration - startOffset
            const targetTime = startOffset + (scrollProgress * remainingDuration)
            
            // Directly set the action time
            actionRef.current.time = targetTime
            
            // Force update with delta 0 to apply the time without advancing
            actionRef.current.getMixer().update(0)
            
            // Show current time in page title for easy debugging
            if (typeof document !== 'undefined') {
                document.title = `Time: ${targetTime.toFixed(2)}s / ${animationDuration}s`
            }
            
            // Log every 60 frames (roughly once per second at 60fps)
            frameCount.current++
            if (frameCount.current % 60 === 0) {
                console.log(`🎬 Scroll: ${(scrollProgress * 100).toFixed(0)}% | Animation Time: ${targetTime.toFixed(2)}s / ${animationDuration}s`)
            }
        }
    })

    return (
        <e.group theatreKey="Hero Model" ref={group} dispose={null} scale={2}>
            <primitive object={nodes.Scene || nodes.RootNode || Object.values(nodes)[0]} />
        </e.group>
    )
}
