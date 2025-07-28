import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';

import { useAppointments } from '@/features/Register/hooks/useAppointments';

interface Props {
  userId: string;
  action?: () => void;
}

const ModalAppointment = NiceModal.create(({ userId, action }: Props) => {
  const modal = useModal();
  const { getAppointmentsById } = useAppointments();
  const { data, isLoading } = getAppointmentsById({ userId });

  if (isLoading || !data) {
    return null;
  }

  // 2025-03-30T10:15:00Z to 30/03/2025 10:15:00 (sempre em UTC)
  const dateFormated = new Date(data.available_dates.date_time_init)
    .toLocaleString('pt-BR', { timeZone: 'UTC', hour12: false })
    .replace(/:\d{2}(?!.*:)/g, '');

  return (
    <Dialog
      header={'Agendamento'}
      visible={modal.visible && !isLoading}
      style={{ width: '450px' }}
      modal
      onHide={() => modal.hide}
      footer={
        <div className="flex justify-end">
          <Button
            label="Entendido"
            className="primary-button"
            onClick={() => {
              modal.hide();
              action?.();
            }}
            autoFocus
          />
        </div>
      }
    >
      <div>
        O seu cadastro foi realizado com sucesso! Para ter acesso a plataforma,
        você precisa participar da reunião online com o cartorio. Sua reunião
        está agendada para <b>{dateFormated}</b>.
      </div>
    </Dialog>
  );
});

export const showModalAppointment = async (props: Props): Promise<boolean> => {
  return await NiceModal.show(ModalAppointment, props);
};

export default ModalAppointment;
