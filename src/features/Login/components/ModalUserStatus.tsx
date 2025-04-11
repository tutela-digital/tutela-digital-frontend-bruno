import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';

interface Props {
  title: string;
  description: string;
  action?: () => void;
  secondAction?: SecondAction;
}

interface SecondAction {
  label: string;
  onClick: () => void;
}

const ModalUserStatus = NiceModal.create(
  ({ title, description, action, secondAction }: Props) => {
    const modal = useModal();

    return (
      <Dialog
        header={title}
        visible={modal.visible}
        style={{ width: '450px' }}
        modal
        onHide={() => modal.hide}
        footer={
          <div className="flex gap-2 justify-end">
            {secondAction && (
              <Button
                label={secondAction.label}
                className="secondary-button bg-transparent"
                onClick={secondAction.onClick}
              />
            )}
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
