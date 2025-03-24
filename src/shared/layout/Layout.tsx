import { SideMenu } from '@/components/SideMenu';
import { NavBar } from '@/components/NavBar';
import { Outlet } from 'react-router-dom';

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
