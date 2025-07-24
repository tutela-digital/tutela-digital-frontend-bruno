import React from 'react';
import { useDropzone } from 'react-dropzone';

import { Button } from 'primereact/button';

export const DropzoneContent = React.memo<{
  selectedTags: string[];
  onDrop: (files: File[]) => void;
}>(props => {
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: props.onDrop,
    disabled: props.selectedTags.length === 0,
  });

  const isDisabled = props.selectedTags.length === 0;

  return (
    <div
      {...getRootProps({
        className: `flex flex-col items-center justify-center px-4 py-12 mb-8 border rounded w-full gap-4 border-dashed cursor-pointer ${isDisabled ? 'border-gray-400 opacity-50 cursor-not-allowed' : 'border-gray-400 hover:border-primary'}`,
      })}
    >
      <input {...getInputProps()} disabled={isDisabled} />
      <i
        className={`pi pi-cloud-upload text-4xl ${isDisabled ? 'text-gray-400' : 'text-primary'}`}
      />
      <div className="flex flex-col items-center justify-center gap-4">
        <span>Arraste e solte os arquivos aqui</span>
        <span className="text-sm text-slate-500">
          Tamanho máximo total: 80MB
        </span>
        <Button
          label="Selecionar arquivo"
          disabled={isDisabled}
          className="primary-button"
          style={{ opacity: isDisabled ? 0.5 : 1 }}
        />
      </div>
    </div>
  );
});
