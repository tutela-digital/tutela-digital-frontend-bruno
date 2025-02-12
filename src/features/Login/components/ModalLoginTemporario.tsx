import NiceModal, { useModal } from '@ebay/nice-modal-react';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormField } from '@/shared/components/Form';
import {
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import Input from './Input';
import { Button } from '@/components/ui/button';
import { useMutation } from '@tanstack/react-query';
import useAuth from '@/features/Cadastro/hooks/useAuth';
import useWizard from '@/features/Cadastro/hooks/useWizard';
import userApi from '@/services/userApi';
import { useToast } from '@/shared/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { Paths } from '@/infra/paths';

const formSchema = z.object({
  cpf_cnpj: z.string({ message: 'Campo obrigatorio' }),
  birth_date: z.string({ message: 'Campo obrigatorio' }),
});

const ModalLoginTemporario = NiceModal.create(() => {
  const modal = useModal();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const navigate = useNavigate();
  const { toast } = useToast();
  const setLoginTemporario = useWizard(state => state.setLoginTemporario);
  const setToken = useAuth(state => state.setToken);
  const { mutate: createTemporaryUser, isPending } = useMutation({
    mutationFn: async (data: z.infer<typeof formSchema>) => {
      const response = await userApi.post<{
        token: string;
      }>('/users/temporary-login', data);

      setToken(response.data.token);
      setLoginTemporario(data);
      return response.data;
    },
    onSuccess: () => {
      modal.hide();
      navigate(Paths.HOME);
    },
    onError: () => {
      toast({
        title: 'Erro ao tentar logar temporariamente',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    const formattedDate = data.birth_date.split('/').reverse().join('-');
    createTemporaryUser({ ...data, birth_date: formattedDate });
  };

  return (
    <Dialog open={modal.visible} onOpenChange={modal.hide}>
      <DialogContent className="sm:max-w-[600px] w-full">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>Continuar cadastro</DialogTitle>
            </DialogHeader>
            <div className="border-b mt-4 mb-2"> </div>

            <FormField
              control={form.control}
              name="cpf_cnpj"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      CPF
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="123.456.789-10"
                        mask="999.999.999-99"
                        type="text"
                        className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />

            <FormField
              control={form.control}
              name="birth_date"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      Data nascimento
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="DD/MM/AAAA"
                        mask="99/99/9999"
                        type="text"
                        className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />

            <DialogFooter>
              <div className="flex justify-end mt-6">
                <div>
                  <Button
                    type="submit"
                    className="bg-primary text-white font-bold hover:opacity-95 hover:bg-primary rounded-3xl"
                    disabled={isPending}
                  >
                    {isPending ? 'Aguarde...' : 'Confirmar'}
                  </Button>
                </div>
              </div>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
});

export const showModalLoginTemporario = () =>
  NiceModal.show(ModalLoginTemporario);
