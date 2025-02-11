import { NavBar } from '@/components/NavBar';
import { SideMenu } from '@/components/SideMenu';

export const GestaoUsuario = () => {
  return (
    <div>
      <NavBar />
      <div className="flex">
        <SideMenu />
      </div>
    </div>
  );
};
