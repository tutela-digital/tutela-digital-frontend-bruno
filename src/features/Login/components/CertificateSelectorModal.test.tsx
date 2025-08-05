import NiceModal from '@ebay/nice-modal-react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { useCertificates } from '@/shared/hooks/useCertificates';
import { useValidCertificates } from '@/shared/hooks/useValidCertificates';
import { Certificate } from '@/shared/types/certificate';
import { render, screen } from '@/test/test-utils';

import { useCertificateSelection } from '../hooks/useCertificateSelection';
import { useCertificateValidation } from '../hooks/useCertificateValidation';

import CertificateSelectorModal, {
  showCertificateSelectorModal,
} from './CertificateSelectorModal';

// Mocks
const mockHide = vi.fn();
const mockValidateCertificate = vi.fn();
const mockHandleCertificateSelection = vi.fn();

vi.mock('@/shared/hooks/useCertificates', () => ({
  useCertificates: vi.fn(),
}));

vi.mock('@/shared/hooks/useValidCertificates', () => ({
  useValidCertificates: vi.fn(),
}));

vi.mock('../hooks/useCertificateSelection', () => ({
  useCertificateSelection: vi.fn(),
}));

vi.mock('../hooks/useCertificateValidation', () => ({
  useCertificateValidation: vi.fn(),
}));

vi.mock('./CertificateItem', () => ({
  CertificateItem: vi.fn(({ certificate, isSelected, onSelect, isValid }) => (
    <div
      data-testid={`certificate-item-${certificate.name}`}
      onClick={() => onSelect(certificate)}
      className={isSelected ? 'selected' : ''}
      data-is-valid={isValid}
    >
      <span>{certificate.name}</span>
    </div>
  )),
}));

vi.mock('@ebay/nice-modal-react', () => ({
  default: {
    create: (comp: React.ComponentType) => comp,
    show: vi.fn(),
    hide: vi.fn(),
  },
  useModal: () => ({
    visible: true,
    hide: mockHide,
  }),
}));

const validCertificate1: Certificate = {
  name: 'VALID_CERT_1',
  expirationDate: '2025-12-31T23:59:59Z',
  issuer: 'Test CA',
  subject: [{ type: 'Pessoa Física' }],
  validity: 'VALID',
  authorityKeyIdentifier: '',
  birthDate: '',
  certId: '',
  certificateData: '',
  certificateType: '',
  cpf: '',
  cnpj: '',
  email: '',
  issueDate: '',
  serialNumber: '',
  icpBrasil: true,
  keyLength: 2048,
  rg: '',
  subjectKeyIdentifier: '',
  trusted: true,
};

const validCertificate2: Certificate = {
  name: 'VALID_CERT_2',
  expirationDate: '2026-12-31T23:59:59Z',
  issuer: 'Test CA',
  subject: [{ type: 'Pessoa Física' }],
  validity: 'VALID',
  authorityKeyIdentifier: '',
  birthDate: '',
  certId: '',
  certificateData: '',
  certificateType: '',
  cpf: '',
  cnpj: '',
  email: '',
  issueDate: '',
  serialNumber: '',
  icpBrasil: true,
  keyLength: 2048,
  rg: '',
  subjectKeyIdentifier: '',
  trusted: true,
};

const invalidCertificate: Certificate = {
  name: 'INVALID_CERT',
  expirationDate: '2020-01-01T23:59:59Z',
  issuer: 'Test CA',
  subject: [{ type: 'Pessoa Física' }],
  validity: 'INVALID',
  authorityKeyIdentifier: '',
  birthDate: '',
  certId: '',
  certificateData: '',
  certificateType: '',
  cpf: '',
  cnpj: '',
  email: '',
  issueDate: '',
  serialNumber: '',
  icpBrasil: false,
  keyLength: 2048,
  rg: '',
  subjectKeyIdentifier: '',
  trusted: false,
};

const mockCertificates = [
  validCertificate1,
  validCertificate2,
  invalidCertificate,
];

