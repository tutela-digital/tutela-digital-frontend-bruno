import { create } from 'zustand';

export interface TermoData {
  browser: string;
  so: string;
  latitude: number;
  longitude: number;
  checkbox_type: string;
}

interface TermosStore {
  termosAceitos: boolean;
  termosData?: TermoData[];
  aceitarTermos: (termosData: TermoData[]) => void;
  resetarTermos: () => void;
}

export const useTermosStore = create<TermosStore>(set => ({
  termosAceitos: false,
  termosData: [],
  aceitarTermos: (termosData: TermoData[]) =>
    set({ termosAceitos: true, termosData }),
  resetarTermos: () => set({ termosAceitos: false, termosData: [] }),
}));
