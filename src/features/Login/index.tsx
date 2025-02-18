import { Button } from 'primereact/button';
import { Image } from 'primereact/image';
import { LoginForm } from './components/LoginForm';
import { useCertificateLogin } from './hooks/useCertificateLogin';
import { Divider } from 'primereact/divider';

export default function Login() {
  const { mutate: handleCertificateLogin, isPending } = useCertificateLogin();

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
          onClick={() => handleCertificateLogin()}
          disabled={isPending}
          aria-busy={isPending}
          className="primary-button w-80 h-12 hover:opacity-95 disabled:opacity-50 "
        />
        <Divider className="w-80" />
        <LoginForm />
      </div>
    </div>
  );
}
