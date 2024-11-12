import { ShieldIcon } from "lucide-react";
import { Outlet, useNavigate } from "react-router-dom";
import { FaPowerOff, FaShieldAlt, FaSearch } from "react-icons/fa";
import Notificacoes from "../notificacoes";
import { Paths } from "../../infra/paths";
import { Toaster } from "@/components/ui/toaster";

export default function Layout() {
  const navigate = useNavigate();

  return (
    <div className="grid grid-rows-layout h-screen">
      <header className="bg-primary px-10 flex justify-between items-center">
        <div className="flex items-center">
          <FaShieldAlt fontSize={30} color="#fff" />
          <h1 className="text-2xl font-bold ml-4 text-white">Tutela Digital</h1>
        </div>

        <div className="flex items-center w-1/3 bg-white rounded-full overflow-hidden">
          <input
            type="text"
            placeholder="Busca por tags"
            className="flex-grow px-4 py-2 text-gray-700 focus:outline-none"
          />
          <button className="px-3">
            <FaSearch color="#825b3b" />
          </button>
        </div>

        <div className="flex items-center text-white">
          <span className="mr-5 font-bold">Olá, Rodolfo Ramos</span>
          <button
            className="flex items-center text-primary hover:opacity-90 bg-white px-2 py-1 rounded-md"
            onClick={() => navigate(Paths.LOGIN)}
          >
            <FaPowerOff fontSize={16} color="#825b3b" />
            <span className="ml-1 font-bold">Sair</span>
          </button>
        </div>
      </header>

      <section className="grid grid-cols-layout">
        <nav className="bg-[#ededed] text-[#21242B] shadow-sm">
          <ul className="flex flex-col items-center">
            <li className="bg-white py-3 gap-1 flex flex-col items-center border-l-4 border-[#301A8E] w-full">
              <ShieldIcon className="w-6 h-6" />
              <span className="text-[9px] text-center">Meus arquivos</span>
            </li>
            <Notificacoes />
          </ul>
        </nav>

        <main>
          <Outlet />
          <Toaster />
        </main>
      </section>
    </div>
  );
}
