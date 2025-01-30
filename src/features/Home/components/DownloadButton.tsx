import { FaDownload, FaSpinner } from 'react-icons/fa';
import Button from '../../Login/components/Button';

interface DownloadButtonProps {
  onDownload: () => void;
  isPending: boolean;
}

export function DownloadButton({ onDownload, isPending }: DownloadButtonProps) {
  return (
    <div className="flex items-center justify-center mt-2">
      <Button
        onClick={onDownload}
        title={isPending ? 'Solicitando...' : 'Solicitar download'}
        Icon={isPending ? FaSpinner : FaDownload}
        disabled={isPending}
        className="py-2 w-auto"
      />
    </div>
  );
}
