import { motion } from 'framer-motion';
import { useAnimationStore } from '../../stores/animationStore';

export function InfoPanel() {
  const { effects, toggleEffect, speed, setSpeed, currentSnippet } = useAnimationStore();

  const effectKeys = Object.keys(effects) as Array<keyof typeof effects>;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      style={styles.container}
    >
      <h3 style={styles.title}>CONTROLS</h3>

      <div style={styles.section}>
        <label style={styles.label}>Speed: {speed}ms</label>
        <input
          type="range"
          min="20"
          max="200"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          style={styles.slider}
        />
      </div>

      <div style={styles.section}>
        <label style={styles.label}>Effects</label>
        {effectKeys.map((effect) => (
          <button
            key={effect}
            onClick={() => toggleEffect(effect)}
            style={{
              ...styles.effectButton,
              ...(effects[effect] ? styles.effectButtonActive : {}),
            }}
          >
            {effect.toUpperCase()}
          </button>
        ))}
      </div>

      <div style={styles.stats}>
        <div style={styles.statItem}>
          <span style={styles.statLabel}>Snippet</span>
          <span style={styles.statValue}>{currentSnippet + 1}/4</span>
        </div>
      </div>
    </motion.div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    background: 'rgba(10, 10, 15, 0.85)',
    border: '1px solid #00f3ff',
    borderRadius: '8px',
    padding: '1.5rem',
    minWidth: '200px',
    boxShadow: '0 0 15px rgba(0, 243, 255, 0.2)',
  },
  title: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.9rem',
    color: '#00f3ff',
    marginTop: 0,
    marginBottom: '1.5rem',
    textShadow: '0 0 5px #00f3ff',
    letterSpacing: '0.1em',
  },
  section: {
    marginBottom: '1.5rem',
  },
  label: {
    display: 'block',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.75rem',
    color: '#888',
    marginBottom: '0.5rem',
    textTransform: 'uppercase',
  },
  slider: {
    width: '100%',
    accentColor: '#00ff41',
    cursor: 'pointer',
  },
  effectButton: {
    display: 'block',
    width: '100%',
    padding: '0.5rem',
    marginBottom: '0.5rem',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.75rem',
    background: 'transparent',
    border: '1px solid #333',
    color: '#666',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textAlign: 'left' as const,
  },
  effectButtonActive: {
    borderColor: '#00ff41',
    color: '#00ff41',
    boxShadow: '0 0 8px rgba(0, 255, 65, 0.4)',
  },
  stats: {
    borderTop: '1px solid rgba(0, 243, 255, 0.2)',
    paddingTop: '1rem',
  },
  statItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLabel: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.7rem',
    color: '#666',
  },
  statValue: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.85rem',
    color: '#00f3ff',
    textShadow: '0 0 5px #00f3ff',
  },
};