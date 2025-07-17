import { Outlet } from 'react-router-dom';

import { NavBar } from '@/components/NavBar';
import { SideMenu } from '@/components/SideMenu';

export default function Layout() {
  return (
    <div className="grid grid-rows-layout h-screen">
      <NavBar variant="protected" />

      <section className="flex">
        <SideMenu />
        <main className="w-full">
          <Outlet />
        </main>
      </section>
    </div>
  );
}
