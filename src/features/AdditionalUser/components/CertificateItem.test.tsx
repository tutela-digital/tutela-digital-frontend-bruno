import { fireEvent } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { CertificateItem } from './CertificateItem';

const certMock = {
  label: 'Certificado A1',
  certificateData: 'data-mock',
  expirationDate: '2025-12-31',
  validity: 'valid',
};

const formatExpirationDate = (date: string) => `formatado: ${date}`;

describe('CertificateItem', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve exibir o nome do certificado e data formatada', () => {
    render(
      <CertificateItem
        cert={certMock}
        isSelected={false}
        isValid={true}
        onSelect={vi.fn()}
        formatExpirationDate={formatExpirationDate}
      />
    );
    expect(screen.getByText(/Certificado A1/i)).toBeInTheDocument();
    expect(screen.getByText(/formatado: 2025-12-31/i)).toBeInTheDocument();
  });

  test('deve chamar onSelect ao clicar quando válido', async () => {
    const onSelect = vi.fn();
    render(
      <CertificateItem
        cert={certMock}
        isSelected={false}
        isValid={true}
        onSelect={onSelect}
        formatExpirationDate={formatExpirationDate}
      />
    );
    fireEvent.click(screen.getByRole('button'));
    expect(onSelect).toHaveBeenCalledWith(certMock);
  });

  test('não deve chamar onSelect ao clicar quando inválido', async () => {
    const onSelect = vi.fn();
    render(
      <CertificateItem
        cert={certMock}
        isSelected={false}
        isValid={false}
        onSelect={onSelect}
        formatExpirationDate={formatExpirationDate}
      />
    );
    fireEvent.click(screen.getByRole('button'));
    expect(onSelect).not.toHaveBeenCalled();
  });

  test('deve mostrar "Certificado Inválido" quando não válido', () => {
    render(
      <CertificateItem
        cert={certMock}
        isSelected={false}
        isValid={false}
        onSelect={vi.fn()}
        formatExpirationDate={formatExpirationDate}
      />
    );
    expect(screen.getByText(/Certificado Inválido/i)).toBeInTheDocument();
  });

  test('deve aplicar estilos de selecionado', () => {
    render(
      <CertificateItem
        cert={certMock}
        isSelected={true}
        isValid={true}
        onSelect={vi.fn()}
        formatExpirationDate={formatExpirationDate}
      />
    );
    const label = screen.getByText(/Certificado A1/i);
    expect(label).toHaveClass('font-semibold');
  });

  test('deve disparar onSelect ao pressionar Enter ou Espaço', async () => {
    const onSelect = vi.fn();
    render(
      <CertificateItem
        cert={certMock}
        isSelected={false}
        isValid={true}
        onSelect={onSelect}
        formatExpirationDate={formatExpirationDate}
      />
    );
    const button = screen.getByRole('button', { name: /certificado a1/i });
    fireEvent.keyDown(button, { key: 'Enter', code: 'Enter', charCode: 13 });
    expect(onSelect).toHaveBeenCalledWith(certMock);
    onSelect.mockClear();
    fireEvent.keyDown(button, { key: ' ', code: 'Space', charCode: 32 });
    expect(onSelect).toHaveBeenCalledWith(certMock);
  });

  test('deve exibir placeholder quando label está vazio', () => {
    render(
      <CertificateItem
        cert={{ ...certMock, label: '' }}
        isSelected={false}
        isValid={true}
        onSelect={vi.fn()}
        formatExpirationDate={formatExpirationDate}
      />
    );
    expect(screen.getByText('[CERTIFICADO SEM NOME]')).toBeInTheDocument();
  });
});
