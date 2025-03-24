import { DecodedToken } from '@/features/Login/hooks/useUserStatus';
import { persist, createJSONStorage } from 'zustand/middleware';
import { create } from 'zustand';

interface UserState {
  decodedToken: DecodedToken;
  setDecodedToken: (user: DecodedToken) => void;
  clearDecodedToken: () => void;
}

export const useDecodedToken = create(
  persist<UserState>(
    set => ({
      decodedToken: {} as DecodedToken,
      setDecodedToken: user => set(() => ({ decodedToken: user })),
      clearDecodedToken: () =>
        set(() => ({ decodedToken: {} as DecodedToken })),
    }),
    {
      name: 'auth-token',
      storage: createJSONStorage(() => sessionStorage),
      merge: (persistedState, currentState) => ({
        ...currentState,
        ...(persistedState as DecodedToken),
      }),
    }
  )
);
