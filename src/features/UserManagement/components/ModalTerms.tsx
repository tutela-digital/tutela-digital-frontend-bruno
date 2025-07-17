import { useForm } from 'react-hook-form';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from 'primereact/button';
import { Checkbox } from 'primereact/checkbox';
import { z } from 'zod';

const termsSchema = z.object({
  acceptTerms: z.boolean().refine(val => val === true, {
    message: 'Você precisa aceitar os termos para continuar',
  }),
});

const ModalTerms = NiceModal.create(() => {
  const modal = useModal();
  const form = useForm<z.infer<typeof termsSchema>>({
    resolver: zodResolver(termsSchema),
    defaultValues: {
      acceptTerms: false,
    },
  });

  if (!modal.visible) return null;

  const handleSubmit = (data: z.infer<typeof termsSchema>) => {
    if (data.acceptTerms) {
      modal.resolve(true);
      modal.hide();
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="backdrop-blur-sm bg-black/30 absolute inset-0"
        onClick={modal.hide}
      ></div>
      <div className="relative  bg-white rounded w-1/2 max-w-4xl shadow-xl p-4">
        <h1 className="text-xl mb-4">Aceite dos termos do preposto</h1>
        <p className="text-slate-600 mb-6">
          Ao conceder essa autorização, o Usuário Master confere amplos, gerais
          e ilimitados poderes para o Usuário Adicional cadastrado gerir e
          administrar seu ambiente na plataforma "Tutela Digital", podendo, para
          tanto, carregar documentos na Plataforma. O Usuário Master se
          responsabiliza integralmente pela veracidade e integralidade dos
          documentos carregados pelo Usuário Adicional e, ainda,
          responsabiliza-se civil e criminalmente pelo uso que fizer dos
          documentos, declarando deter plenos direitos de acesso e uso a
          referidos documentos.
        </p>
        <div className="flex items-center gap-2 mb-4">
          <Checkbox
            inputId="termo"
            checked={form.watch('acceptTerms')}
            onChange={e => form.setValue('acceptTerms', e.checked ?? false)}
            className="w-5 h-5"
          />
          <label
            htmlFor={`termo`}
            className="text-slate-700 text-sm font-medium cursor-pointer m-0"
          >
            Eu aceito os termos do preposto
          </label>
        </div>
        {form.formState.errors.acceptTerms && (
          <small className="text-red-500 block mb-4">
            {form.formState.errors.acceptTerms.message}
          </small>
        )}
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            label="Eu aceito os termos"
            onClick={form.handleSubmit(handleSubmit)}
            className="primary-button"
          />
        </div>
      </div>
    </div>
  );
});

export const showModalTerms = () => NiceModal.show(ModalTerms);

export default ModalTerms;
