import { Outlet } from 'react-router-dom';

import { NavBar } from '@/components/NavBar';

export const PublicLayout = () => {
  return (
    // Ocupa toda tela verticalmente
    <div className="min-h-screen flex flex-col">
      <NavBar />
      {/*A main ocupa todo espaco restante da tela.*/}
      <main className="flex flex-1 items-center">
        <Outlet />
      </main>
    </div>
  );
};
