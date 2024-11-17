import { showModalDropzone } from "@/features/Home/components/ModalDropzone";
import React from "react";
import { FaCloudUploadAlt } from "react-icons/fa";

export interface DropzonePageProps {
  children: React.ReactNode;
}

function DropzonePage({ children }: DropzonePageProps) {
  return (
    <div className="flex flex-col bg-[#F4F4F4] gap-4 h-full">
      <div className="flex items-center justify-center pt-8">
        <div className="flex items-center gap-2">
          <FaCloudUploadAlt className="w-10 h-10 text-primary" />
          <button className="bg-primary text-white px-8 py-2 rounded-full"  onClick={() => showModalDropzone()}>
            Selecionar arquivo
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}

export default DropzonePage;