describe('CertificateSelectorModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useCertificates).mockReturnValue({
      certificates: mockCertificates.map(c => ({ label: c.name, ...c })),
    });
    vi.mocked(useValidCertificates).mockReturnValue({
      sortedCertificates: mockCertificates.map(c => ({ label: c.name, ...c })),
      validCertificates: [validCertificate1, validCertificate2].map(c => ({
        label: c.name,
        ...c,
      })),
    });
    vi.mocked(useCertificateSelection).mockReturnValue({
      selectedCertificate: null,
      setSelectedCertificate: vi.fn(),
      handleCertificateSelection: mockHandleCertificateSelection,
      isCertificateValid: cert => cert.validity === 'VALID',
      formatExpirationDate: date => date,
    });
    vi.mocked(useCertificateValidation).mockReturnValue({
      validateCertificate: mockValidateCertificate,
      isPending: false,
    });
  });
  test('deve renderizar o modal com a lista de certificados', () => {
    render(<CertificateSelectorModal id="test-modal" />);
    expect(screen.getByText('Certificados')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Escolha um certificado válido da lista abaixo e clique em confirmar.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByTestId('certificate-item-VALID_CERT_1')
    ).toBeInTheDocument();
    expect(
      screen.getByTestId('certificate-item-VALID_CERT_2')
    ).toBeInTheDocument();
    expect(
      screen.getByTestId('certificate-item-INVALID_CERT')
    ).toBeInTheDocument();
  });
  test('deve chamar handleCertificateSelection ao selecionar um item', async () => {
    const user = userEvent.setup();
    render(<CertificateSelectorModal id="test-modal" />);
    const certificateItem = screen.getByTestId('certificate-item-VALID_CERT_1');
    await user.click(certificateItem);
    expect(mockHandleCertificateSelection).toHaveBeenCalledWith({
      label: validCertificate1.name,
      ...validCertificate1,
    });
  });
  test('deve desabilitar o botão de confirmação se nenhum certificado for selecionado', () => {
    render(<CertificateSelectorModal id="test-modal" />);
    const confirmButton = screen.getByRole('button', {
      name: /confirmar certificado/i,
    });
    expect(confirmButton).toBeDisabled();
  });
  test('deve habilitar o botão de confirmação quando um certificado é selecionado', () => {
    vi.mocked(useCertificateSelection).mockReturnValue({
      selectedCertificate: validCertificate1,
      setSelectedCertificate: vi.fn(),
      handleCertificateSelection: mockHandleCertificateSelection,
      isCertificateValid: cert => cert.validity === 'VALID',
      formatExpirationDate: date => date,
    });
    render(<CertificateSelectorModal id="test-modal" />);
    const confirmButton = screen.getByRole('button', {
      name: /confirmar certificado/i,
    });
    expect(confirmButton).not.toBeDisabled();
  });
  test('deve chamar validateCertificate ao clicar em confirmar', async () => {
    const user = userEvent.setup();
    vi.mocked(useCertificateSelection).mockReturnValue({
      selectedCertificate: validCertificate1,
      setSelectedCertificate: vi.fn(),
      handleCertificateSelection: mockHandleCertificateSelection,
      isCertificateValid: cert => cert.validity === 'VALID',
      formatExpirationDate: date => date,
    });
    render(<CertificateSelectorModal id="test-modal" />);
    const confirmButton = screen.getByRole('button', {
      name: /confirmar certificado/i,
    });
    await user.click(confirmButton);
    expect(mockValidateCertificate).toHaveBeenCalledWith(validCertificate1);
  });
  test('deve exibir o botão "Adicionar certificado válido" se não houver certificados válidos', () => {
    vi.mocked(useValidCertificates).mockReturnValue({
      sortedCertificates: [invalidCertificate],
      validCertificates: [],
    });
    render(<CertificateSelectorModal id="test-modal" />);
    const addButton = screen.getByRole('button', {
      name: /adicionar certificado válido/i,
    });
    expect(addButton).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /confirmar certificado/i })
    ).not.toBeInTheDocument();
  });
  test('deve mostrar o estado de carregamento no botão de confirmação', () => {
    vi.mocked(useCertificateSelection).mockReturnValue({
      selectedCertificate: validCertificate1,
      setSelectedCertificate: vi.fn(),
      handleCertificateSelection: mockHandleCertificateSelection,
      isCertificateValid: cert => cert.validity === 'VALID',
      formatExpirationDate: date => date,
    });
    vi.mocked(useCertificateValidation).mockReturnValue({
      validateCertificate: mockValidateCertificate,
      isPending: true,
    });
    render(<CertificateSelectorModal id="test-modal" />);
    const confirmButton = screen.getByRole('button', {
      name: /validando certificado.../i,
    });
    expect(confirmButton).toBeDisabled();
  });
  test('showCertificateSelectorModal deve chamar NiceModal.show', () => {
    const showSpy = vi.spyOn(NiceModal, 'show');
    showCertificateSelectorModal();
    expect(showSpy).toHaveBeenCalledWith(CertificateSelectorModal);
  });
  test('deve chamar onHide ao fechar o modal', async () => {
    const user = userEvent.setup();
    render(<CertificateSelectorModal id="test-modal" />);
    const closeButton = screen.getByRole('button', { name: /close/i });
    await user.click(closeButton);
    expect(mockHide).toHaveBeenCalled();
  });
});
