import { DecodedToken } from '@/features/Login/hooks/useUserStatus';
import create from 'zustand';

interface UserState {
  decodedToken: DecodedToken | null;
  setDecodedToken: (user: DecodedToken) => void;
}

export const useDecodedToken = create<UserState>(set => ({
  decodedToken: null,
  setDecodedToken: user => set({ decodedToken: user }),
}));
