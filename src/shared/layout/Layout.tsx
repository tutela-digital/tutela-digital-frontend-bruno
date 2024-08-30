import { ShieldIcon } from "lucide-react";
import { Outlet } from "react-router-dom";
import Notificacoes from "../notificacoes";

export default function Layout() {
  return (
    <div className="grid grid-rows-layout h-screen">
      <header className="bg-primary px-8 flex justify-between items-center">
        <span className="text-white font-bold text-2xl">Tutela Digital</span>
      </header>
      <section className="grid grid-cols-layout">
        <nav className="bg-[#F4F4F4] text-[#21242B] shadow-sm">
          <ul className="flex flex-col items-center">
            <li className="bg-white py-3 gap-1 flex flex-col items-center border-l-4 border-[#301A8E] w-full">
              <ShieldIcon className="w-6 h-6" />
              <span className="text-[9px] text-center">Meus arquivos</span>
            </li>
            <Notificacoes />
            <li></li>
          </ul>
        </nav>
        <main>
          <Outlet />
        </main>
      </section>
    </div>
  );
}
