import * as NiceModalReact from '@ebay/nice-modal-react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import ModalDropzone from './ModalDropzone';

// Mocks
vi.mock('@ebay/nice-modal-react', () => ({
  __esModule: true,
  default: {
    create: <P extends object>(comp: React.ComponentType<P>) => comp,
    show: vi.fn(),
    hide: vi.fn(),
  },
  useModal: vi.fn(),
}));
vi.mock('primereact/button', () => ({
  Button: ({ onClick }: { onClick: () => void }) => (
    <button data-testid="close-btn" onClick={onClick} />
  ),
}));
vi.mock('@/features/Home/components/Dropzone', () => ({
  __esModule: true,
  default: () => <div data-testid="dropzone">Dropzone</div>,
}));
vi.mock('@/shared/components/Portal', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="portal">{children}</div>
  ),
}));

const useModalMock = vi.mocked(NiceModalReact).useModal;

function setupModal(visible: boolean = true) {
  useModalMock.mockReturnValue({
    visible,
    hide: vi.fn(),
    show: vi.fn(),
    remove: vi.fn(),
    keepMounted: false,
    resolve: vi.fn(),
    reject: vi.fn(),
    resolveHide: vi.fn(),
    id: 'modal-id',
    delayVisible: false,
    args: {},
  });
}

describe('ModalDropzone', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('não renderiza o conteúdo do modal se modal.visible for false', () => {
    setupModal(false);
    render(<ModalDropzone id="modal-id" />);
    // O ToastProvider sempre está presente, mas o modal não deve estar
    expect(screen.queryByTestId('portal')).not.toBeInTheDocument();
    expect(screen.queryByTestId('dropzone')).not.toBeInTheDocument();
    expect(screen.queryByTestId('close-btn')).not.toBeInTheDocument();
  });

  test('renderiza Dropzone, botão e Portal quando visível', () => {
    setupModal(true);
    render(<ModalDropzone id="modal-id" />);
    expect(screen.getByTestId('portal')).toBeInTheDocument();
    expect(screen.getByTestId('dropzone')).toBeInTheDocument();
    expect(screen.getByTestId('close-btn')).toBeInTheDocument();
  });

  test('chama modal.hide ao clicar no botão de fechar', async () => {
    const hide = vi.fn();
    useModalMock.mockReturnValue({
      visible: true,
      hide,
      show: vi.fn(),
      remove: vi.fn(),
      keepMounted: false,
      resolve: vi.fn(),
      reject: vi.fn(),
      resolveHide: vi.fn(),
      id: 'modal-id',
      delayVisible: false,
      args: {},
    });
    render(<ModalDropzone id="modal-id" />);
    const user = userEvent.setup();
    await user.click(screen.getByTestId('close-btn'));
    expect(hide).toHaveBeenCalled();
  });
});
