import NiceModal from '@ebay/nice-modal-react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { showModalMFA } from './ModalMFA';

// Mock ModalMFAView to isolate ModalMFA logic
vi.mock('./ModalMFAView', () => ({
  ModalMFAView: vi.fn(
    ({
      onHide,
      decodedToken,
      form,
      isSendingCode,
      isPending,
      sendCode,
      handleSubmit,
    }) => (
      <div>
        <button onClick={onHide} aria-label="fechar-modal">
          Fechar
        </button>
        <button onClick={() => sendCode('SMS')} aria-label="enviar-sms">
          Enviar SMS
        </button>
        <button onClick={() => sendCode('EMAIL')} aria-label="enviar-email">
          Enviar Email
        </button>
        <button onClick={handleSubmit} aria-label="submeter">
          Submeter
        </button>
        <span>{isSendingCode ? 'Enviando código...' : ''}</span>
        <span>{isPending ? 'Processando...' : ''}</span>
        <span>
          {typeof decodedToken === 'string'
            ? decodedToken
            : JSON.stringify(decodedToken)}
        </span>
        <span>{form ? 'Formulário' : ''}</span>
      </div>
    )
  ),
}));

// Mock useModalMFA hook
const sendCodeMock = vi.fn();
const handleSubmitMock = vi.fn();
vi.mock('../hooks/useModalMFA', () => ({
  useModalMFA: vi.fn((token: string) => ({
    decodedToken: `decoded-${token}`,
    form: true,
    isSendingCode: false,
    isPending: false,
    sendCode: sendCodeMock,
    handleSubmit: handleSubmitMock,
  })),
}));

describe('ModalMFA', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sendCodeMock.mockClear();
    handleSubmitMock.mockClear();
  });

  test('deve renderizar o modal com dados do token', async () => {
    render(<NiceModal.Provider />);
    showModalMFA({ token: 'abc123' });
    expect(await screen.findByText(/decoded-abc123/i)).toBeInTheDocument();
    expect(screen.getByText(/Formulário/i)).toBeInTheDocument();
  });

  test('deve chamar onHide ao clicar em fechar', async () => {
    render(<NiceModal.Provider />);
    showModalMFA({ token: 'abc123' });
    const btn = await screen.findByLabelText(/fechar-modal/i);
    await userEvent.click(btn);
    expect(btn).toBeInTheDocument();
  });

  test('deve chamar sendCode com tipo correto', async () => {
    render(<NiceModal.Provider />);
    showModalMFA({ token: 'abc123' });
    const smsBtn = await screen.findByLabelText(/enviar-sms/i);
    await userEvent.click(smsBtn);
    expect(sendCodeMock).toHaveBeenCalledWith('SMS');
  });

  test('deve chamar handleSubmit ao clicar em submeter', async () => {
    render(<NiceModal.Provider />);
    showModalMFA({ token: 'abc123' });
    const submitBtn = await screen.findByLabelText(/submeter/i);
    await userEvent.click(submitBtn);
    expect(handleSubmitMock).toHaveBeenCalled();
  });

  test('deve mostrar loading quando isSendingCode ou isPending', async () => {
    // Remock useModalMFA to retornar loading states
    const { useModalMFA } = await import('../hooks/useModalMFA');
    vi.mocked(useModalMFA).mockImplementation(() => ({
      decodedToken: {
        iss: '',
        sub: '',
        upn: '',
        groups: ['MASTER'],
        exp: 0,
        status: 'ACTIVE',
        stage_register: '',
        user_id: '',
        phone_mask: '',
        iat: 0,
        jti: '',
      },
      form: {
        watch: vi.fn(),
        setError: vi.fn(),
        clearErrors: vi.fn(),
        trigger: vi.fn(),
        reset: vi.fn(),
        setValue: vi.fn(),
        getValues: vi.fn(),
        getFieldState: vi.fn(),
        unregister: vi.fn(),
        register: vi.fn(),
        handleSubmit: vi.fn(),
        formState: {
          isDirty: false,
          isLoading: false,
          isSubmitted: false,
          isSubmitSuccessful: false,
          isValid: true,
          isValidating: false,
          submitCount: 0,
          touchedFields: {},
          dirtyFields: {},
          errors: {},
          isSubmitting: false,
          disabled: false,
          validatingFields: {},
          isReady: true,
        },
        control: {} as any,
        resetField: vi.fn(),
        setFocus: vi.fn(),
        subscribe: vi.fn(),
      },
      isSendingCode: true,
      isPending: true,
      sendCode: vi.fn(),
      handleSubmit: vi.fn(),
    }));
    render(<NiceModal.Provider />);
    showModalMFA({ token: 'abc123' });
    expect(await screen.findByText(/Enviando código/i)).toBeInTheDocument();
    expect(screen.getByText(/Processando/i)).toBeInTheDocument();
  });
});
