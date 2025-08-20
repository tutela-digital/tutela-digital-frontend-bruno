import { act, render, screen } from '@/test/test-utils';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { useBrowserDetection } from '@/shared/hooks/useBrowserDetection';
import { useExtensionStatus } from '@/shared/hooks/useExtensionStatus';

import ExtensionStatusModal from './ExtensionStatusModal';

// Mocks
vi.mock('@/shared/hooks/useBrowserDetection', () => ({
  useBrowserDetection: vi.fn(),
}));

vi.mock('@/shared/hooks/useExtensionStatus', () => ({
  useExtensionStatus: vi.fn(),
}));

vi.mock('./OtherBrowser', () => ({
  OtherBrowser: vi.fn(() => <div data-testid="mock-other-browser" />),
}));

vi.mock('./InstallationInstructions', () => ({
  InstallationInstructions: vi.fn(() => (
    <div data-testid="mock-installation-instructions" />
  )),
}));

vi.mock('primereact/dialog', () => ({
  Dialog: vi.fn(({ visible, onHide, children, header }) => {
    if (!visible) return null;
    return (
      <div role="dialog" aria-modal="true">
        <h2>{header}</h2>
        <button onClick={onHide} aria-label="close">Close</button>
        {children}
      </div>
    );
  }),
}));

vi.mock('@ebay/nice-modal-react', () => ({
  useModal: () => ({
    visible: true,
    hide: vi.fn(),
  }),
}));

describe('ExtensionStatusModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();

    // Default mocks
    vi.mocked(useBrowserDetection).mockReturnValue({
      name: 'chrome',
      isSupported: true,
    });
    vi.mocked(useExtensionStatus).mockReturnValue({
      isInstalled: true,
      isNativeModuleInstalled: true,
    });
  });

  test('não deve renderizar nada enquanto está carregando', () => {
    vi.mocked(useExtensionStatus).mockReturnValue({
      isInstalled: false,
      isNativeModuleInstalled: false,
    });

    render(<ExtensionStatusModal />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.queryByTestId('mock-other-browser')).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('mock-installation-instructions'),
    ).not.toBeInTheDocument();
  });

  test('deve renderizar OtherBrowser se o navegador não for suportado', () => {
    vi.mocked(useBrowserDetection).mockReturnValue({
      name: 'safari',
      isSupported: false,
    });

    render(<ExtensionStatusModal />);
    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(screen.getByTestId('mock-other-browser')).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('não deve renderizar nada se a extensão e o módulo nativo estiverem instalados', () => {
    render(<ExtensionStatusModal />);
    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.queryByTestId('mock-other-browser')).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('mock-installation-instructions'),
    ).not.toBeInTheDocument();
  });

  test('deve renderizar o modal de instalação se a extensão não estiver instalada', () => {
    vi.mocked(useExtensionStatus).mockReturnValue({
      isInstalled: false,
      isNativeModuleInstalled: false,
    });

    render(<ExtensionStatusModal />);
    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Extensão não encontrada' })).toBeInTheDocument();
    expect(
      screen.getByText(
        'Extensão não encontrada. Por favor, instale a extensão da BRy para continuar.',
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByTestId('mock-installation-instructions'),
    ).toBeInTheDocument();
  });

  test('deve chamar promptUserToInstallNativeModule se a extensão estiver instalada, mas o módulo nativo não', () => {
    const mockPrompt = vi.fn();
    Object.defineProperty(window, 'BryWebExtension', {
      value: { promptUserToInstallNativeModule: mockPrompt },
      writable: true,
    });

    vi.mocked(useExtensionStatus).mockReturnValue({
      isInstalled: true,
      isNativeModuleInstalled: false,
    });

    render(<ExtensionStatusModal />);
    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(mockPrompt).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
