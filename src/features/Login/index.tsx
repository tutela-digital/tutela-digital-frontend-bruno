/* eslint-disable @typescript-eslint/no-explicit-any */
import { SubmitHandler, useForm } from 'react-hook-form';
import { AiOutlineSafetyCertificate } from 'react-icons/ai';
import Button from './components/Button';
import { Button as Btn } from '@/components/ui/button';
import Input from './components/Input';
import { FaShieldAlt } from 'react-icons/fa';
import { showModalCadastro } from '../Cadastro/components/ModalCadastro';
import { useMutation } from '@tanstack/react-query';
import { showModalInstalarExtensao } from './components/InstalarExtensaoModal';
import {
  Certificate,
  showModalSelecionarCert,
} from './components/SelecionarCert';
import { showModalLoginTemporario } from './components/ModalLoginTemporario';

type Inputs = {
  termos: boolean;
  email: string;
};

export default function Login() {
  const {
    watch,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    reValidateMode: 'onChange',
    defaultValues: {
      termos: false,
      email: '',
    },
  });

  const termos = watch('termos');
  const email = watch('email');

  const onSubmit: SubmitHandler<Inputs> = data => console.log(data);

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const isInstalled = await (
        window as any
      ).BryWebExtension?.isExtensionInstalled();

      if (!isInstalled) {
        showModalInstalarExtensao();
        throw new Error('Extensão não instalada');
      }

      const certs = await (window as any).BryWebExtension?.listCertificates();

      // Alguns certificados vem com nome vazio, então filtraremos apenas os que tem nome
      return certs.filter((cert: Certificate) => cert.name.length > 0);
    },
    onSuccess: data => {
      showModalSelecionarCert({ certificates: data });
    },
  });

  return (
    <div>
      <div className="h-16 bg-primary w-full flex justify-start items-center px-10">
        <FaShieldAlt fontSize={30} color="#fff" />{' '}
        <h1 className="text-2xl font-bold ml-4 text-white">Tutela Digital</h1>
      </div>
      <div
        className="flex items-center"
        style={{ minHeight: 'calc(100dvh - 4rem)' }}
      >
        <div className="py-4 flex-initial w-6/12 justify-center flex">
          <img src="./start-page-image.png" alt="" className="w-8/12 h-auto" />
        </div>
        <div className="py-12 flex-initial w-6/12 justify-center flex flex-col items-center">
          <h1 className="text-4xl font-bold mb-5">Acesse sua conta</h1>
          <Button
            title="Usando certificado digital"
            Icon={AiOutlineSafetyCertificate}
            onClick={() => mutate()}
            disabled={isPending}
          />

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col items-center"
          >
            <h1 className="text-4xl font-bold mb-5 mt-5">Faça seu cadastro</h1>

            <Input
              placeholder="digite seu e-mail"
              {...register('email', {
                required: 'E-mail é obrigatório',
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: 'Endereço de e-mail inválido',
                },
              })}
              type="text"
              className="mb-0 lowercase"
            />

            {errors.email?.message && (
              <p className="text-red-600 font-bold mb-5">
                {errors.email?.message}
              </p>
            )}

            <div className="flex items-center mb-4 mt-2">
              <input
                id="default-checkbox"
                type="checkbox"
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                {...register('termos')}
              />
              <label
                htmlFor="default-checkbox"
                className="ms-2 text-lg font-medium text-black"
              >
                Eu aceito os <strong> Termos de uso</strong>
              </label>
            </div>

            <Button
              title="Criar conta"
              type="submit"
              className="justify-center"
              disabled={!termos || !email.length || !!errors.email?.message}
              onClick={() => showModalCadastro({ email })}
            />
            <Btn
              variant="link"
              type="button"
              onClick={() => showModalLoginTemporario()}
            >
              Já começou sua conta? Finalize aqui!
            </Btn>
          </form>
        </div>
      </div>
    </div>
  );
}
