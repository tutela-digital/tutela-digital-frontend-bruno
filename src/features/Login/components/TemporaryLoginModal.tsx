import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { useTemporaryLoginModal } from '../hooks/useTemporaryLoginModal';

import { TemporaryLoginModalView } from './TemporaryLoginModalView';

const TemporaryLoginModal = NiceModal.create(() => {
  const modal = useModal();
  const { form, isPending, handleSubmit } = useTemporaryLoginModal(
    () => modal.hide(),
    () => modal.hide()
  );

  return (
    <TemporaryLoginModalView
      visible={modal.visible}
      onHide={modal.hide}
      form={form}
      isPending={isPending}
      handleSubmit={handleSubmit}
    />
  );
});

export const showTemporaryLoginModal = () =>
  NiceModal.show(TemporaryLoginModal);
export default TemporaryLoginModal;
