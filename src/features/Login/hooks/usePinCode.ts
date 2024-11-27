import { create } from "zustand";

interface PinStore {
  pin: string[];
  setPin: (index: number, value: string) => void;
  resetPin: () => void;
}

const usePinCode = create<PinStore>((set) => ({
  pin: ["", "", "", "", "", ""], // Inicializando com 6 valores vazios
  setPin: (index, value) =>
    set((state) => {
      const newPin = [...state.pin];
      newPin[index] = value;
      return { pin: newPin };
    }),
  resetPin: () => set({ pin: ["", "", "", "", "", ""] }),
}));

export default usePinCode;
