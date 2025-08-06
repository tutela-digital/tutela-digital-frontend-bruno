import { useForm } from 'react-hook-form';

import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { ModalMFAView } from './ModalMFAView';

describe('ModalMFAView', () => {
  const onHide = vi.fn();
  const sendCode = vi.fn();
  const handleSubmit = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve exibir o número mascarado do token', () => {
    function Wrapper() {
      const form = useForm({ defaultValues: { code: '' }, mode: 'onSubmit' });
      return (
        <ModalMFAView
          visible={true}
          onHide={onHide}
          decodedToken={{ phone_mask: '(99) 99999-9999' }}
          form={form}
          isSendingCode={false}
          isPending={false}
          sendCode={sendCode}
          handleSubmit={handleSubmit}
        />
      );
    }
    render(<Wrapper />);
    expect(screen.getByText(/99999-9999/i)).toBeInTheDocument();
  });

  test('deve chamar onHide ao fechar o modal', async () => {
    function Wrapper() {
      const form = useForm({ defaultValues: { code: '' }, mode: 'onSubmit' });
      return (
        <ModalMFAView
          visible={true}
          onHide={onHide}
          decodedToken={{ phone_mask: '(99) 99999-9999' }}
          form={form}
          isSendingCode={false}
          isPending={false}
          sendCode={sendCode}
          handleSubmit={handleSubmit}
        />
      );
    }
    render(<Wrapper />);
    const closeButton = screen.getByLabelText('Close');
    await userEvent.click(closeButton);
    expect(onHide).toHaveBeenCalled();
  });

  test('deve mostrar loading ao enviar código por e-mail', async () => {
    function Wrapper() {
      const form = useForm({ defaultValues: { code: '' }, mode: 'onSubmit' });
      return (
        <ModalMFAView
          visible={true}
          onHide={onHide}
          decodedToken={{ phone_mask: '(99) 99999-9999' }}
          form={form}
          isSendingCode={true}
          isPending={false}
          sendCode={sendCode}
          handleSubmit={handleSubmit}
        />
      );
    }
    render(<Wrapper />);
    expect(screen.getByRole('button', { name: /enviando/i })).toBeDisabled();
  });

  test('deve chamar sendCode ao clicar em enviar código por e-mail', async () => {
    function Wrapper() {
      const form = useForm({ defaultValues: { code: '' }, mode: 'onSubmit' });
      return (
        <ModalMFAView
          visible={true}
          onHide={onHide}
          decodedToken={{ phone_mask: '(99) 99999-9999' }}
          form={form}
          isSendingCode={false}
          isPending={false}
          sendCode={sendCode}
          handleSubmit={handleSubmit}
        />
      );
    }
    render(<Wrapper />);
    const btn = screen.getByRole('button', {
      name: /enviar código por e-mail/i,
    });
    await userEvent.click(btn);
    expect(sendCode).toHaveBeenCalledWith('EMAIL');
  });

  test('deve mostrar loading ao validar código', async () => {
    function Wrapper() {
      const form = useForm({ defaultValues: { code: '' }, mode: 'onSubmit' });
      return (
        <ModalMFAView
          visible={true}
          onHide={onHide}
          decodedToken={{ phone_mask: '(99) 99999-9999' }}
          form={form}
          isSendingCode={false}
          isPending={true}
          sendCode={sendCode}
          handleSubmit={handleSubmit}
        />
      );
    }
    render(<Wrapper />);
    expect(
      screen.getByRole('button', { name: /validando código/i })
    ).toBeDisabled();
  });

  test('deve chamar handleSubmit ao submeter o formulário', async () => {
    function Wrapper() {
      const form = useForm({ defaultValues: { code: '' }, mode: 'onSubmit' });
      return (
        <ModalMFAView
          visible={true}
          onHide={onHide}
          decodedToken={{ phone_mask: '(99) 99999-9999' }}
          form={form}
          isSendingCode={false}
          isPending={false}
          sendCode={sendCode}
          handleSubmit={handleSubmit}
        />
      );
    }
    render(<Wrapper />);
    const btn = screen.getByRole('button', {
      name: /validar código de ativação/i,
    });
    await userEvent.click(btn);
    expect(handleSubmit).toHaveBeenCalled();
  });
});
