/* eslint-disable react-refresh/only-export-components */
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import userApi from '@/services/userApi';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { RadioGroup, RadioGroupItem } from '@radix-ui/react-radio-group';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

export interface Certificate {
  label: string;
  certificateData: string;
}

export interface SelecionarCertProps {
  id: string;
  certificates: Certificate[];
  onSuccess?: () => void;
  token?: string;
}

const SelecionarCert = NiceModal.create(
  ({ id, certificates, onSuccess, token }: SelecionarCertProps) => {
    const modal = useModal();
    const { toast } = useToast();
    const [selectedCertificate, setSelectedCertificate] =
      useState<Certificate | null>(null);

    const { mutate, isPending } = useMutation({
      mutationFn: async (certificate: Certificate) => {
        const { certificateData } = certificate;
        const res = await userApi.post<{
          token: string;
        }>(`/users/${id}/certificates`, null, {
          headers: {
            'X-Client-Cert': encodeURIComponent(certificateData),
            Authorization: `Bearer ${token}`,
            'Content-Type': '*/*',
          },
        });

        return res.data;
      },
      onSuccess: async () => {
        modal.hide();
        onSuccess?.();
      },
      onError: () => {
        toast({
          title: 'Erro ao carregar certificado',
          description: 'Tente novamente mais tarde',
          variant: 'destructive',
        });
      },
    });

    function handleSelect() {
      mutate(selectedCertificate!);
    }

    return (
      <Dialog open={modal.visible} onOpenChange={modal.hide}>
        <DialogContent className="sm:max-w-[600px] w-full">
          <DialogHeader>
            <DialogTitle>Selecione um Certificado</DialogTitle>
            <DialogDescription>
              Escolha um certificado da lista abaixo e clique em confirmar para
              selecioná-lo.
            </DialogDescription>
          </DialogHeader>
          <RadioGroup
            onValueChange={value =>
              setSelectedCertificate(
                certificates.find(cert => cert.label === value) || null
              )
            }
          >
            {certificates.map(cert => (
              <div
                className={` flex items-center space-x-2 p-2 rounded-md transition-colors ${
                  selectedCertificate?.label === cert.label
                    ? 'bg-primary/10 border border-primary'
                    : 'hover:bg-gray-100'
                }`}
                key={cert.label}
              >
                <RadioGroupItem
                  value={cert.label}
                  id={cert.label}
                  className="text-primary border-primary cursor-pointer"
                />
                <Label
                  htmlFor={cert.label}
                  className={`flex-1 truncate ${
                    selectedCertificate?.label === cert.label
                      ? 'font-medium text-primary'
                      : ''
                  }`}
                  title={cert.label}
                >
                  {cert.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
          <DialogFooter>
            <Button
              onClick={handleSelect}
              disabled={!(selectedCertificate || isPending)}
            >
              {isPending ? 'Validando certificado...' : 'Confirmar certificado'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }
);

export const showModalSelecionarCertParaCadastro = (
  props: SelecionarCertProps
) => {
  NiceModal.show(SelecionarCert, props);
};
