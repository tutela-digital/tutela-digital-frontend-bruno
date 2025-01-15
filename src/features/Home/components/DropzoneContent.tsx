import React from 'react';
import { useDropzone } from 'react-dropzone';
import { FaCloudUploadAlt } from 'react-icons/fa';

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
        className: `flex flex-col items-center justify-center px-4 py-12 mb-8 border rounded-xl w-full gap-4 border-dashed cursor-pointer ${
          isDisabled
            ? 'border-gray-400 opacity-50 cursor-not-allowed'
            : 'border-gray-400'
        }`,
      })}
    >
      <input {...getInputProps()} disabled={isDisabled} />
      <FaCloudUploadAlt
        className={`w-12 h-12 ${isDisabled ? 'text-gray-400' : 'text-primary'}`}
      />
      <div className="flex flex-col items-center justify-center gap-2">
        <span>Arraste e solte os arquivos aqui</span>
        <button
          className="bg-primary text-white px-8 py-2 rounded-full"
          disabled={isDisabled}
          style={{ opacity: isDisabled ? 0.5 : 1 }}
        >
          Selecionar arquivo
        </button>
      </div>
    </div>
  );
});
