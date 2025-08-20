import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { DecodedToken } from '@/features/Login/hooks/useUserStatus';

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
