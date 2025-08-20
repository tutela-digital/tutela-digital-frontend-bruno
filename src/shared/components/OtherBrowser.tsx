import { Message } from 'primereact/message';

export function OtherBrowser() {
  return (
    <Message
      severity="warn"
      text="Desculpe, mas seu navegador não é suportado. Por favor, use o Chrome ou o Firefox para instalar a extensão."
      className="w-full"
    />
  );
}