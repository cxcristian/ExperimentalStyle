import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAnimationStore } from '../../stores/animationStore';

interface CodeDisplayProps {
  code: string;
  language: string;
}

const languageColors: Record<string, string> = {
  typescript: '#00f3ff',
  rust: '#ff6b6b',
  python: '#00ff41',
  javascript: '#ff00ff',
};

export function CodeDisplay({ code, language }: CodeDisplayProps) {
  const [displayedCode, setDisplayedCode] = useState('');
  const { isTyping, speed } = useAnimationStore();

  useEffect(() => {
    if (!isTyping) {
      setDisplayedCode(code);
      return;
    }

    let currentIndex = 0;
    setDisplayedCode('');

    const interval = setInterval(() => {
      if (currentIndex <= code.length) {
        setDisplayedCode(code.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [code, isTyping, speed]);

  const highlightedCode = displayedCode
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/(\/\/.*$)/gm, '<span style="color: #4a5568">$1</span>')
    .replace(/\b(const|let|var|function|class|interface|return|import|from|use|pub|fn|def|async|await|new|if|else)\b/g, '<span style="color: #ff00ff">$1</span>')
    .replace(/('.*?'|".*?")/g, '<span style="color: #00ff41">$1</span>')
    .replace(/\b(\d+)\b/g, '<span style="color: #ff6b6b">$1</span>')
    .replace(/\b([A-Z][a-zA-Z0-9]*)\s*\(/g, '<span style="color: #00f3ff">$1</span>(');

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      style={styles.container}
    >
      <div style={styles.header}>
        <div style={styles.dots}>
          <span style={{ ...styles.dot, background: '#ff5f56' }} />
          <span style={{ ...styles.dot, background: '#ffbd2e' }} />
          <span style={{ ...styles.dot, background: '#27c93f' }} />
        </div>
        <span style={{ ...styles.langLabel, color: languageColors[language] }}>
          {language.toUpperCase()}
        </span>
      </div>
      <pre
        style={styles.code}
        dangerouslySetInnerHTML={{ __html: highlightedCode }}
      />
      <div style={styles.cursor} />
    </motion.div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    width: 'min(700px, 90vw)',
    background: 'rgba(10, 10, 15, 0.9)',
    border: '1px solid #00ff41',
    borderRadius: '8px',
    overflow: 'hidden',
    position: 'relative',
    boxShadow: '0 0 20px rgba(0, 255, 65, 0.3), inset 0 0 30px rgba(0, 0, 0, 0.5)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem 1rem',
    background: 'rgba(0, 255, 65, 0.1)',
    borderBottom: '1px solid rgba(0, 255, 65, 0.3)',
  },
  dots: {
    display: 'flex',
    gap: '6px',
  },
  dot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
  },
  langLabel: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.75rem',
    fontWeight: 700,
    textShadow: '0 0 5px currentColor',
  },
  code: {
    margin: 0,
    padding: '1.5rem',
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    fontSize: '0.9rem',
    lineHeight: 1.6,
    color: '#e0e0e0',
    overflowX: 'auto',
    minHeight: '250px',
  },
  cursor: {
    position: 'absolute',
    bottom: '1rem',
    right: '1rem',
    width: '10px',
    height: '20px',
    background: '#00ff41',
    animation: 'blink 1s infinite',
    boxShadow: '0 0 10px #00ff41',
  },
};