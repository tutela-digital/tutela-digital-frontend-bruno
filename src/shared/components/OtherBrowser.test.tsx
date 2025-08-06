import { describe, expect, test } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { OtherBrowser } from './OtherBrowser';

describe('OtherBrowser', () => {
  test('deve renderizar a mensagem de navegador não suportado', () => {
    render(<OtherBrowser />);

    expect(
      screen.getByText(
        'Desculpe, mas seu navegador não é suportado. Por favor, use o Chrome ou o Firefox para instalar a extensão.'
      )
    ).toBeInTheDocument();
  });
});
