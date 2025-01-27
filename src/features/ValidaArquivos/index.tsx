import { FaShieldAlt } from 'react-icons/fa';
import { FileValidationDropzone } from './components/FileValidationDropzone';

const ValidaArquivos = () => {
  return (
    <div className="h-screen">
      {/* Header */}
      <div className="h-16 bg-primary w-full flex justify-start items-center px-10">
        <FaShieldAlt fontSize={30} color="#fff" />{' '}
        <h1 className="text-2xl font-bold ml-4 text-white">Tutela Digital</h1>
      </div>
      <div className="container mx-auto py-8">
        <FileValidationDropzone />
      </div>
    </div>
  );
};

export default ValidaArquivos;
