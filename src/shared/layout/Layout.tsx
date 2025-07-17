import { Outlet } from 'react-router-dom';

import { NavBar } from '@/components/NavBar';
import { SideMenu } from '@/components/SideMenu';

export default function Layout() {
  return (
    <div className="flex h-screen flex-col">
      <NavBar variant="protected" />

      <section className="flex flex-1">
        <SideMenu />
        <main className="w-full">
          <Outlet />
        </main>
      </section>
    </div>
  );
}
