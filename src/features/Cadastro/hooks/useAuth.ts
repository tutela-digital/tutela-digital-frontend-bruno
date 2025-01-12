import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { jwtDecode } from 'jwt-decode';

interface State {
  token?: string;
  user_id?: string;
  setToken: (token: string) => void;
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
    }),
    {
      name: 'tutela-digital-auth',
      getStorage: () => localStorage,
    }
  )
);

export default useAuth;
