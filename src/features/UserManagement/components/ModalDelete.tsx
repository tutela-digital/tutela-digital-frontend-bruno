import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from 'primereact/button';

const ModalDelete = NiceModal.create<{ user?: unknown }>(props => {
  const modal = useModal();
  const handleDelete = () => {
    console.log(props.user);
    modal.hide();
  };

  if (!modal.visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={modal.hide}
      ></div>
      <div className="relative w-1/2 max-w-4xl rounded bg-white p-4 shadow-xl">
        <h1 className="mb-4 text-xl">Remover preposto</h1>
        <p className="mb-6 text-slate-600">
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

export const showModalDelete = (user?: unknown) =>
  NiceModal.show(ModalDelete, { user });

export default ModalDelete;
