import NiceModal from '@ebay/nice-modal-react';
import { describe, expect, test, vi } from 'vitest';

import { useBrowserDetection } from '@/shared/hooks/useBrowserDetection';
import { render, screen } from '@/test/test-utils';

import DigitalSignatureExtensionModal, {
  showDigitalSignatureExtensionModal,
} from './DigitalSignatureExtensionModal';

// Mocks
vi.mock('@/shared/hooks/useBrowserDetection', () => ({
  useBrowserDetection: vi.fn(),
}));

vi.mock('@/shared/components/InstallationInstructions', () => ({
  InstallationInstructions: vi.fn(({ browser }) => (
    <div data-testid="installation-instructions">{browser}</div>
  )),
}));

vi.mock('@/shared/components/OtherBrowser', () => ({
  OtherBrowser: vi.fn(() => (
    <div data-testid="other-browser-message">Unsupported</div>
  )),
}));

vi.mock('@ebay/nice-modal-react', () => ({
  default: {
    create: (comp: React.ComponentType) => comp,
    show: vi.fn(),
  },
  useModal: () => ({
    visible: true,
    hide: vi.fn(),
    id: 'test-modal',
  }),
}));

describe('DigitalSignatureExtensionModal', () => {
  test('deve renderizar as instruções de instalação para o Chrome', () => {
    vi.mocked(useBrowserDetection).mockReturnValue({
      name: 'chrome',
      isSupported: true,
    });

    render(<DigitalSignatureExtensionModal id="test-modal-id" />);

    const instructions = screen.getByTestId('installation-instructions');
    expect(instructions).toBeInTheDocument();
    expect(instructions).toHaveTextContent('chrome');
  });

  test('deve renderizar as instruções de instalação para o Firefox', () => {
    vi.mocked(useBrowserDetection).mockReturnValue({
      name: 'firefox',
      isSupported: true,
    });

    render(<DigitalSignatureExtensionModal id="test-modal-id" />);

    const instructions = screen.getByTestId('installation-instructions');
    expect(instructions).toBeInTheDocument();
    expect(instructions).toHaveTextContent('firefox');
  });

  test('deve renderizar a mensagem de navegador não suportado', () => {
    vi.mocked(useBrowserDetection).mockReturnValue({
      name: 'safari',
      isSupported: false,
    });

    render(<DigitalSignatureExtensionModal id="test-modal-id" />);

    expect(screen.getByTestId('other-browser-message')).toBeInTheDocument();
  });

  test('showDigitalSignatureExtensionModal deve chamar NiceModal.show', () => {
    const showSpy = vi.spyOn(NiceModal, 'show');
    showDigitalSignatureExtensionModal();
    expect(showSpy).toHaveBeenCalledWith(DigitalSignatureExtensionModal);
  });
});
