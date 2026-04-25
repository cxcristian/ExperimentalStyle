import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

interface FloatingCodeProps {
  code: string;
}

export function FloatingCode({ code }: FloatingCodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lines = code.split('\n');

  const positions = useMemo(() => {
    return lines.map((_, i) => ({
      x: (Math.random() - 0.5) * 15,
      y: 5 - i * 0.5 + Math.random() * 2,
      z: (Math.random() - 0.5) * 10 - 5,
      rotationY: (Math.random() - 0.5) * 0.5,
    }));
  }, [lines.length]);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {lines.slice(0, 8).map((line, i) => (
        <Text
          key={i}
          position={[positions[i].x, positions[i].y, positions[i].z]}
          rotation={[0, positions[i].rotationY, 0]}
          fontSize={0.15}
          color="#00ff41"
          anchorX="left"
          font="https://fonts.gstatic.com/s/jetbrainsmono/v18/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKxjPVmUsaaDhw.woff2"
        >
          {line}
        </Text>
      ))}
    </group>
  );
}