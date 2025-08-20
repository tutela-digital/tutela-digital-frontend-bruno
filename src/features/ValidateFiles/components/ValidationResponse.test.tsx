import { describe, expect, test } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { ValidationResponse } from './ValidationResponse';

describe('ValidationResponse', () => {
  test('deve exibir mensagem de sucesso quando response.valid = true', () => {
    render(<ValidationResponse response={{ valid: true }} />);
    expect(
      screen.getByText(
        /documento válido: a assinatura digital deste documento é válida\./i
      )
    ).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveClass('p-inline-message-success');
  });

  test('deve exibir mensagem de erro quando response.valid = false', () => {
    render(<ValidationResponse response={{ valid: false }} />);
    expect(
      screen.getByText(
        /documento inválido: a assinatura digital deste documento é inválida\./i
      )
    ).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveClass('p-inline-message-error');
  });
});
