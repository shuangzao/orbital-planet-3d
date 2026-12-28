import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars, Float, Sparkles } from '@react-three/drei'
import { useRef, useState } from 'react'
import * as THREE from 'three'
import './App.css'

function Planet({ atmosphere }) {
  const ref = useRef()
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.y += delta * 0.12 })
  return <group ref={ref}>
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[2.25, 96, 96]} />
      <meshStandardMaterial color="#12617c" roughness={0.72} metalness={0.08} emissive="#041a2d" emissiveIntensity={0.55} />
    </mesh>
    <mesh scale={1.018}><sphereGeometry args={[2.25, 64, 64]} /><meshStandardMaterial color="#54e6ff" transparent opacity={0.05 + atmosphere * 0.13} side={THREE.BackSide} blending={THREE.AdditiveBlending} /></mesh>
    <mesh scale={1.055}><sphereGeometry args={[2.25, 64, 64]} /><meshBasicMaterial color="#4adfff" transparent opacity={0.04 + atmosphere * 0.08} side={THREE.BackSide} blending={THREE.AdditiveBlending} /></mesh>
    {[-0.8, 0.15, 0.82].map((y, i) => <mesh key={i} position={[0, y, 0]} rotation={[0.05 * i, 0, 0]} scale={[1, .12, 1]}><torusGeometry args={[1.72 - i * .09, .025, 8, 96]} /><meshBasicMaterial color="#78f5ef" transparent opacity={.28} /></mesh>)}
  </group>
}
function App() {
  const [paused, setPaused] = useState(false); const [atmosphere, setAtmosphere] = useState(.75)
  return <div className="app">
    <Canvas camera={{ position: [0, 0.15, 7.3], fov: 42 }} dpr={[1, 2]} shadows>
      <color attach="background" args={['#050a13']} /><fog attach="fog" args={['#050a13', 8, 17]} />
      <ambientLight intensity={.38} /><directionalLight position={[-4, 4, 5]} intensity={3.1} color="#b7f7ff" castShadow /><pointLight position={[4, -2, 3]} intensity={12} distance={9} color="#536bff" />
      <Stars radius={80} depth={40} count={2800} factor={2.2} saturation={.3} fade speed={paused ? 0 : .25} /><Sparkles count={100} scale={14} size={1.4} speed={paused ? 0 : .12} color="#7ddfff" />
      <Float speed={paused ? 0 : 1.1} rotationIntensity={.08} floatIntensity={.22}><Planet atmosphere={atmosphere} /></Float>
      <OrbitControls enablePan={false} minDistance={4.4} maxDistance={10} autoRotate={!paused} autoRotateSpeed={.45} enableDamping dampingFactor={.06} />
    </Canvas>
    <div className="vignette" /><header><div className="brand">ORBITAL <b>／</b> 03</div><div className="badge">LIVE EXPLORATION</div></header>
    <main className="panel"><div className="eyebrow">New world detected</div><h1>Meet <em>Kepler-9</em></h1><p>Sebuah dunia samudra hipotetis, berputar dalam cahaya bintang biru. Seret untuk mengorbit dan jelajahi permukaannya.</p><div className="stats"><div><strong>1.24×</strong><span>Earth radius</span></div><div><strong>281 K</strong><span>Surface temp</span></div><div><strong>02:47</strong><span>Signal delay</span></div></div></main>
    <section className="controls"><div className="control-head"><span>Orbit controls</span><button onClick={() => setPaused(!paused)}>{paused ? 'RESUME' : 'PAUSE'}</button></div><div className="row"><label>Atmosphere</label><input type="range" min="0" max="1" step=".01" value={atmosphere} onChange={e => setAtmosphere(+e.target.value)} /></div><p>Drag planet untuk memutar · scroll untuk zoom</p></section><footer><i />DEEP SPACE NETWORK · SECTOR 07</footer>
  </div>
}
export default App
