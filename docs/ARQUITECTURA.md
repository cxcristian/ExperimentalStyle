# ARQUITECTURA - Code Simulator

## Estructura de Carpetas

```
src/
├── components/
│   ├── canvas/           # Componentes 3D (R3F)
│   │   ├── Scene.tsx
│   │   ├── FloatingCode.tsx
│   │   ├── MatrixRain.tsx
│   │   ├── CodeTyper.tsx
│   │   ├── GlitchText.tsx
│   │   └── ParticleField.tsx
│   ├── ui/               # Componentes 2D/overlay
│   │   ├── Overlay.tsx
│   │   ├── CodeDisplay.tsx
│   │   └── InfoPanel.tsx
│   └── effects/          # Shaders y post-processing
│       ├── GlitchEffect.tsx
│       └── ChromaticAberration.tsx
├── hooks/
│   ├── useCodeTyper.ts   # Lógica de escritura
│   └── useAnimationStore.ts
├── stores/
│   └── animationStore.ts # Estado global (Zustand)
├── shaders/
│   ├── matrix.vert
│   ├── matrix.frag
│   ├── glitch.vert
│   └── glitch.frag
├── data/
│   └── codeSnippets.ts   # Código a simular
├── styles/
│   └── globals.css
├── App.tsx
└── main.tsx
```

## Flujo de Datos

1. **CodeSnippets** → contiene código fuente en múltiples lenguajes
2. **useCodeTyper** → hook que simula escritura carácter a carácter
3. **animationStore** → estado global que controla:
   - Velocidad de escritura
   - Efectos activos
   - Fase de animación actual
4. **Scene (R3F)** → renderiza componentes 3D basados en el estado

## Componentes Principales

### Scene.tsx
- Canvas principal de Three.js
- Configuración de cámara, luces, post-processing

### FloatingCode.tsx
- Texto 3D flotante con efecto de parallax
- Código que "fluye" en el espacio

### MatrixRain.tsx
- Efecto matrix clásico con caracteres binarios
- Partículas que caen verticalmente

### CodeTyper.tsx
- Simulación de escritura en tiempo real
- Soporte para múltiples lenguajes (syntax highlighting)

### ParticleField.tsx
- Partículas background con movimiento orgánico
- Reacción a mouse/interacción

## Estado (Zustand)

```typescript
interface AnimationState {
  isTyping: boolean;
  currentSnippet: number;
  speed: number;
  effects: {
    matrix: boolean;
    glitch: boolean;
    particles: boolean;
  };
  setTyping: (value: boolean) => void;
  setSpeed: (value: number) => void;
  toggleEffect: (effect: string) => void;
}
```

## Shaders Personalizados

### matrix.frag
- Renderiza caracteres con efecto de caída
- Control de opacidad y color

### glitch.frag
- Distorsión horizontal/vertical
- RGB split (chromatic aberration)

## Dependencias

```json
{
  "three": "^0.160.0",
  "@react-three/fiber": "^8.15.0",
  "@react-three/drei": "^9.92.0",
  "@react-three/postprocessing": "^2.15.0",
  "zustand": "^4.4.0",
  "framer-motion": "^10.16.0"
}
```