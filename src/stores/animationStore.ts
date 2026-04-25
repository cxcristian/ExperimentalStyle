import { create } from 'zustand';

interface EffectsState {
  matrix: boolean;
  glitch: boolean;
  particles: boolean;
}

interface AnimationState {
  isTyping: boolean;
  currentSnippet: number;
  speed: number;
  effects: EffectsState;
  setTyping: (value: boolean) => void;
  setCurrentSnippet: (index: number) => void;
  setSpeed: (value: number) => void;
  toggleEffect: (effect: keyof EffectsState) => void;
}

export const useAnimationStore = create<AnimationState>((set) => ({
  isTyping: true,
  currentSnippet: 0,
  speed: 80,
  effects: {
    matrix: true,
    glitch: false,
    particles: true,
  },
  setTyping: (value) => set({ isTyping: value }),
  setCurrentSnippet: (index) => set({ currentSnippet: index }),
  setSpeed: (value) => set({ speed: value }),
  toggleEffect: (effect) =>
    set((state) => ({
      effects: {
        ...state.effects,
        [effect]: !state.effects[effect],
      },
    })),
}));