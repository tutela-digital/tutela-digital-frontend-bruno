import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { CertificateItem } from './CertificateItem';

// Mock do hook useSelectCertificate
const formatExpirationDate = vi.fn(date => `DATA:${date}`);
const isCertificateValid = vi.fn();
vi.mock('../hooks/useSelectCertificate', () => ({
  useSelectCertificate: () => ({ formatExpirationDate, isCertificateValid }),
}));

const baseCertificate = {
  label: 'Certificado XPTO',
  expirationDate: '2025-12-31',
  certificateData: 'mock-data',
  validity: 'valid',
};

describe('CertificateItem', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renderiza label, data formatada e selecionado', () => {
    isCertificateValid.mockReturnValue(true);
    render(
      <CertificateItem
        certificate={baseCertificate}
        isSelected={true}
        onSelect={vi.fn()}
      />
    );
    expect(screen.getByText('Certificado XPTO')).toBeInTheDocument();
    expect(screen.getByText(/DATA:2025-12-31/)).toBeInTheDocument();
    // Verifica classe de selecionado
    expect(screen.getByRole('button')).toHaveClass('bg-primary/10');
  });

  test('chama onSelect ao clicar quando válido', async () => {
    isCertificateValid.mockReturnValue(true);
    const onSelect = vi.fn();
    render(
      <CertificateItem
        certificate={baseCertificate}
        isSelected={false}
        onSelect={onSelect}
      />
    );
    const user = userEvent.setup();
    await user.click(screen.getByRole('button'));
    expect(onSelect).toHaveBeenCalledWith(baseCertificate);
  });

  test('NÃO chama onSelect ao clicar quando inválido', async () => {
    isCertificateValid.mockReturnValue(false);
    const onSelect = vi.fn();
    render(
      <CertificateItem
        certificate={baseCertificate}
        isSelected={false}
        onSelect={onSelect}
      />
    );
    const user = userEvent.setup();
    await user.click(screen.getByRole('button'));
    expect(onSelect).not.toHaveBeenCalled();
    // Mostra aviso de inválido
    expect(screen.getByText(/Certificado Inválido/i)).toBeInTheDocument();
  });

  test('chama onSelect ao pressionar Enter quando válido', async () => {
    isCertificateValid.mockReturnValue(true);
    const onSelect = vi.fn();
    render(
      <CertificateItem
        certificate={baseCertificate}
        isSelected={false}
        onSelect={onSelect}
      />
    );
    const user = userEvent.setup();
    const button = screen.getByRole('button');
    button.focus();
    await user.keyboard('{Enter}');
    expect(onSelect).toHaveBeenCalledWith(baseCertificate);
  });

  test('exibe placeholder se não houver label', () => {
    isCertificateValid.mockReturnValue(true);
    render(
      <CertificateItem
        certificate={{ ...baseCertificate, label: '' }}
        isSelected={false}
        onSelect={vi.fn()}
      />
    );
    expect(screen.getByText('[CERTIFICADO SEM NOME]')).toBeInTheDocument();
  });
});
