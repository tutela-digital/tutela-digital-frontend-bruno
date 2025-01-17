/* eslint-disable react-refresh/only-export-components */
import Dropzone from '@/features/Home/components/Dropzone';
import Portal from '@/shared/components/Portal';
import NiceModal, { useModal } from '@ebay/nice-modal-react';

const Modal = () => {
  const modal = useModal();

  if (!modal.visible) return null;

  return (
    <Portal>
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <div
          className="backdrop-blur-sm bg-black/30 absolute inset-0"
          onClick={modal.hide}
        ></div>
        <div className="relative min-h-72 bg-white rounded-lg w-1/2 shadow-xl">
          <Dropzone />
        </div>
      </div>
    </Portal>
  );
};

const ModalDropzone = NiceModal.register('modal-dropzone', Modal);

export const showModalDropzone = () => NiceModal.show('modal-dropzone');

export const hideModalDropzone = () => NiceModal.hide('modal-dropzone');

export default ModalDropzone;
