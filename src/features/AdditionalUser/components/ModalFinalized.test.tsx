import NiceModal from '@ebay/nice-modal-react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { Paths } from '@/infra/paths';
import { render, screen } from '@/test/test-utils';

import ModalFinalized, { showModalFinalized } from './ModalFinalized';

// Mocks
const mockNavigate = vi.fn();
const mockHide = vi.fn();

vi.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
}));

vi.mock('@ebay/nice-modal-react', () => ({
  default: {
    create: (comp: React.ComponentType) => comp,
    show: vi.fn(),
    hide: vi.fn(),
  },
  useModal: () => ({
    visible: true,
    hide: mockHide,
  }),
}));

describe('ModalFinalized', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve exibir título e mensagem de sucesso', () => {
    // Arrange & Act
    render(<ModalFinalized id="test-modal" />);

    // Assert
    expect(screen.getByText('Cadastro concluido')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Cadastro realizado com sucesso! Agora você pode fazer login com seu certificado digital.'
      )
    ).toBeInTheDocument();
  });

  test('deve exibir botão de confirmação', () => {
    // Arrange & Act
    render(<ModalFinalized id="test-modal" />);

    // Assert
    const confirmButton = screen.getByRole('button', { name: /entendi/i });
    expect(confirmButton).toBeInTheDocument();
  });

  test('deve ocultar modal e navegar para login ao clicar no botão', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<ModalFinalized id="test-modal" />);

    // Act
    const confirmButton = screen.getByRole('button', { name: /entendi/i });
    await user.click(confirmButton);

    // Assert
    expect(mockHide).toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith(Paths.LOGIN);
  });

  test('deve aplicar classes CSS corretas no botão', () => {
    // Arrange & Act
    render(<ModalFinalized id="test-modal" />);

    // Assert
    const confirmButton = screen.getByRole('button', { name: /entendi/i });
    expect(confirmButton).toHaveClass('primary-button');
  });

  test('showModalFinalized deve chamar NiceModal.show', () => {
    // Arrange
    const showSpy = vi.spyOn(NiceModal, 'show');

    // Act
    showModalFinalized();

    // Assert
    expect(showSpy).toHaveBeenCalledWith(ModalFinalized);
  });

  test('deve verificar integração com hook de navegação', () => {
    // Arrange & Act
    render(<ModalFinalized id="test-modal" />);

    // Assert - Just verifying that the component renders without errors
    // The hook is called during render and mockNavigate is available for button click tests
    expect(
      screen.getByRole('button', { name: /entendi/i })
    ).toBeInTheDocument();
  });

  test('deve ter acessibilidade adequada', () => {
    // Arrange & Act
    render(<ModalFinalized id="test-modal" />);

    // Assert
    const dialog = screen.getByRole('dialog', { name: /cadastro concluido/i });
    expect(dialog).toBeInTheDocument();

    const button = screen.getByRole('button', { name: /entendi/i });
    expect(button).toBeInTheDocument();
  });
});
