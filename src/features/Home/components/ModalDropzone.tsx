/* eslint-disable react-refresh/only-export-components */
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from 'primereact/button';

import Dropzone from '@/features/Home/components/Dropzone';
import Portal from '@/shared/components/Portal';

const ModalDropzone = NiceModal.create(() => {
  const modal = useModal();

  if (!modal.visible) return null;

  return (
    <Portal>
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <div className="backdrop-blur-sm bg-black/30 absolute inset-0"></div>
        <div className="relative min-h-72 bg-white rounded w-1/2 shadow-xl">
          <Dropzone />
        </div>
        <Button
          label=""
          icon="pi pi-times"
          className="absolute top-2 right-2"
          onClick={modal.hide}
          severity="danger"
        />
      </div>
    </Portal>
  );
});

export const showModalDropzone = () => NiceModal.show(ModalDropzone);

export const hideModalDropzone = () => NiceModal.hide(ModalDropzone);

export default ModalDropzone;
