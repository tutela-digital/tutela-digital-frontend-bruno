import { Button } from 'primereact/button';
import { showModalRepresentative } from './components/ModalRepresentative';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { showModalDelete } from './components/ModalDelete';

const mockUsers = [
  {
    name: 'John Doe',
    cpf_cnpj: '12345678901',
    email: 'john.doe@example.com',
    phone: '+5511999999999',
    register_date: '18-01-2024',
  },
  {
    name: 'Jane Smith',
    cpf_cnpj: '98765432109',
    email: 'jane.smith@example.com',
    phone: '+5511888888888',
    register_date: '17-02-2023',
  },
  {
    name: 'Bob Johnson',
    cpf_cnpj: '56789012345',
    email: 'bob.johnson@example.com',
    phone: '+5511777777777',
    register_date: '16-03-2022',
  },
  {
    name: 'Ana Doe',
    cpf_cnpj: '12345678901',
    email: 'ana.doe@exemple.com',
    phone: '+5511999999999',
    register_date: '16-03-2022',
  },
  {
    name: 'Pedro Silva',
    cpf_cnpj: '98765432109',
    email: 'pedro.silva@exemple.com',
    phone: '+5511888888888',
    register_date: '17-02-2023',
  },
];

interface User {
  name: string;
  cpf_cnpj: string;
  email: string;
  phone: string;
  register_date: string;
}

export const UserManagement = () => {
  const handleEdit = (user: User) => {
    console.log('Editar usuário:', user);
    showModalRepresentative(user);
  };

  const handleDelete = (user: User) => {
    showModalDelete(user);
    console.log('Excluir usuário:', user);
  };

  return (
    <div className="flex items-center justify-center h-full">
      <div className="max-w-4xl w-full p-4 shadow-lg flex flex-col gap-4">
        <h1 className="text-2xl font-semibold">Prepostos Cadastrados</h1>
        <Button
          label="Cadastrar novo usuário"
          onClick={() => showModalRepresentative()}
          className="primary-button"
        />
        <DataTable value={mockUsers} className="text-sm">
          <Column sortable field="name" header="Nome"></Column>
          <Column field="cpf_cnpj" header="CPF/CNPJ"></Column>
          <Column field="email" header="E-mail"></Column>
          <Column field="phone" header="Telefone"></Column>
          <Column field="register_date" header="Data de Registro"></Column>
          <Column
            header="Ações"
            body={rowData => (
              <div className="flex justify-end gap-2">
                <Button
                  icon="pi pi-pencil"
                  onClick={() => handleEdit(rowData)}
                  className="bg-transparent border-none text-slate-600"
                />
                <Button
                  icon="pi pi-trash"
                  onClick={() => handleDelete(rowData)}
                  className="bg-transparent border-none text-slate-600"
                />
              </div>
            )}
          ></Column>
        </DataTable>
      </div>
    </div>
  );
};
