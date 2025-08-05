import NiceModal from '@ebay/nice-modal-react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { Certificate } from '@/features/Register/types';
import { act, render, screen } from '@/test/test-utils';

import { useCertificateSelection } from '../hooks/useCertificateSelection';

import ModalCertificate, {
  SelectCertificateProps,
  showModalCertificate,
} from './ModalCertificate';
import { showModalFinalized } from './ModalFinalized';

// Mocks
const mockSetSelectedCertificate = vi.fn();
const mockHandleSelect = vi.fn();
const mockSortCertificates = vi.fn();
const mockFormatExpirationDate = vi.fn((date: string) => date);
const mockIsCertificateValid = vi.fn(() => true);
const mockHide = vi.fn();

vi.mock('../hooks/useCertificateSelection', () => ({
  useCertificateSelection: vi.fn(),
}));

vi.mock('./ModalFinalized', () => ({
  showModalFinalized: vi.fn(),
}));

vi.mock('./CertificateItem', () => ({
  CertificateItem: vi.fn(({ cert, isSelected, onSelect }) => (
    <div
      data-testid={`certificate-item-${cert.label}`}
      onClick={() => onSelect(cert)}
      className={isSelected ? 'selected' : ''}
    >
      <span>{cert.label}</span>
      <span>Expira em: {cert.expirationDate}</span>
    </div>
  )),
}));

vi.mock('@ebay/nice-modal-react', () => ({
  default: {
    create: (comp: React.ComponentType) => comp,
    show: vi.fn(),
  },
  useModal: () => ({
    visible: true,
    hide: mockHide,
  }),
}));

// Certificados de teste
const validCertificate: Certificate = {
  label: 'Certificado Válido A1',
  certificateData: 'cert-data-1',
  expirationDate: '25/12/2025 00:00:00',
  validity: 'VALID',
};

const expiredCertificate: Certificate = {
  label: 'Certificado Expirado',
  certificateData: 'cert-data-2',
  expirationDate: '10/01/2020 00:00:00',
  validity: 'VALID',
};

const invalidCertificate: Certificate = {
  label: 'Certificado Inválido',
  certificateData: 'cert-data-3',
  expirationDate: '25/12/2025 00:00:00',
  validity: 'INVALID',
};

const defaultProps: SelectCertificateProps = {
  id: 'user-123',
  certificates: [validCertificate, expiredCertificate, invalidCertificate],
  token: 'test-token',
};

