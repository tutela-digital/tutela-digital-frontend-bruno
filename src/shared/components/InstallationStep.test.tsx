import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { InstallationStep } from './InstallationStep';

describe('InstallationStep', () => {
  test('deve renderizar o número do passo e o texto', () => {
    render(<InstallationStep stepNumber={1} text="Test instruction" />);

    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('Test instruction')).toBeInTheDocument();
  });

  test('deve renderizar o texto com HTML', () => {
    render(
      <InstallationStep stepNumber={2} text="Click <strong>here</strong>" />
    );

    expect(screen.getByText('Click')).toBeInTheDocument();
    expect(screen.getByText('here').tagName).toBe('STRONG');
  });

  test('deve renderizar um botão quando buttonOptions é fornecido', () => {
    const handleClick = vi.fn();
    render(
      <InstallationStep
        stepNumber={3}
        text=""
        buttonOptions={{
          label: 'Click me',
          icon: 'pi pi-check',
          onClick: handleClick,
        }}
      />
    );

    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();
    expect(screen.queryByText('pi pi-check')).not.toBeInTheDocument(); // Icon is not rendered as text
  });

  test('deve chamar onClick ao clicar no botão', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <InstallationStep
        stepNumber={4}
        text=""
        buttonOptions={{
          label: 'Click me',
          icon: 'pi pi-check',
          onClick: handleClick,
        }}
      />
    );

    const button = screen.getByRole('button', { name: /click me/i });
    await user.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
