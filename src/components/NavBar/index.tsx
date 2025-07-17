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
      <Menubar start={start} className="px-10 bg-primary h-16 rounded-none" />
    );
  }
  if (variant === 'protected') {
    return (
      <header className="bg-primary px-10 min-h-16 flex justify-between items-center">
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