describe('ModalCertificate', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSortCertificates.mockReturnValue(defaultProps.certificates);

    // Mock padrão do hook
    vi.mocked(useCertificateSelection).mockReturnValue({
      selectedCertificate: null,
      setSelectedCertificate: mockSetSelectedCertificate,
      formatExpirationDate: mockFormatExpirationDate,
      isCertificateValid: mockIsCertificateValid,
      sortCertificates: mockSortCertificates,
      handleSelect: mockHandleSelect,
      isPending: false,
    });
  });

  test('deve exibir título e legenda do modal', () => {
    // Arrange & Act
    render(<ModalCertificate {...defaultProps} />);

    // Assert
    expect(screen.getByText('Selecione um Certificado')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Escolha um certificado válido da lista abaixo e clique em confirmar.'
      )
    ).toBeInTheDocument();
  });

  test('deve renderizar lista de certificados ordenados', () => {
    // Arrange & Act
    render(<ModalCertificate {...defaultProps} />);

    // Assert
    expect(mockSortCertificates).toHaveBeenCalledWith(
      defaultProps.certificates
    );
    expect(
      screen.getByTestId('certificate-item-Certificado Válido A1')
    ).toBeInTheDocument();
    expect(
      screen.getByTestId('certificate-item-Certificado Expirado')
    ).toBeInTheDocument();
    expect(
      screen.getByTestId('certificate-item-Certificado Inválido')
    ).toBeInTheDocument();
  });

  test('deve desabilitar botão confirmar quando nenhum certificado está selecionado', () => {
    // Arrange & Act
    render(<ModalCertificate {...defaultProps} />);

    // Assert
    const confirmButton = screen.getByRole('button', {
      name: /confirmar certificado/i,
    });
    expect(confirmButton).toBeDisabled();
  });

  test('deve habilitar botão confirmar quando certificado é selecionado', () => {
    // Arrange
    vi.mocked(useCertificateSelection).mockReturnValue({
      selectedCertificate: validCertificate,
      setSelectedCertificate: mockSetSelectedCertificate,
      formatExpirationDate: mockFormatExpirationDate,
      isCertificateValid: mockIsCertificateValid,
      sortCertificates: mockSortCertificates,
      handleSelect: mockHandleSelect,
      isPending: false,
    });

    // Act
    render(<ModalCertificate {...defaultProps} />);

    // Assert
    const confirmButton = screen.getByRole('button', {
      name: /confirmar certificado/i,
    });
    expect(confirmButton).not.toBeDisabled();
  });

  test('deve mostrar estado de carregamento no botão durante validação', () => {
    // Arrange
    vi.mocked(useCertificateSelection).mockReturnValue({
      selectedCertificate: validCertificate,
      setSelectedCertificate: mockSetSelectedCertificate,
      formatExpirationDate: mockFormatExpirationDate,
      isCertificateValid: mockIsCertificateValid,
      sortCertificates: mockSortCertificates,
      handleSelect: mockHandleSelect,
      isPending: true,
    });

    // Act
    render(<ModalCertificate {...defaultProps} />);

    // Assert
    const confirmButton = screen.getByRole('button', {
      name: /validando certificado/i,
    });
    expect(confirmButton).toBeInTheDocument();
    expect(confirmButton).toBeDisabled();
  });

  test('deve chamar handleSelect ao clicar no botão confirmar', async () => {
    // Arrange
    vi.mocked(useCertificateSelection).mockReturnValue({
      selectedCertificate: validCertificate,
      setSelectedCertificate: mockSetSelectedCertificate,
      formatExpirationDate: mockFormatExpirationDate,
      isCertificateValid: mockIsCertificateValid,
      sortCertificates: mockSortCertificates,
      handleSelect: mockHandleSelect,
      isPending: false,
    });

    const user = userEvent.setup();
    render(<ModalCertificate {...defaultProps} />);

    // Act
    const confirmButton = screen.getByRole('button', {
      name: /confirmar certificado/i,
    });
    await user.click(confirmButton);

    // Assert
    expect(mockHandleSelect).toHaveBeenCalled();
  });

  test('deve permitir seleção de certificado diferente', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<ModalCertificate {...defaultProps} />);

    // Act - selecionar primeiro certificado
    await user.click(
      screen.getByTestId('certificate-item-Certificado Válido A1')
    );

    // Act - selecionar segundo certificado
    await user.click(
      screen.getByTestId('certificate-item-Certificado Expirado')
    );

    // Assert
    expect(mockSetSelectedCertificate).toHaveBeenCalledWith(validCertificate);
    expect(mockSetSelectedCertificate).toHaveBeenCalledWith(expiredCertificate);
    expect(mockSetSelectedCertificate).toHaveBeenCalledTimes(2);
  });

  test('deve manter estado de seleção visualmente', async () => {
    // Arrange
    vi.mocked(useCertificateSelection).mockReturnValue({
      selectedCertificate: validCertificate,
      setSelectedCertificate: mockSetSelectedCertificate,
      formatExpirationDate: mockFormatExpirationDate,
      isCertificateValid: mockIsCertificateValid,
      sortCertificates: mockSortCertificates,
      handleSelect: mockHandleSelect,
      isPending: false,
    });

    const user = userEvent.setup();
    render(<ModalCertificate {...defaultProps} />);

    // Act
    await user.click(
      screen.getByTestId('certificate-item-Certificado Válido A1')
    );

    // Assert
    const selectedItem = screen.getByTestId(
      'certificate-item-Certificado Válido A1'
    );
    expect(selectedItem).toHaveClass('selected');
  });

  test('deve funcionar sem token opcional', () => {
    // Arrange
    const propsWithoutToken = {
      id: 'user-123',
      certificates: [validCertificate],
    };

    // Act
    render(<ModalCertificate {...propsWithoutToken} />);

    // Assert
    expect(screen.getByText('Selecione um Certificado')).toBeInTheDocument();
    expect(mockSortCertificates).toHaveBeenCalledWith([validCertificate]);
  });

  test('deve chamar useCertificateSelection com props corretas', () => {
    // Arrange & Act
    render(<ModalCertificate {...defaultProps} />);

    // Assert
    expect(useCertificateSelection).toHaveBeenCalledWith({
      id: 'user-123',
      token: 'test-token',
      onSuccess: expect.any(Function),
    });
  });

  test('deve ocultar modal e mostrar ModalFinalized no sucesso', () => {
    // Arrange
    render(<ModalCertificate {...defaultProps} />);

    // Act - Simular sucesso chamando o callback onSuccess
    const onSuccessCallback = vi.mocked(useCertificateSelection).mock
      .calls[0][0].onSuccess;
    act(() => {
      onSuccessCallback();
    });

    // Assert
    expect(mockHide).toHaveBeenCalled();
    expect(showModalFinalized).toHaveBeenCalled();
  });

  test('showModalCertificate deve chamar NiceModal.show', () => {
    // Arrange
    const showSpy = vi.spyOn(NiceModal, 'show');

    // Act
    showModalCertificate(defaultProps);

    // Assert
    expect(showSpy).toHaveBeenCalledWith(ModalCertificate, defaultProps);
  });
});
