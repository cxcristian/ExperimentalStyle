import { motion } from 'framer-motion';
import { CodeDisplay } from './CodeDisplay';
import { InfoPanel } from './InfoPanel';
import { useAnimationStore } from '../../stores/animationStore';
import { codeSnippets } from '../../data/codeSnippets';

export function Overlay() {
  const { currentSnippet, setCurrentSnippet } = useAnimationStore();

  return (
    <div style={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={styles.header}
      >
        <h1 style={styles.title}>CODE SIMULATOR</h1>
        <p style={styles.subtitle}>High-Level Code Visualization</p>
      </motion.div>

      <div style={styles.content}>
        <CodeDisplay
          code={codeSnippets[currentSnippet]?.code || ''}
          language={codeSnippets[currentSnippet]?.language || 'typescript'}
        />
        <InfoPanel />
      </div>

      <div style={styles.navigation}>
        {codeSnippets.map((snippet, index) => (
          <button
            key={snippet.id}
            onClick={() => setCurrentSnippet(index)}
            style={{
              ...styles.navButton,
              ...(index === currentSnippet ? styles.navButtonActive : {}),
            }}
          >
            {index + 1}
          </button>
        ))}
      </div>

      <div style={styles.scanlines} />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 10,
    pointerEvents: 'none',
    display: 'flex',
    flexDirection: 'column',
    padding: '2rem',
    boxSizing: 'border-box',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  title: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '2.5rem',
    fontWeight: 700,
    color: '#00ff41',
    textShadow: '0 0 10px #00ff41, 0 0 20px #00ff41, 0 0 40px #00ff41',
    margin: 0,
    letterSpacing: '0.2em',
  },
  subtitle: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.9rem',
    color: '#00f3ff',
    textShadow: '0 0 5px #00f3ff',
    marginTop: '0.5rem',
    letterSpacing: '0.3em',
  },
  content: {
    flex: 1,
    display: 'flex',
    gap: '2rem',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navigation: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    marginTop: '2rem',
    pointerEvents: 'auto',
  },
  navButton: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.9rem',
    padding: '0.5rem 1rem',
    background: 'transparent',
    border: '1px solid #00ff41',
    color: '#00ff41',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  navButtonActive: {
    background: '#00ff41',
    color: '#0a0a0f',
    boxShadow: '0 0 10px #00ff41',
  },
  scanlines: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)',
    pointerEvents: 'none',
    opacity: 0.3,
  },
};