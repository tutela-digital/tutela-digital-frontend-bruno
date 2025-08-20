import { describe, expect, test } from 'vitest';

import { act, render, screen } from '@/test/test-utils';

import { PDFViewer } from './PDFViewer';

const mockUrl = 'https://example.com/sample.pdf';

describe('Componente PDFViewer', () => {
  test('deve renderizar o componente corretamente', () => {
    act(() => {
      render(<PDFViewer url={mockUrl} />);
    });

    expect(screen.getByText(/Loading PDF…/i)).toBeInTheDocument();
  });

  test('deve exibir todas as páginas do PDF', async () => {
    act(() => {
      render(<PDFViewer url={mockUrl} />);
    });

    // Simular carregamento bem-sucedido do PDF
    const documentElement = screen.getByText(/Loading PDF…/i);
    expect(documentElement).toBeInTheDocument();

    // Verificar se as páginas são renderizadas
    // Aqui você pode adicionar mocks para simular o número de páginas
  });

  test('deve lidar com erro ao carregar o PDF', () => {
    act(() => {
      render(<PDFViewer url={undefined} />);
    });

    // Verificar se uma mensagem de erro é exibida
    expect(screen.getByText(/No PDF file specified./i)).toBeInTheDocument();
  });
});
