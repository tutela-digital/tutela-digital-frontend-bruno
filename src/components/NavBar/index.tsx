import useAuth from '@/features/Register/hooks/useAuth';
import { Paths } from '@/infra/paths';
import { Button } from 'primereact/button';
import { Menubar } from 'primereact/menubar';
import { useNavigate } from 'react-router-dom';
import { MultiSelectSearch } from '../MultiSelectSearch';
import { useDecodedToken } from '@/features/Login/hooks/useDecodedToken';

interface NavBarProps {
  variant?: 'public' | 'protected';
}

export const NavBar = ({ variant = 'public' }: NavBarProps) => {
  const navigate = useNavigate();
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
          onClick={() => {
            useAuth.getState().logout();
            useDecodedToken.getState().clearDecodedToken();
            navigate(Paths.LOGIN);
          }}
        />
      </header>
    );
  }
};
