import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface MatrixRainProps {
  count?: number;
}

const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

export function MatrixRain({ count = 30 }: MatrixRainProps) {
  const meshRef = useRef<THREE.Points>(null);

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 50 * 3);
    const speeds = new Float32Array(count * 50);

    for (let col = 0; col < count; col++) {
      for (let row = 0; row < 50; row++) {
        const idx = col * 50 + row;
        positions[idx * 3] = (col - count / 2) * 0.4;
        positions[idx * 3 + 1] = (row - 25) * 0.4;
        positions[idx * 3 + 2] = -15 - Math.random() * 5;
        speeds[idx] = 0.05 + Math.random() * 0.1;
      }
    }

    return { positions, speeds };
  }, [count]);

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uChars: { value: chars },
      },
      vertexShader: `
        varying float vAlpha;
        
        void main() {
          vAlpha = 1.0;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = 12.0 * (50.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying float vAlpha;
        
        float random(vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
        }
        
        void main() {
          float charIndex = floor(random(vec2(gl_PointCoord.x, uTime)) * 62.0);
          float alpha = vAlpha * (1.0 - gl_PointCoord.y) * 0.7;
          
          vec3 color = vec3(0.0, 1.0, 0.25);
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, []);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const posArray = meshRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let col = 0; col < count; col++) {
        for (let row = 0; row < 50; row++) {
          const idx = col * 50 + row;
          posArray[idx * 3 + 1] -= speeds[idx];
          
          if (posArray[idx * 3 + 1] < -10) {
            posArray[idx * 3 + 1] = 10;
          }
        }
      }
      
      meshRef.current.geometry.attributes.position.needsUpdate = true;
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value =
        clock.elapsedTime;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <primitive object={shaderMaterial} attach="material" />
    </points>
  );
}