import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';

import { useAppointments } from '@/features/Register/hooks/useAppointments';
import { formatAppointmentDate } from '@/shared/utils/dateUtils';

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

  const dateFormated = formatAppointmentDate(data.available_dates.date_time_init);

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