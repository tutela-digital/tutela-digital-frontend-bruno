import { Button } from 'primereact/button';
import { Divider } from 'primereact/divider';
import { Image } from 'primereact/image';

import { showCertificateSelectorModal } from './components/CertificateSelectorModal';
import { LoginForm } from './components/LoginForm';

export default function Login() {
  return (
    <div className="flex items-center w-11/12 max-w-7xl m-auto">
      <div className="w-full max-w-3xl">
        <Image
          src="./illustration.svg"
          alt="Ilustração da página inicial"
          className="w-8/12 h-auto"
        />
      </div>
      <div className="flex-1 flex flex-col items-center gap-4">
        <h1 className=" text-4xl font-bold">Acesse sua conta</h1>
        <Button
          label="Usando certificado digital"
          icon="pi pi-shield"
          onClick={() => showCertificateSelectorModal()}
          className="primary-button w-80 h-12 hover:opacity-95 disabled:opacity-50 "
        />
        <Divider className="w-80" />
        <LoginForm />
      </div>
    </div>
  );
}
