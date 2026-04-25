# ESTILO - Code Simulator

## Paleta de Colores

### Colores Principales (Cyberpunk)

| Nombre | Hex | Uso |
|--------|-----|-----|
| Deep Black | `#0a0a0f` | Background principal |
| Matrix Green | `#00ff41` | Código, acentos principales |
| Neon Cyan | `#00f3ff` | Efectos, highlights |
| Hot Pink | `#ff00ff` | Glitch, advertencias |
| Electric Blue | `#0066ff` | Links, elementos activos |
| Purple Haze | `#8b00ff` | Gradientes, sombras |

### Colores de Código (Sintaxis)

| Tipo | Hex |
|------|-----|
| Keywords | `#ff00ff` (Hot Pink) |
| Strings | `#00ff41` (Matrix Green) |
| Functions | `#00f3ff` (Neon Cyan) |
| Comments | `#4a5568` |
| Numbers | `#ff6b6b` |

## Tipografía

### Código
- **Fuente principal**: `JetBrains Mono` / `Fira Code`
- **Fallback**: `monospace`
- **Tamaño**: 14px - 16px

### Títulos
- **Fuente**: `Orbitron` (futurista)
- **Fallback**: `sans-serif`
- **Peso**: 700

### Body
- **Fuente**: `Inter` / `Roboto`
- **Tamaño**: 14px - 16px

## Efectos Visuales

### 1. Matrix Rain
- Caracteres binarios cayendo
- Velocidad: configurable (default 60fps)
- Opacidad: degradado vertical
- Color: Matrix Green con glow

### 2. Glitch
- Distorsión horizontal aleatoria
- RGB split (separación de canales)
- Duración: 100-300ms
- Frecuencia: aleatoria cada 2-5 segundos

### 3. Floating Code
- Texto 3D flotando en el espacio
- Parallax basado en mouse
- Profundidad: -10 a +10 en eje Z
- Rotación sutil automática

### 4. Particle Field
- Partículas orgánicas en background
- Movimiento: ruido Perlin
- Tamaño: 1-3px
- Color: gradiente Cyan → Purple
- Cantidad: 500-1000 partículas

### 5. Neon Glow
- CSS `box-shadow` y `text-shadow`
- Multiples capas para efecto "bloom"
- Color: según elemento (verde/cyan/pink)

### 6. Scanlines
- Overlay horizontal
- Opacidad: 5-10%
- Espaciado: 2px

## Animaciones

### Transiciones
- **Duración**: 200-500ms
- **Easing**: `ease-out` para entradas, `ease-in` para salidas

### Code Typing
- **Velocidad base**: 50-100ms por carácter
- **Variación**: ±20ms aleatorio
- **Cursor**: parpadeo 530ms

### Micro-interacciones
- Hover en botones: scale 1.05 + glow
- Click: scale 0.98 + flash

## Layout

### Canvas (3D)
- Occupy: 100vw x 100vh
- z-index: 0
- Posición: fixed

### Overlay (2D)
- z-index: 10
- Posición: absolute
- Pointer-events: none (excepto controles)

### Código Display
- Panel central o lateral
- Width: 60-80%
- Height: auto
- Background: rgba(10, 10, 15, 0.85)
- Border: 1px Matrix Green
- Border-radius: 8px

## Responsive

### Desktop (>1024px)
- Canvas completo
- Panel de código lateral o centrado

### Tablet (768-1024px)
- Canvas con opacity reducido
- Código en panel inferior

### Mobile (<768px)
- Solo efectos 2D básicos
- Código en panel scrollable

## Accesibilidad

- Reducir/desactivar efectos intensos
- Alto contraste en modo readability
- prefers-reduced-motion support