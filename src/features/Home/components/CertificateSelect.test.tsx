import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { CertificateSelect, DigitalCertificate } from './CertificateSelect';

// Mocks dos hooks
vi.mock('@/shared/hooks/useCertificates', () => ({
  useCertificates: () => ({ certificates: mockCertificates }),
}));
vi.mock('@/shared/hooks/useValidCertificates', () => ({
  useValidCertificates: () => ({ validCertificates: mockValidCertificates }),
}));

const baseCert = {
  authorityKeyIdentifier: '',
  birthDate: '',
  certId: '',
  certificateData: '',
  certificateType: '',
  cnpj: '',
  cpf: '',
  email: '',
  expirationDate: '',
  icpBrasil: false,
  issueDate: '',
  issuer: 'Org',
  keyLength: 2048,
  name: '',
  rg: '',
  serialNumber: '',
  subject: [{ type: 'CN' }],
  subjectKeyIdentifier: '',
  trusted: true,
  validity: '',
};
const mockCertificates: DigitalCertificate[] = [
  { ...baseCert, label: 'Cert A', name: 'A', certId: '1', serialNumber: '1' },
  { ...baseCert, label: 'Cert B', name: 'B', certId: '2', serialNumber: '2' },
];
const mockValidCertificates = mockCertificates;

describe('CertificateSelect', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve exibir o título e o dropdown', () => {
    render(<CertificateSelect />);
    expect(screen.getByText(/1° Passo/i)).toBeInTheDocument();
    // Busca pelo id do container do dropdown
    const dropdown = screen
      .getByTestId('toast-provider')
      .querySelector('#certificate-select');
    expect(dropdown).toBeInTheDocument();
    // Busca pelo placeholder no span do dropdown
    const spans = screen.getAllByText('Escolha um certificado');
    expect(spans.some(el => el.tagName === 'SPAN')).toBe(true);
  });

  test('deve listar certificados válidos no dropdown', async () => {
    render(<CertificateSelect />);
    // O botão trigger do dropdown
    const trigger = screen.getByLabelText('Escolha um certificado');
    await userEvent.click(trigger);
    expect(screen.getByText('Cert A')).toBeInTheDocument();
    expect(screen.getByText('Cert B')).toBeInTheDocument();
  });

  test('deve chamar onSelectCertificate ao selecionar um certificado', async () => {
    const onSelectCertificate = vi.fn();
    render(<CertificateSelect onSelectCertificate={onSelectCertificate} />);
    const trigger = screen.getByLabelText('Escolha um certificado');
    await userEvent.click(trigger);
    await userEvent.click(screen.getByText('Cert B'));
    expect(onSelectCertificate).toHaveBeenCalledWith(mockCertificates[1]);
  });

  test('deve exibir o certificado selecionado externamente', () => {
    render(<CertificateSelect selectedCertificate={mockCertificates[1]} />);
    // O valor selecionado aparece no span do dropdown
    const spans = screen.getAllByText('Cert B');
    expect(spans.some(el => el.tagName === 'SPAN')).toBe(true);
  });
});
