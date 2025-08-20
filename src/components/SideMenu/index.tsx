import { useNavigate } from 'react-router-dom';

import { Avatar } from 'primereact/avatar';
// import { Button } from 'primereact/button';
import { Menu } from 'primereact/menu';

import { useDecodedToken } from '@/features/Login/hooks/useDecodedToken';
// import { ProgressBar } from 'primereact/progressbar';
import { Paths } from '@/infra/paths';

export const SideMenu = () => {
  const { decodedToken } = useDecodedToken();
  const navigate = useNavigate();
  // sub: Nome do usuário, upn: E-mail do usuário
  const userTemplate = (
    <div className="p-3">
      <div className="flex items-center gap-3">
        <Avatar icon="pi pi-user" shape="circle" size="large" />
        <div className="flex flex-col">
          <span className="text-sm font-bold">{decodedToken?.sub}</span>
          <span className="text-sm">{decodedToken?.upn}</span>
        </div>
      </div>
    </div>
  );

  // const storageTemplate = (
  //   <div className="p-3">
  //     <div className="flex flex-col items-center py-2">
  //       <span className="text-sm font-bold">5GB de 10GB</span>
  //     </div>
  //     <ProgressBar value={50} color="purple" />
  //   </div>
  // );

  const menuItems = [
    { template: userTemplate },
    {
      label: 'Meus arquivos',
      icon: 'pi pi-shield',
      command: () => {
        navigate(Paths.HOME);
      },
    },
    {
      label: 'Usuários',
      icon: 'pi pi-user',
      command: () => {
        navigate(Paths.USER_MANAGEMENT);
      },
    },
    // {
    //   label: 'Notificações',
    //   icon: 'pi pi-bell',
    //   badge: '2',
    //   command: () => {},
    // },
    // {
    //   label: 'Ajuda',
    //   icon: 'pi pi-search',
    //   command: () => {},
    // },
    // { separator: true },
    // {
    //   label: 'Configurações',
    //   icon: 'pi pi-cog',
    //   items: [
    //     {
    //       label: 'Dados cadastrais',
    //       icon: 'pi pi-user',
    //       command: () => {},
    //     },
    //     {
    //       label: 'Prepostos',
    //       icon: 'pi pi-users',
    //       command: () => {},
    //     },
    //     {
    //       label: 'Faturas e pagamentos',
    //       icon: 'pi pi-money-bill',
    //       command: () => {},
    //     },
    //   ],
    // },
    // { separator: true },
    // {
    //   label: 'Capacidade',
    //   icon: 'pi pi-cloud',
    //   items: [{ template: storageTemplate }],
    // },
    // {
    //   template: (
    //     <div className="p-3">
    //       <Button
    //         label="Comprar mais armazenamento"
    //         outlined
    //         className="p-3 rounded-xl text-xs border-primary border-2 text-primary"
    //       />
    //     </div>
    //   ),
    // },
  ];

  return (
    <div className="h-full shadow-md">
      <Menu model={menuItems} className="!w-72" /> {/* Pode ser feito via PT */}
    </div>
  );
};
