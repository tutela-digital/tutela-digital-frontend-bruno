import { useParams } from 'react-router-dom';
import { showModalMFA } from './components/ModalMFA';

const AdditionalUser = () => {
  const { id } = useParams();
  return (
    <div>
      <>{showModalMFA({ base64: id! })}</>
    </div>
  );
};

export default AdditionalUser;
