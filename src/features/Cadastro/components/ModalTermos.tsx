import NiceModal, { useModal } from '@ebay/nice-modal-react';

import Portal from '../../../shared/components/Portal';
import { Termos } from './Termos';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const ModalTermos = NiceModal.create(() => {
  const modal = useModal();

  const handleAccept = () => {
    modal.hide();
  };

  if (!modal.visible) return null;

  return (
    <Portal>
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <div
          className="backdrop-blur-sm bg-black/30 absolute inset-0"
          onClick={modal.hide}
        ></div>
        <div className="bg-white p-6 rounded-lg shadow-lg z-10 w-full max-w-6xl">
          <Termos onAccept={handleAccept} />
        </div>
      </div>
    </Portal>
  );
});

// eslint-disable-next-line react-refresh/only-export-components
export const showModalTermos = () => NiceModal.show(ModalTermos);

export default ModalTermos;
