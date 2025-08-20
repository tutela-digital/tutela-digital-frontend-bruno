import NiceModal from '@ebay/nice-modal-react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { formatAppointmentDate } from '@/shared/utils/dateUtils';
import { render, screen } from '@/test/test-utils';

import ModalAppointment, { showModalAppointment } from './ModalAppointment';

// Mocks
const mockHide = vi.fn();
const mockGetAppointmentsById = vi.fn();
const mockAction = vi.fn();

vi.mock('@/features/Register/hooks/useAppointments', () => ({
  useAppointments: vi.fn(() => ({
    getAppointmentsById: mockGetAppointmentsById,
  })),
}));

vi.mock('@/shared/utils/dateUtils', () => ({
  formatAppointmentDate: vi.fn(date => `formatted-${date}`),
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

const mockAppointmentData = {
  available_dates: {
    date_time_init: '2025-03-30T10:15:00Z',
  },
};

describe('ModalAppointment', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGetAppointmentsById.mockReturnValue({
      data: mockAppointmentData,
      isLoading: false,
    });
  });

  test('não deve renderizar nada se estiver carregando', () => {
    mockGetAppointmentsById.mockReturnValue({
      data: undefined,
      isLoading: true,
    });

    render(<ModalAppointment userId="123" id="test-modal-id" />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('não deve renderizar nada se não houver dados', () => {
    mockGetAppointmentsById.mockReturnValue({
      data: undefined,
      isLoading: false,
    });

    render(<ModalAppointment userId="123" id="test-modal-id" />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('deve renderizar o modal com os dados do agendamento', () => {
    render(<ModalAppointment userId="123" id="test-modal-id" />);

    expect(screen.getByText('Agendamento')).toBeInTheDocument();
    expect(
      screen.getByText(
        /O seu cadastro foi realizado com sucesso! Para ter acesso a plataforma, você precisa participar da reunião online com o cartorio. Sua reunião está agendada para/
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText('formatted-2025-03-30T10:15:00Z')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Entendido' })
    ).toBeInTheDocument();
  });

  test('deve chamar modal.hide e action ao clicar em Entendido', async () => {
    const user = userEvent.setup();
    render(
      <ModalAppointment userId="123" action={mockAction} id="test-modal-id" />
    );

    const entendidoButton = screen.getByRole('button', { name: 'Entendido' });
    await user.click(entendidoButton);

    expect(mockHide).toHaveBeenCalledTimes(1);
    expect(mockAction).toHaveBeenCalledTimes(1);
  });

  test('deve chamar formatAppointmentDate com a data correta', () => {
    render(<ModalAppointment userId="123" id="test-modal-id" />);
    expect(formatAppointmentDate).toHaveBeenCalledWith('2025-03-30T10:15:00Z');
  });

  test('showModalAppointment deve chamar NiceModal.show', async () => {
    const showSpy = vi.spyOn(NiceModal, 'show');
    await showModalAppointment({ userId: '123' });
    expect(showSpy).toHaveBeenCalledWith(ModalAppointment, { userId: '123' });
  });
});
