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
import { useState, useMemo } from 'react';
import { format, isBefore, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export interface Certificate {
  label: string;
  certificateData: string;
  expirationDate: string;
  validity: string;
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

    // Ordena certificados e memoriza o resultado para evitar recálculos desnecessários
    const sortedCertificates = useMemo(() => {
      const today = new Date();

      // Função auxiliar para verificar validade do certificado
      const isValidCertificate = (cert: Certificate) => {
        // Converte data do formato DD/MM/YYYY para ISO
        const expirationDate = parseISO(
          cert.expirationDate.replace(/(\d{2})\/(\d{2})\/(\d{4})/, '$3-$2-$1')
        );
        return !isBefore(expirationDate, today) && cert.validity === 'VALID';
      };

      // Ordena colocando certificados válidos primeiro
      return [...certificates].sort((a, b) => {
        const isValidA = isValidCertificate(a);
        const isValidB = isValidCertificate(b);

        if (isValidA && !isValidB) return -1;
        if (!isValidA && isValidB) return 1;
        return 0;
      });
    }, [certificates]);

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

    // Formata data de DD/MM/YYYY HH:mm:ss para formato legível em pt-BR
    const formatExpirationDate = (dateString: string) => {
      const [date] = dateString.split(' ');
      const [day, month, year] = date.split('/');
      const parsedDate = new Date(Number(year), Number(month) - 1, Number(day));
      return format(parsedDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
    };

    // Verifica se um certificado específico é válido
    const isCertificateValid = (cert: Certificate) => {
      const today = new Date();
      const expirationDate = parseISO(
        cert.expirationDate.replace(/(\d{2})\/(\d{2})\/(\d{4})/, '$3-$2-$1')
      );
      return !isBefore(expirationDate, today) && cert.validity === 'VALID';
    };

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
