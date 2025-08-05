import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { useModalMFA } from '../hooks/useModalMFA';

import { ModalMFAView } from './ModalMFAView';

/**
 * Este componente precisa ser refatorado, sendo dividido em componentes menores,
 * a parte logica deve ser isolada em um hook,
 * e a parte visual em um componente separado.
 */

const ModalMFA = NiceModal.create(({ token }: { token: string }) => {
  const modal = useModal();
  const {
    decodedToken,
    form,
    isSendingCode,
    isPending,
    sendCode,
    handleSubmit,
  } = useModalMFA(
    token,
    () => modal.hide(),
    () => modal.hide()
  );

  return (
    <ModalMFAView
      visible={modal.visible}
      onHide={modal.hide}
      decodedToken={decodedToken}
      form={form}
      isSendingCode={isSendingCode}
      isPending={isPending}
      sendCode={(type: string) => sendCode(type as 'SMS' | 'EMAIL' | 'BOTH')}
      handleSubmit={handleSubmit}
    />
  );
});

export const showModalMFA = (props: { token: string }) => {
  NiceModal.show(ModalMFA, props);
};
export default ModalMFA;
