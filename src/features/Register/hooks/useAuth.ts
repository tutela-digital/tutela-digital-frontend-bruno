import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { jwtDecode } from 'jwt-decode';

interface State {
  token?: string;
  user_id?: string;
  setToken: (token: string) => void;
  logout: () => void;
}

const useAuth = create(
  persist<State>(
    set => ({
      token: undefined,
      setToken: token => {
        const decoded = jwtDecode<{
          user_id: string;
        }>(token);

        set({ token, user_id: decoded.user_id });
      },
      logout: () => {
        set({ token: undefined, user_id: undefined });
      },
    }),
    {
      name: 'tutela-digital-auth',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useAuth;
