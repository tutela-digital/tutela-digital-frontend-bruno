import NiceModal from '@ebay/nice-modal-react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import type { Step } from '../hooks/useWizard';

import ModalRegister, { showModalRegister } from './ModalRegister';

// Mock NiceModal.create para retornar o componente puro
vi.mock('@ebay/nice-modal-react', async () => {
  const actual = await vi.importActual<typeof import('@ebay/nice-modal-react')>(
    '@ebay/nice-modal-react'
  );
  return {
    __esModule: true,
    ...actual,
    create: (comp: React.ComponentType) => comp,
  };
});

const mockContinuation: Step = 'step2' as Step;
vi.mock('../hooks/useWizard', async () => {
  const mockStep: Step = 'step1' as Step;
  const mockInitializeStep = vi.fn();
  // Expor para asserção nos testes
  (
    globalThis as unknown as { mockInitializeStep: ReturnType<typeof vi.fn> }
  ).mockInitializeStep = mockInitializeStep;
  const useWizard = Object.assign(() => ({ step: mockStep }), {
    getState: () => ({ initializeStep: mockInitializeStep }),
  });
  const actual =
    await vi.importActual<typeof import('../hooks/useWizard')>(
      '../hooks/useWizard'
    );
  return {
    __esModule: true,
    ...actual,
    default: useWizard,
    getState: useWizard.getState,
  };
});
vi.mock('./WizardMenu', () => ({
  __esModule: true,
  default: () => <div>WizardMenu</div>,
}));
vi.mock('./WizardContent', () => ({
  __esModule: true,
  default: (props: { step: Step }) => <div>WizardContent: {props.step}</div>,
}));
vi.mock('../../../shared/components/Portal', () => ({
  __esModule: true,
  default: (props: { children: React.ReactNode }) => (
    <div data-testid="portal">{props.children}</div>
  ),
}));

describe('ModalRegister', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve retornar null quando modal não visível', () => {
    // Arrange
    vi.spyOn(NiceModal, 'useModal').mockReturnValue({
      visible: false,
      hide: vi.fn(),
      remove: vi.fn(),
      keepMounted: false,
      resolve: vi.fn(),
      reject: vi.fn(),
      resolveHide: () => {},
      show: () => Promise.resolve(undefined),
      args: {},
      id: 'modal-id',
    });

    // Act
    render(<ModalRegister id="modal-id" />);

    // Assert
    expect(screen.queryByText(/cadastro/i)).not.toBeInTheDocument();
    expect(screen.queryByText('WizardMenu')).not.toBeInTheDocument();
  });

  test('showModalRegister deve inicializar passo e chamar NiceModal.show', () => {
    // Arrange
    const show = vi.spyOn(NiceModal, 'show').mockResolvedValue(undefined);

    // Act
    showModalRegister({
      email: 'test@example.com',
      continuation: mockContinuation,
    });

    // Assert
    expect(
      (
        globalThis as unknown as {
          mockInitializeStep: ReturnType<typeof vi.fn>;
        }
      ).mockInitializeStep
    ).toHaveBeenCalledWith(mockContinuation);
    expect(show).toHaveBeenCalledWith(ModalRegister, {
      email: 'test@example.com',
      continuation: mockContinuation,
    });
  });

  test('showModalRegister deve funcionar sem continuation', () => {
    // Arrange
    const show = vi.spyOn(NiceModal, 'show').mockResolvedValue(undefined);

    // Act
    showModalRegister({ email: 'test@example.com' });

    // Assert
    expect(
      (
        globalThis as unknown as {
          mockInitializeStep: ReturnType<typeof vi.fn>;
        }
      ).mockInitializeStep
    ).toHaveBeenCalledWith(undefined);
    expect(show).toHaveBeenCalledWith(ModalRegister, {
      email: 'test@example.com',
    });
  });
});
