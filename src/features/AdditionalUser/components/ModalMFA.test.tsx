import NiceModal from '@ebay/nice-modal-react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { useMfa } from '../hooks/useMfa';

import ModalMFA, { showModalMFA } from './ModalMFA';

// Mock do NiceModal
vi.mock('@ebay/nice-modal-react', () => ({
  default: {
    create: (comp: React.ComponentType) => comp,
    show: vi.fn(),
  },
}));

// Mock do React Hook Form
vi.mock('react-hook-form', () => ({
  Controller: ({
    render: renderProp,
  }: {
    render: (props: { field: any; fieldState: any }) => any;
  }) => {
    const field = {
      onChange: vi.fn(),
      onBlur: vi.fn(),
      value: '',
      name: 'code',
      ref: vi.fn(),
    };
    const fieldState = {
      invalid: false,
      isTouched: false,
      isDirty: false,
      error: undefined,
    };
    return renderProp({ field, fieldState });
  },
}));

// Mock do hook useMfa
vi.mock('../hooks/useMfa', () => ({
  useMfa: vi.fn(),
}));

describe('ModalMFA', () => {
  const mockOnSubmit = vi.fn();
  const mockHandleSubmit = vi.fn(callback => callback);
  const mockHide = vi.fn();
  const mockUseMfa = vi.mocked(useMfa);

  const defaultMockReturn = {
    form: {
      control: {},
      handleSubmit: mockHandleSubmit,
      formState: { isSubmitted: false },
    },
    onSubmit: mockOnSubmit,
    isPending: false,
    phone_mask: '(11) *****-1234',
    modal: {
      visible: true,
      hide: mockHide,
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mockUseMfa.mockReturnValue(defaultMockReturn as any);
  });

  test('deve chamar useMfa com base64 correto', () => {
    // Arrange
    const base64Test =
      'eyJ1c2VyX2lkIjoiMTIzIiwicGhvbmVfbWFzayI6IigxMSkgKioqKiotMTIzNCJ9';

    // Act
    render(<ModalMFA base64={base64Test} id="test-modal" />, {
      withQueryClient: true,
    });

    // Assert
    expect(mockUseMfa).toHaveBeenCalledWith(base64Test);
  });

  test('deve renderizar o modal quando visible é true', () => {
    // Arrange & Act
    render(
      <ModalMFA
        base64="eyJ1c2VyX2lkIjoiMTIzIiwicGhvbmVfbWFzayI6IigxMSkgKioqKiotMTIzNCJ9"
        id="test-modal"
      />,
      { withQueryClient: true }
    );

    // Assert
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Confirmação de segurança')).toBeInTheDocument();
    expect(
      screen.getByText(/enviamos um código de 6 dígitos via sms/i)
    ).toBeInTheDocument();
    expect(screen.getByText('(11) *****-1234')).toBeInTheDocument();
  });
  test('não deve renderizar o modal quando visible é false', () => {
    // Arrange
    mockUseMfa.mockReturnValue({
      ...defaultMockReturn,
      modal: { visible: false, hide: mockHide },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);

    // Act
    render(
      <ModalMFA
        base64="eyJ1c2VyX2lkIjoiMTIzIiwicGhvbmVfbWFzayI6IigxMSkgKioqKiotMTIzNCJ9"
        id="test-modal"
      />,
      { withQueryClient: true }
    );

    // Assert
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('deve renderizar botão com texto correto quando não está carregando', () => {
    // Arrange & Act
    render(
      <ModalMFA
        base64="eyJ1c2VyX2lkIjoiMTIzIiwicGhvbmVfbWFzayI6IigxMSkgKioqKiotMTIzNCJ9"
        id="test-modal"
      />,
      { withQueryClient: true }
    );

    // Assert
    const button = screen.getByRole('button', { name: /validar/i });
    expect(button).toBeInTheDocument();
    expect(button).not.toBeDisabled();
  });

  test('deve renderizar botão desabilitado quando está carregando', () => {
    // Arrange
    mockUseMfa.mockReturnValue({
      ...defaultMockReturn,
      isPending: true,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);

    // Act
    render(
      <ModalMFA
        base64="eyJ1c2VyX2lkIjoiMTIzIiwicGhvbmVfbWFzayI6IigxMSkgKioqKiotMTIzNCJ9"
        id="test-modal"
      />,
      { withQueryClient: true }
    );

    // Assert
    const button = screen.getByRole('button', { name: /validando/i });
    expect(button).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  test('deve chamar onSubmit ao clicar no botão', async () => {
    // Arrange
    const user = userEvent.setup();
    render(
      <ModalMFA
        base64="eyJ1c2VyX2lkIjoiMTIzIiwicGhvbmVfbWFzayI6IigxMSkgKioqKiotMTIzNCJ9"
        id="test-modal"
      />,
      { withQueryClient: true }
    );

    // Act
    const button = screen.getByRole('button', { name: /validar/i });
    await user.click(button);

    // Assert
    expect(mockHandleSubmit).toHaveBeenCalled();
  });

  test('showModalMFA deve chamar NiceModal.show', () => {
    // Arrange
    const testBase64 = 'test-base64';

    // Act
    showModalMFA({ base64: testBase64 });

    // Assert
    expect(NiceModal.show).toHaveBeenCalledWith(ModalMFA, {
      base64: testBase64,
    });
  });
});
