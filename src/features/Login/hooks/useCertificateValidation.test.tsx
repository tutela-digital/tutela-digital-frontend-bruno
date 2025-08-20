import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { Certificate } from '@/shared/types/certificate';

import { useCertificateValidation } from './useCertificateValidation';

const createWrapper = () => {
  const queryClient = new QueryClient();
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

// Mocks globais para vi.mock (devem ser definidos no topo)
let mockSign: ReturnType<typeof vi.fn>;
let mockGet: ReturnType<typeof vi.fn>;
let mockValidateToken: ReturnType<typeof vi.fn>;
let mockValidateStage: ReturnType<typeof vi.fn>;
let mockToast: ReturnType<typeof vi.fn>;
let mockShowModalMFA: ReturnType<typeof vi.fn>;

vi.mock('@/services/userApi', () => ({
  default: { get: (...args: unknown[]) => mockGet(...args) },
}));
vi.mock('@/shared/hooks/use-toast', () => ({
  useToast: () => ({ toast: (...args: unknown[]) => mockToast(...args) }),
}));
vi.mock('./useUserStatus', () => ({
  default: () => ({
    validateToken: (...args: unknown[]) => mockValidateToken(...args),
  }),
}));
vi.mock('./useStageRegister', () => ({
  default: () => ({
    validateStage: (...args: unknown[]) => mockValidateStage(...args),
  }),
}));
vi.mock('../components/ModalMFA', () => ({
  showModalMFA: (...args: unknown[]) => mockShowModalMFA(...args),
}));

const baseCert: Certificate = {
  authorityKeyIdentifier: '',
  birthDate: '',
  certId: 'cert-1',
  certificateData: 'cert-data',
  certificateType: '',
  cnpj: '',
  cpf: '',
  email: '',
  expirationDate: '06/08/2026',
  icpBrasil: true,
  issueDate: '',
  issuer: '',
  keyLength: 2048,
  name: 'Certificado Válido',
  rg: '',
  serialNumber: '',
  subject: [],
  subjectKeyIdentifier: '',
  trusted: true,
  validity: 'VALID',
};

describe('useCertificateValidation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSign = vi.fn().mockResolvedValue({});
    mockGet = vi.fn().mockResolvedValue({ data: { token: 'token-123' } });
    mockValidateToken = vi.fn().mockReturnValue(true);
    mockValidateStage = vi.fn().mockReturnValue(true);
    mockToast = vi.fn();
    mockShowModalMFA = vi.fn();
    (
      window as unknown as { BryWebExtension: { sign: typeof mockSign } }
    ).BryWebExtension = { sign: mockSign };
  });

  test('deve chamar sign, userApi.get e showModalMFA em fluxo de sucesso', async () => {
    const onSuccess = vi.fn();
    const { result } = renderHook(
      () => useCertificateValidation({ onSuccess }),
      { wrapper: createWrapper() }
    );
    await act(async () => {
      await result.current.validateCertificate(baseCert);
    });
    expect(mockSign).toHaveBeenCalled();
    expect(mockGet).toHaveBeenCalled();
    expect(mockValidateToken).toHaveBeenCalledWith('token-123');
    expect(mockValidateStage).toHaveBeenCalledWith('token-123');
    expect(mockShowModalMFA).toHaveBeenCalledWith({ token: 'token-123' });
    expect(onSuccess).toHaveBeenCalled();
  });

  test('deve mostrar toast de erro e chamar onError se sign falhar', async () => {
    mockSign.mockRejectedValueOnce(new Error('sign error'));
    const onError = vi.fn();
    const { result } = renderHook(() => useCertificateValidation({ onError }), {
      wrapper: createWrapper(),
    });
    try {
      await act(async () => {
        await result.current.validateCertificate(baseCert);
      });
    } catch (e) {
      // erro esperado
    }
    // aguarda o ciclo de event loop para garantir que o toast foi chamado
    await new Promise(r => setTimeout(r, 0));
    expect(mockToast).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.stringMatching(/erro ao validar certificado/i),
        variant: 'destructive',
      })
    );
    expect(onError).toHaveBeenCalled();
  });

  test('deve mostrar toast de usuário não encontrado se status 401', async () => {
    mockSign.mockResolvedValue({});
    mockGet.mockRejectedValueOnce({ response: { status: 401 } });
    const onError = vi.fn();
    const { result } = renderHook(() => useCertificateValidation({ onError }), {
      wrapper: createWrapper(),
    });
    try {
      await act(async () => {
        await result.current.validateCertificate(baseCert);
      });
    } catch (e) {
      // erro esperado
    }
    await new Promise(r => setTimeout(r, 0));
    expect(mockToast).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.stringMatching(/usuário não encontrado/i),
        variant: 'destructive',
      })
    );
    expect(onError).toHaveBeenCalled();
  });

  test('deve chamar onHideModal quando erro ocorre', async () => {
    mockSign.mockRejectedValueOnce(new Error('sign error'));
    const onHideModal = vi.fn();
    const { result } = renderHook(
      () => useCertificateValidation({ onHideModal }),
      { wrapper: createWrapper() }
    );
    try {
      await act(async () => {
        await result.current.validateCertificate(baseCert);
      });
    } catch (e) {
      // erro esperado
    }
    await new Promise(r => setTimeout(r, 0));
    expect(onHideModal).toHaveBeenCalled();
  });

  test('deve chamar onHideModal se registro incompleto', async () => {
    mockValidateStage.mockReturnValueOnce(false);
    const onHideModal = vi.fn();
    const { result } = renderHook(
      () => useCertificateValidation({ onHideModal }),
      { wrapper: createWrapper() }
    );
    await act(async () => {
      await result.current.validateCertificate(baseCert);
    });
    expect(onHideModal).toHaveBeenCalled();
    expect(mockShowModalMFA).not.toHaveBeenCalled();
  });
});
