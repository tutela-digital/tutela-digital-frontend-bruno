import { Menubar } from 'primereact/menubar';

interface NavBarProps {
  variant?: 'public' | 'protected';
}

export const NavBar = ({ variant = 'public' }: NavBarProps) => {
  const start = <img alt="logo" src={'/logo.svg'} />;

  if (variant === 'public') {
    return (
      <Menubar start={start} className="px-10 bg-primary h-16 rounded-none" />
    );
  }
  // TODO: Desenvolver NavBar para rotas privadas
};
