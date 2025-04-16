/* eslint-disable react-refresh/only-export-components */
import { Paths } from '@/infra/paths';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { useNavigate } from 'react-router-dom';

const ModalFinalized = NiceModal.create(() => {
  {
    const modal = useModal();
    const navigate = useNavigate();
    const handleClick = () => {
      modal.hide();
      navigate(Paths.LOGIN);
    };

    const getButton = () => (
      <Button
        onClick={handleClick}
        title="Entendi"
        className="primary-button hover:opacity-95 disabled:opacity-50"
      />
    );

    return (
      <Dialog
        visible={modal.visible}
        header="Cadastro concluido"
        onHide={modal.hide}
        footer={getButton()}
      >
        <div className="max-w-xl">
          <p>
            Cadastro realizado com sucesso! Agora você pode fazer login com seu
            certificado digital.
          </p>
        </div>
      </Dialog>
    );
  }
});

export default ModalFinalized;

export const showModalFinalized = () => {
  NiceModal.show(ModalFinalized);
};

export const hideModalFinalized = () => {
  NiceModal.hide(ModalFinalized);
};
