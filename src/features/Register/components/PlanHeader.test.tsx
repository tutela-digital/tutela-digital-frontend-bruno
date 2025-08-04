import { describe, expect, test } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { PlanHeader } from './PlanHeader';

describe('PlanHeader', () => {
  test('deve exibir título e subtítulo corretamente', () => {
    render(<PlanHeader title="Título Teste" subtitle="Subtítulo Teste" />);
    expect(
      screen.getByRole('heading', { name: /título teste/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/subtítulo teste/i)).toBeInTheDocument();
  });
});
