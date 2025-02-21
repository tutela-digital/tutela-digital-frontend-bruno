import { Button } from 'primereact/button';

interface DownloadButtonProps {
  onDownload: () => void;
  isPending: boolean;
}

export function DownloadButton({ onDownload, isPending }: DownloadButtonProps) {
  return (
    <div className="flex items-center justify-center mt-2">
      <Button
        onClick={onDownload}
        label={isPending ? 'Solicitando...' : 'Solicitar download'}
        icon={isPending ? 'pi pi-spinner pi-spin' : 'pi pi-download'}
        disabled={isPending}
        className="primary-button"
      />
    </div>
  );
}
