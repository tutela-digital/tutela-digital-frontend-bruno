import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { LoadingSpinner } from '@/components/spinner';

import { showModalMFA } from './components/ModalMFA';

/**
 * Componente responsável por exibir um modal de autenticação MFA
 * para usuários adicionais, utilizando o ID da URL como parâmetro.
 */
const AdditionalUser = () => {
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      showModalMFA({ base64: id });
    }
  }, [id]);

  return (
    <div className="w-full h-full flex items-center justify-center">
      <LoadingSpinner />
    </div>
  );
};

export default AdditionalUser;
