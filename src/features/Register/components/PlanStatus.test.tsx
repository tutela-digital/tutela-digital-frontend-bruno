import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { PlanStatus } from './PlanStatus';

describe('PlanStatus', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve exibir spinner quando isLoading=true', () => {
    render(<PlanStatus isLoading={true} isEmpty={false} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  test('deve exibir mensagem de vazio e botão recarregar quando isEmpty=true', () => {
    render(<PlanStatus isLoading={false} isEmpty={true} />);
    expect(
      screen.getByText('Nenhum plano disponível no momento.')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /recarregar/i })
    ).toBeInTheDocument();
  });

  test('deve exibir título e subtítulo do PlanHeader quando isEmpty=true', () => {
    render(<PlanStatus isLoading={false} isEmpty={true} />);
    expect(
      screen.getByRole('heading', { name: /escolha seu plano/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Selecione o plano que melhor atende às suas necessidades'
      )
    ).toBeInTheDocument();
  });

  test('deve retornar null quando não está carregando nem vazio', () => {
    render(<PlanStatus isLoading={false} isEmpty={false} />);
    // Não deve renderizar spinner, mensagem, botão ou header
    expect(screen.queryByRole('progressbar')).toBeNull();
    expect(
      screen.queryByText('Nenhum plano disponível no momento.')
    ).toBeNull();
    expect(screen.queryByRole('button', { name: /recarregar/i })).toBeNull();
    expect(
      screen.queryByRole('heading', { name: /escolha seu plano/i })
    ).toBeNull();
  });
});
