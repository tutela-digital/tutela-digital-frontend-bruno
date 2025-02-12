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
import { useToast } from '@/shared/hooks/use-toast';
import userApi from '@/services/userApi';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { RadioGroup, RadioGroupItem } from '@radix-ui/react-radio-group';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { Certificate } from '../types';
import { useSelecionarCertificado } from '../hooks/useSelecionarCertificado';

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
    const { formatExpirationDate, isCertificateValid, sortCertificates } =
      useSelecionarCertificado();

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

    const sortedCertificates = sortCertificates(certificates);

    function handleSelect() {
      mutate(selectedCertificate!);
    }

    return (
      <Dialog open={modal.visible} onOpenChange={modal.hide}>
        <DialogContent className="sm:max-w-[600px] w-full">
          <DialogHeader>
            <DialogTitle>Selecione um Certificado</DialogTitle>
            <DialogDescription>
              Escolha um certificado válido da lista abaixo e clique em
              confirmar.
            </DialogDescription>
          </DialogHeader>
          <RadioGroup
            onValueChange={value =>
              setSelectedCertificate(
                certificates.find(cert => cert.label === value) || null
              )
            }
          >
            {sortedCertificates.map(cert => {
              const isValid = isCertificateValid(cert);

              return (
                <div
                  className={`flex items-center space-x-2 p-2 rounded-md transition-colors ${
                    selectedCertificate?.label === cert.label
                      ? 'bg-primary/10 border border-primary'
                      : isValid
                        ? 'hover:bg-gray-100'
                        : 'bg-gray-100 opacity-50 cursor-not-allowed'
                  }`}
                  key={cert.label}
                >
                  <RadioGroupItem
                    value={cert.label}
                    id={cert.label}
                    disabled={!isValid}
                    className="text-primary border-primary cursor-pointer"
                  />
                  <Label
                    htmlFor={cert.label}
                    className={`flex-1 ${
                      selectedCertificate?.label === cert.label
                        ? 'font-medium text-primary'
                        : ''
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-semibold">
                        {cert.label || '[CERTIFICADO SEM NOME]'}
                      </span>
                      <span className="text-sm text-gray-500">
                        Expira em: {formatExpirationDate(cert.expirationDate)}
                        {!isValid && ' - Certificado Inválido'}
                      </span>
                    </div>
                  </Label>
                </div>
              );
            })}
          </RadioGroup>
          <DialogFooter>
            <Button
              onClick={handleSelect}
              disabled={!selectedCertificate || isPending}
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

export default SelecionarCert;
