import { Button } from 'primereact/button';

interface WhatsAppContactProps {
  onContact: () => void;
}

export const WhatsAppContact = ({ onContact }: WhatsAppContactProps) => {
  return (
    <div className="mb-8 px-4 text-center">
      <p className="mb-4 text-sm text-gray-600 sm:text-base">
        Precisa de outro tamanho de plano? Fale com nossa equipe!
      </p>
      <Button
        label="Solicitar outro plano pelo WhatsApp"
        icon="pi pi-whatsapp"
        className="!hover:border-green-700 !hover:bg-green-700 !focus:shadow-green-500/50 w-full !border-green-600 !bg-green-600 sm:w-auto"
        onClick={onContact}
      />
    </div>
  );
};
