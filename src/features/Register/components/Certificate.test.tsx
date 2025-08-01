import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import Certificate from './Certificate';

// Mocks dos hooks e funções externas
vi.mock('@/shared/hooks/useCertificates', () => ({
  useCertificates: () => ({ certificates: [{ id: 'cert-1' }] }),
}));
vi.mock('@/shared/hooks/useValidCertificates', () => ({
  useValidCertificates: () => ({ validCertificates: [{ id: 'cert-1' }] }),
}));
vi.mock('../hooks/useTemporaryLogin', () => ({
  useTemporaryLogin: () => ({ data: { token: 'fake-token' } }),
}));
vi.mock('../hooks/useWizard', () => {
  return {
    __esModule: true,
    default: vi.fn(fn => fn({ userId: 'user-123', gotToNextStep: vi.fn() })),
    Step: { CERTIFICADO: 'certificado-step' },
  };
});

vi.mock('./SelectCertificate', () => ({
  showModalSelecionarCertParaCadastro: vi.fn(),
}));

// Reset mocks entre testes
beforeEach(() => {
  vi.clearAllMocks();
});

describe('Certificate', () => {
  test('deve renderizar título e botão', () => {
    render(<Certificate />);
    expect(
      screen.getByText(/víncular o certificado digital com a conta/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /acessar meu certificado digital/i })
    ).toBeInTheDocument();
  });

  test('deve chamar o modal ao clicar no botão quando habilitado', async () => {
    const user = userEvent.setup();
    render(<Certificate />);
    const button = screen.getByRole('button', {
      name: /acessar meu certificado digital/i,
    });
    expect(button).not.toBeDisabled();
    // Recupera o mock atualizado do módulo
    const { showModalSelecionarCertParaCadastro } = await import(
      './SelectCertificate'
    );
    await user.click(button);
    expect(showModalSelecionarCertParaCadastro).toHaveBeenCalledWith(
      expect.objectContaining({
        certificates: [{ id: 'cert-1' }],
        id: 'user-123',
        token: 'fake-token',
        onSuccess: expect.any(Function),
      })
    );
  });

  test('deve desabilitar o botão se não houver token', async () => {
    // Limpa o cache dos módulos para garantir que o novo mock será usado
    vi.resetModules();
    // Mocka hook para não retornar token
    vi.doMock('../hooks/useTemporaryLogin', () => ({
      useTemporaryLogin: () => ({ data: undefined }),
    }));
    // Reimporta o componente para usar o novo mock
    const { default: CertificateNoToken } = await import('./Certificate');
    render(<CertificateNoToken />);
    const button = screen.getByRole('button', {
      name: /acessar meu certificado digital/i,
    });
    expect(button).toBeDisabled();
  });
});
