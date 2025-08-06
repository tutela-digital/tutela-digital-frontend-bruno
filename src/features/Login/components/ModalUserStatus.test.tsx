import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import ModalUserStatus from './ModalUserStatus';

// Mock NiceModal
vi.mock('@ebay/nice-modal-react', () => {
  const actual = vi.importActual('@ebay/nice-modal-react');
  return {
    ...actual,
    default: {
      create: vi.fn(component => component),
    },
    useModal: vi.fn(() => ({
      visible: true,
      hide: vi.fn(),
    })),
  };
});

describe('ModalUserStatus', () => {
  test('deve renderizar o modal com título e descrição', () => {
    render(
      <ModalUserStatus
        id="test-modal"
        title="Título de Teste"
        description="Descrição de Teste"
      />
    );

    expect(screen.getByText('Título de Teste')).toBeInTheDocument();
    expect(screen.getByText('Descrição de Teste')).toBeInTheDocument();
  });

  test('deve chamar a ação quando o botão primário for clicado', async () => {
    const actionMock = vi.fn();
    render(
      <ModalUserStatus
        id="test-modal"
        title="Título de Teste"
        description="Descrição de Teste"
        action={actionMock}
      />
    );

    await userEvent.click(screen.getByRole('button', { name: /entendido/i }));
    expect(actionMock).toHaveBeenCalled();
  });

  test('deve chamar a segunda ação quando o botão secundário for clicado', async () => {
    const secondActionMock = vi.fn();
    render(
      <ModalUserStatus
        id="test-modal"
        title="Título de Teste"
        description="Descrição de Teste"
        secondAction={{ label: 'Cancelar', onClick: secondActionMock }}
      />
    );

    await userEvent.click(screen.getByRole('button', { name: /cancelar/i }));
    expect(secondActionMock).toHaveBeenCalled();
  });
});
