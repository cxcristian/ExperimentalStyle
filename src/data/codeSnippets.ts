export interface CodeSnippet {
  id: number;
  language: string;
  title: string;
  code: string;
}

export const codeSnippets: CodeSnippet[] = [
  {
    id: 1,
    language: 'typescript',
    title: 'Neural Network Layer',
    code: `interface NeuralLayer {
  weights: number[][];
  biases: number[];
  activate(inputs: number[]): number[];
}

class DenseLayer implements NeuralLayer {
  constructor(
    public weights: number[][],
    public biases: number[]
  ) {}

  activate(inputs: number[]): number[] {
    return inputs.map((input, i) =>
      this.weights.reduce((sum, w, j) =>
        sum + w[j] * inputs[j], 0
      ) + this.biases[i]
    );
  }
}`,
  },
  {
    id: 2,
    language: 'rust',
    title: 'Concurrent Task Pool',
    code: `use std::sync::mpsc;
use std::thread;

struct TaskPool {
  workers: Vec<thread::JoinHandle<()>>,
}

impl TaskPool {
  fn new(size: usize) -> Self {
    let (tx, rx) = mpsc::channel();
    
    let workers: Vec<_> = (0..size)
      .map(|_| {
        let rx = rx.clone();
        thread::spawn(move || {
          while let Ok(task) = rx.recv() {
            task();
          }
        })
      })
      .collect();
    
    TaskPool { workers }
  }
}`,
  },
  {
    id: 3,
    language: 'python',
    title: 'Quantum State Simulation',
    code: `import numpy as np
from typing import Complex

class QuantumState:
    def __init__(self, num_qubits: int):
        self.num_qubits = num_qubits
        self.amplitudes = np.zeros(2**num_qubits, dtype=complex)
        self.amplitudes[0] = 1.0
    
    def apply_hadamard(self, qubit: int) -> None:
        H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
        # Apply transformation
        self.amplitudes = np.kron(H, self.amplitudes)`,
  },
  {
    id: 4,
    language: 'javascript',
    title: 'WebGL Shader Pipeline',
    code: `class ShaderPipeline {
  constructor(gl) {
    this.gl = gl;
    this.programs = new Map();
  }

  createProgram(vertexSrc, fragmentSrc) {
    const vs = this.compileShader(vertexSrc, gl.VERTEX_SHADER);
    const fs = this.compileShader(fragmentSrc, gl.FRAGMENT_SHADER);
    
    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    
    return program;
  }

  compileShader(source, type) {
    const shader = this.gl.createShader(type);
    this.gl.shaderSource(shader, source);
    this.gl.compileShader(shader);
    return shader;
  }
}`,
  },
];