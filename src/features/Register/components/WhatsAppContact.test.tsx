import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { WhatsAppContact } from './WhatsAppContact';

vi.mock('primereact/button', () => ({
  Button: (
    props: React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string }
  ) => <button {...props}>{props.label}</button>,
}));

describe('WhatsAppContact', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renderiza texto e botão', () => {
    render(<WhatsAppContact onContact={vi.fn()} />);
    expect(
      screen.getByText(/precisa de outro tamanho de plano/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', {
        name: /solicitar outro plano pelo whatsapp/i,
      })
    ).toBeInTheDocument();
  });

  test('chama onContact ao clicar no botão', async () => {
    const onContact = vi.fn();
    render(<WhatsAppContact onContact={onContact} />);
    const user = userEvent.setup();
    const button = screen.getByRole('button', {
      name: /solicitar outro plano pelo whatsapp/i,
    });
    await user.click(button);
    expect(onContact).toHaveBeenCalled();
  });
});
