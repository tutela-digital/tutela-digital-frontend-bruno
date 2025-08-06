import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';

import { render, screen, within } from '@/test/test-utils';

import { InstallationInstructions } from './InstallationInstructions';

describe('InstallationInstructions', () => {
  test('deve renderizar as instruções para o Chrome', () => {
    render(<InstallationInstructions browser="chrome" />);

    expect(
      screen.getByText(
        'Siga os passos para instalar a extensão da BRy no Chrome:'
      )
    ).toBeInTheDocument();

    const step2 = screen.getByText(/Clique no botão/);
    expect(within(step2).getByText('USAR NO CHROME')).toBeInTheDocument();
  });

  test('deve renderizar as instruções para o Firefox', () => {
    render(<InstallationInstructions browser="firefox" />);

    expect(
      screen.getByText(
        'Siga os passos para instalar a extensão da BRy no Firefox:'
      )
    ).toBeInTheDocument();

    const step2 = screen.getByText(/Clique no botão/);
    expect(within(step2).getByText('ADICIONAR AO FIREFOX')).toBeInTheDocument();
  });

  test('deve abrir o link da loja do Chrome ao clicar no botão', async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);

    render(<InstallationInstructions browser="chrome" />);

    const button = screen.getByRole('button', {
      name: /obter extensão do chrome/i,
    });
    await user.click(button);

    expect(openSpy).toHaveBeenCalledWith(
      'https://chrome.google.com/webstore/detail/mbpaklahifpfndjiefdfjhmkefppocfm',
      '_blank'
    );

    openSpy.mockRestore();
  });

  test('deve abrir o link da loja do Firefox ao clicar no botão', async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);

    render(<InstallationInstructions browser="firefox" />);

    const button = screen.getByRole('button', {
      name: /obter extensão do firefox/i,
    });
    await user.click(button);

    expect(openSpy).toHaveBeenCalledWith(
      'https://addons.mozilla.org/pt-BR/firefox/addon/assinatura-digital-navegador',
      '_blank'
    );

    openSpy.mockRestore();
  });
});
