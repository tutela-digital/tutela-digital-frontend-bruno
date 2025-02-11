import { Avatar } from 'primereact/avatar';
import { Button } from 'primereact/button';
import { Menu } from 'primereact/menu';
import { ProgressBar } from 'primereact/progressbar';

export const SideMenu = () => {
  const menuItems = [
    {
      template: () => (
        <div className="p-3">
          <div className="flex align-items-center gap-3">
            <Avatar icon="pi pi-user" shape="circle" size="large" />
            <div className="flex-col flex">
              <span className="text-sm font-bold">Nome do usuário</span>
              <span className="text-sm">example@email.com</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      label: 'Meus arquivos',
      icon: 'pi pi-shield',
      command: () => {},
    },
    {
      label: 'Notificações',
      icon: 'pi pi-bell',
      command: () => {},
    },
    {
      label: 'Ajuda',
      icon: 'pi pi-search',
      command: () => {},
    },

    {
      label: 'Configurações',
      icon: 'pi pi-cog',
      items: [
        {
          label: 'Dados cadastrais',
          icon: 'pi pi-user',
          command: () => {},
        },
        {
          label: 'Prepostos',
          icon: 'pi pi-users',
          command: () => {},
        },
        {
          label: 'Faturas e pagamentos',
          icon: 'pi pi-money-bill',
          command: () => {},
        },
      ],
    },
    {},
    {
      template: () => (
        <div className="p-3">
          <Button
            label="Comprar mais armazenamento"
            text
            raised
            className="p-3 rounded-xl text-xs border-primary border-2 text-primary"
          />
        </div>
      ),
    },
    {
      label: 'Capacidade',
      icon: 'pi pi-cloud',
      items: [
        {
          template: () => (
            <div className="p-3">
              <div className="flex flex-col items-center py-2">
                <span className="text-sm font-bold">5GB de 10GB</span>
              </div>
              <ProgressBar value={50} color="purple" />
            </div>
          ),
        },
      ],
    },
  ];

  return <Menu model={menuItems} className="w-fit" />;
};
