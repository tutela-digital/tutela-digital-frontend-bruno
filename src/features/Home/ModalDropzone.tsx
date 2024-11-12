/* eslint-disable react-refresh/only-export-components */
import Dropzone from "@/app/components/Dropzone";
import Portal from "@/shared/components/Portal";
import NiceModal, { useModal } from "@ebay/nice-modal-react";


const ModalDropzone = NiceModal.create(() => {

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
});

export const showModalDropzone = () =>
  NiceModal.show(ModalDropzone);

export const hideModalDropzone = () =>
  NiceModal.hide(ModalDropzone);

export default ModalDropzone;
