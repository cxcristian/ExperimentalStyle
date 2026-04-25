import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Noise } from '@react-three/postprocessing';
import { FloatingCode } from './FloatingCode';
import { ParticleField } from './ParticleField';
import { MatrixRain } from './MatrixRain';
import { useAnimationStore } from '../../stores/animationStore';
import { codeSnippets } from '../../data/codeSnippets';

export function Scene() {
  const { effects, currentSnippet } = useAnimationStore();
  const currentCode = codeSnippets[currentSnippet]?.code || '';

  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 60 }}
      style={{ position: 'fixed', top: 0, left: 0, zIndex: 0 }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={['#0a0a0f']} />
      <fog attach="fog" args={['#0a0a0f', 5, 25]} />

      {effects.particles && <ParticleField count={600} />}
      {effects.matrix && <MatrixRain count={25} />}
      <FloatingCode code={currentCode} />

      <ambientLight intensity={0.1} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#00f3ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#ff00ff" />

      <EffectComposer>
        <Bloom
          intensity={0.8}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
        />
        <Noise opacity={0.03} />
      </EffectComposer>
    </Canvas>
  );
}