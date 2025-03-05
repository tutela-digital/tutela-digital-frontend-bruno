import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';

interface Props {
  title: string;
  description: string;
  action?: () => void;
}

const ModalUserStatus = NiceModal.create(
  ({ title, description, action }: Props) => {
    const modal = useModal();

    return (
      <Dialog
        header={title}
        visible={modal.visible}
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
        <div>{description}</div>
      </Dialog>
    );
  }
);

export const showModalUserStatus = async (props: Props): Promise<boolean> => {
  return await NiceModal.show(ModalUserStatus, props);
};

export default ModalUserStatus;
