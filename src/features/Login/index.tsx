import { AiOutlineSafetyCertificate } from 'react-icons/ai';
import Button from './components/Button';
import { LoginHeader } from './components/LoginHeader';
import { LoginForm } from './components/LoginForm';
import { useCertificateLogin } from './hooks/useCertificateLogin';

export default function Login() {
  const { mutate: handleCertificateLogin, isPending } = useCertificateLogin();

  return (
    <div className="min-h-screen flex flex-col">
      <LoginHeader />

      <main className="flex flex-1 items-center">
        <div className="flex-1 flex justify-center">
          <img
            src="./start-page-image.png"
            alt="Ilustração da página inicial"
            className="w-8/12 h-auto"
          />
        </div>

        <div className="flex-1 flex flex-col items-center">
          <h1 className="text-4xl font-bold mb-5">Acesse sua conta</h1>

          <Button
            title="Usando certificado digital"
            Icon={AiOutlineSafetyCertificate}
            onClick={() => handleCertificateLogin()}
            disabled={isPending}
            aria-busy={isPending}
          />

          <LoginForm />
        </div>
      </main>
    </div>
  );
}
