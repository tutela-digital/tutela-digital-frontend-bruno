import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { CertificateItem } from './CertificateItem';

const mockCertificate = {
  name: 'Test Certificate',
  expirationDate: '2025-12-31T23:59:59Z',
  issuer: 'Test CA',
  subject: [{ name: 'Test Subject', type: 'Pessoa Física' }],
  authorityKeyIdentifier: '',
  birthDate: '',
  certId: '',
  certificateData: '',
  certificateType: '',
  cpf: '',
  cnpj: '',
  email: '',
  fingerprint: '',
  issuedAt: '',
  notAfter: '',
  notBefore: '',
  organization: '',
  serialNumber: '',
  thumbprint: '',
  valid: true,
  icpBrasil: true,
  issueDate: '',
  keyLength: 2048,
  rg: '',
  uf: '',
  phone: '',
  subjectKeyIdentifier: '',
  trusted: true,
  validity: '',
};

const formatExpirationDate = (date: string) =>
  new Date(date).toLocaleDateString('pt-BR');

describe('CertificateItem', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  test('deve renderizar as informações do certificado', () => {
    render(
      <CertificateItem
        certificate={mockCertificate}
        isSelected={false}
        isValid={true}
        onSelect={() => {}}
        formatExpirationDate={formatExpirationDate}
      />
    );

    expect(screen.getByText('Test Certificate')).toBeInTheDocument();
    expect(screen.getByText(/expira em: 31\/12\/2025/i)).toBeInTheDocument();
  });

  test('deve chamar onSelect ao clicar em um certificado válido', async () => {
    const user = userEvent.setup();
    const handleSelect = vi.fn();
    render(
      <CertificateItem
        certificate={mockCertificate}
        isSelected={false}
        isValid={true}
        onSelect={handleSelect}
        formatExpirationDate={formatExpirationDate}
      />
    );

    await user.click(screen.getByRole('button'));
    expect(handleSelect).toHaveBeenCalledWith(mockCertificate);
  });

  test('não deve chamar onSelect ao clicar em um certificado inválido', async () => {
    const user = userEvent.setup();
    const handleSelect = vi.fn();
    render(
      <CertificateItem
        certificate={mockCertificate}
        isSelected={false}
        isValid={false}
        onSelect={handleSelect}
        formatExpirationDate={formatExpirationDate}
      />
    );

    await user.click(screen.getByRole('button'));
    expect(handleSelect).not.toHaveBeenCalled();
  });

  test('deve exibir o estado de selecionado', () => {
    render(
      <CertificateItem
        certificate={mockCertificate}
        isSelected={true}
        isValid={true}
        onSelect={() => {}}
        formatExpirationDate={formatExpirationDate}
      />
    );
    const button = screen.getByRole('button');
    expect(button).toHaveClass('bg-primary/10');
  });

  test('deve exibir o estado de inválido', () => {
    render(
      <CertificateItem
        certificate={mockCertificate}
        isSelected={false}
        isValid={false}
        onSelect={() => {}}
        formatExpirationDate={formatExpirationDate}
      />
    );

    expect(screen.getByText(/certificado inválido/i)).toBeInTheDocument();
    const button = screen.getByRole('button');
    expect(button).toHaveClass('opacity-50 cursor-not-allowed');
  });
});
