import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from 'primereact/button';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ModalDelete = NiceModal.create<{ user?: any }>(props => {
  const modal = useModal();
  const handleDelete = () => {
    console.log(props.user);
    modal.hide();
  };

  if (!modal.visible) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="backdrop-blur-sm bg-black/30 absolute inset-0"
        onClick={modal.hide}
      ></div>
      <div className="relative  bg-white rounded w-1/2 max-w-4xl shadow-xl p-4">
        <h1 className="text-xl mb-4">Remover preposto</h1>
        <p className="text-slate-600 mb-6">
          Tem certeza que deseja excluir este preposto?
        </p>
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            label="Cancelar"
            onClick={modal.hide}
            className="secondary-button"
            outlined
          />
          <Button
            type="button"
            label="Excluir"
            onClick={handleDelete}
            className="p-button-danger"
          />
        </div>
      </div>
    </div>
  );
});

export const showModalDelete = (user?: any) =>
  NiceModal.show(ModalDelete, { user });

export default ModalDelete;
