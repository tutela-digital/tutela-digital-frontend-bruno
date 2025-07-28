import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';

import { showModalRepresentative } from './components/ModalRepresentative';
import useUsers from './hooks/useUsers';
// import { showModalDelete } from './components/ModalDelete';

export const UserManagement = () => {
  const { users, loadingUsers } = useUsers();

  // const handleEdit = (user: User) => {
  //   showModalRepresentative(user);
  // };

  // const handleDelete = (user: User) => {
  //   showModalDelete(user);
  // };

  // const actions = () => {
  //   return(
  //     <Column
  //     header="Ações"
  //     body={rowData => (
  //       <div className="flex justify-end gap-2">
  //         <Button
  //           icon="pi pi-pencil"
  //           onClick={() => handleEdit(rowData)}
  //           className="bg-transparent border-none text-slate-600"
  //         />
  //         <Button
  //           icon="pi pi-trash"
  //           onClick={() => handleDelete(rowData)}
  //           className="bg-transparent border-none text-slate-600"
  //         />
  //       </div>
  //     )}
  //   ></Column>
  //   )
  // }

  return (
    <div className="flex items-center justify-center h-full">
      <div className="max-w-4xl w-full p-4 shadow-lg flex flex-col gap-4">
        <h1 className="text-2xl font-semibold">Prepostos Cadastrados</h1>
        <Button
          label="Cadastrar novo usuário"
          onClick={() => showModalRepresentative()}
          className="primary-button"
        />
        <DataTable
          value={users}
          className="text-sm"
          loading={loadingUsers}
          emptyMessage="Nenhum usuário encontrado"
        >
          <Column sortable field="name" header="Nome"></Column>
          <Column field="cpf_cnpj" header="CPF/CNPJ"></Column>
          <Column field="email" header="E-mail"></Column>
          <Column field="phone" header="Telefone"></Column>
        </DataTable>
      </div>
    </div>
  );
};
