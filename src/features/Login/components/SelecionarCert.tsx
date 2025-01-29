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
import userApi from '@/services/userApi';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { RadioGroup, RadioGroupItem } from '@radix-ui/react-radio-group';
import { useMutation } from '@tanstack/react-query';
import { useState, useMemo } from 'react';
import { format, isBefore, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { showModalMFA } from './ModalMFA';

export interface SelecionarCertProps {
  certificates: Certificate[];
}

export interface Certificate {
  authorityKeyIdentifier: string;
  birthDate: string;
  certId: string;
  certificateData: string;
  certificateType: string;
  cnpj: string;
  cpf: string;
  email: string;
  expirationDate: string;
  icpBrasil: boolean;
  issueDate: string;
  issuer: string;
  keyLength: number;
  name: string;
  rg: string;
  serialNumber: string;
  subject: Subject[];
  subjectKeyIdentifier: string;
  trusted: boolean;
  validity: string;
}

export interface Subject {
  type: string;
}

const SelecionarCert = NiceModal.create(
  ({ certificates }: SelecionarCertProps) => {
    const modal = useModal();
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

    // Mutation para validar certificado selecionado
    const { mutate, isPending } = useMutation({
      mutationFn: async (certificate: Certificate) => {
        const { certificateData } = certificate;
        const res = await userApi.get<{
          token: string;
        }>('/users/certificate-login', {
          headers: {
            'X-Client-Cert': encodeURIComponent(certificateData),
          },
        });

        return res.data;
      },
      onSuccess: async data => {
        modal.hide();
        showModalMFA(data);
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
                certificates.find(cert => cert.name === value) || null
              )
            }
          >
            {sortedCertificates.map(cert => {
              const isValid = isCertificateValid(cert);

              // Aplica classes condicionais baseadas na validade e seleção
              return (
                <div
                  className={`flex items-center space-x-2 p-2 rounded-md transition-colors ${
                    selectedCertificate?.name === cert.name
                      ? 'bg-primary/10 border border-primary'
                      : isValid
                        ? 'hover:bg-gray-100'
                        : 'bg-gray-100 opacity-50 cursor-not-allowed'
                  }`}
                  key={cert.name}
                >
                  <RadioGroupItem
                    value={cert.name}
                    id={cert.name}
                    disabled={!isValid}
                    className="text-primary border-primary cursor-pointer"
                  />
                  <Label
                    htmlFor={cert.name}
                    className={`flex-1 ${
                      selectedCertificate?.name === cert.name
                        ? 'font-medium text-primary'
                        : ''
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-semibold">
                        {cert.name || '[CERTIFICADO SEM NOME]'}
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
              onClick={() => selectedCertificate && mutate(selectedCertificate)}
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

export const showModalSelecionarCert = (props: SelecionarCertProps) => {
  NiceModal.show(SelecionarCert, props);
};
