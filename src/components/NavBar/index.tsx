import { Button } from 'primereact/button';
import { Menubar } from 'primereact/menubar';

import { useLogout } from '@/shared/hooks/useLogout';

import { MultiSelectSearch } from '../MultiSelectSearch';

interface NavBarProps {
  variant?: 'public' | 'protected';
}

export const NavBar = ({ variant = 'public' }: NavBarProps) => {
  const handleLogout = useLogout();
  const start = <img alt="logo" src={'/logo.svg'} />;

  if (variant === 'public') {
    return (
      <header className="bg-primary flex min-h-16 items-center justify-center px-10">
        <Menubar start={start} className="h-16 w-full max-w-7xl" />
      </header>
    );
  }
  if (variant === 'protected') {
    return (
      <header className="bg-primary flex min-h-16 items-center justify-between px-10">
        <div className="flex items-center">{start}</div>
        <MultiSelectSearch />
        <Button
          label="Sair"
          icon="pi pi-sign-out"
          className="secondary-button bg-white"
          onClick={handleLogout}
        />
      </header>
    );
  }
};
