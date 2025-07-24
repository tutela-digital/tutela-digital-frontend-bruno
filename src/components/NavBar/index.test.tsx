import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { NavBar } from './index';

// Mock do hook useLogout
const mockLogout = vi.fn();
vi.mock('@/shared/hooks/useLogout', () => ({
  useLogout: () => mockLogout,
}));

// Mock do componente MultiSelectSearch
vi.mock('../MultiSelectSearch', () => ({
  MultiSelectSearch: () => (
    <div data-testid="multi-select-search">MultiSelectSearch</div>
  ),
}));

describe('NavBar', () => {
  describe('variant public', () => {
    it('deve renderizar logo quando variant é public', () => {
      render(<NavBar variant="public" />);

      const logo = screen.getByAltText('logo');
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute('src', '/logo.svg');
    });

    it('não deve renderizar botão de logout quando variant é public', () => {
      render(<NavBar variant="public" />);

      const logoutButton = screen.queryByRole('button', { name: /sair/i });
      expect(logoutButton).not.toBeInTheDocument();
    });

    it('não deve renderizar MultiSelectSearch quando variant é public', () => {
      render(<NavBar variant="public" />);

      const multiSelect = screen.queryByTestId('multi-select-search');
      expect(multiSelect).not.toBeInTheDocument();
    });
  });

  describe('variant protected', () => {
    it('deve renderizar logo quando variant é protected', () => {
      render(<NavBar variant="protected" />);

      const logo = screen.getByAltText('logo');
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute('src', '/logo.svg');
    });

    it('deve renderizar MultiSelectSearch quando variant é protected', () => {
      render(<NavBar variant="protected" />);

      const multiSelect = screen.getByTestId('multi-select-search');
      expect(multiSelect).toBeInTheDocument();
    });

    it('deve renderizar botão de logout quando variant é protected', () => {
      render(<NavBar variant="protected" />);

      const logoutButton = screen.getByRole('button', { name: /sair/i });
      expect(logoutButton).toBeInTheDocument();
    });

    it('deve chamar handleLogout quando botão de logout é clicado', async () => {
      const user = userEvent.setup();
      render(<NavBar variant="protected" />);

      const logoutButton = screen.getByRole('button', { name: /sair/i });
      await user.click(logoutButton);

      expect(mockLogout).toHaveBeenCalledOnce();
    });
  });

  describe('comportamento padrão', () => {
    it('deve renderizar variant public por padrão', () => {
      render(<NavBar />);

      const logo = screen.getByAltText('logo');
      expect(logo).toBeInTheDocument();

      const logoutButton = screen.queryByRole('button', { name: /sair/i });
      expect(logoutButton).not.toBeInTheDocument();
    });
  });
});
