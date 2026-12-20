import { create } from 'zustand';

type MessageType = 'error' | 'success' | 'info';

interface AuthState {
  email: string;
  password: string;
  remember: boolean;
  message: string;
  messageType: MessageType;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  toggleRemember: () => void;
  showMessage: (text: string, type: MessageType) => void;
  clearMessage: () => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  email: '',
  password: '',
  remember: false,
  message: '',
  messageType: 'info',
  setEmail: (value) => set({ email: value }),
  setPassword: (value) => set({ password: value }),
  toggleRemember: () => set((state) => ({ remember: !state.remember })),
  showMessage: (text, type) => set({ message: text, messageType: type }),
  clearMessage: () => set({ message: '' }),
  reset: () => set({ email: '', password: '', remember: false, message: '' }),
}));