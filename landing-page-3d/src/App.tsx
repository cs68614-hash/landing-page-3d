import { Scene } from './components/Scene'
import studio from '@theatre/studio'
import extension from '@theatre/r3f/dist/extension'

// Initialize Theatre.js studio
try {
  studio.initialize()
  studio.extend(extension)
  console.log('Theatre.js Studio initialized')
} catch (e) {
  console.error('Theatre.js Studio initialization failed', e)
}

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Scene />
    </div>
  )
}

export default App
