import React from 'react';

import { Button } from 'primereact/button';

import { showModalDropzone } from '@/features/Home/components/ModalDropzone';

export interface DropzonePageProps {
  children: React.ReactNode;
}

function DropzonePage({ children }: DropzonePageProps) {
  return (
    <div className="flex flex-col bg-[#F4F4F4] gap-4 h-full">
      <div className="flex items-center justify-center pt-8">
        <div className="flex items-center gap-2">
          <Button
            icon="pi pi-upload"
            label="Selecionar arquivo"
            className="primary-button"
            onClick={() => showModalDropzone()}
          />
        </div>
      </div>
      {children}
    </div>
  );
}

export default DropzonePage;
