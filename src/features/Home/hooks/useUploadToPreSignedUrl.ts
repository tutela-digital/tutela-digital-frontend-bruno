import { useMutation } from "@tanstack/react-query";
import axios from "axios";

// Interface para os dados do arquivo e URL
interface UploadToPreSignedUrlProps {
  file: File;
  preSignedUrl: string;
}

export default function useUploadToPreSignedUrl() {
  const uploadToPreSignedUrlMutation = useMutation<void, Error, UploadToPreSignedUrlProps>(
    async ({ file, preSignedUrl }: UploadToPreSignedUrlProps) => {
      // Fazendo o upload do arquivo para a URL pré-assinada
      const response = await axios.put(preSignedUrl, file, {
        headers: {
          "Content-Type": file.type, 
        },
      });

      // Verificando se a resposta foi bem-sucedida
      if (response.status !== 200) {
        throw new Error("Erro ao enviar arquivo para a URL pré-assinada");
      }
    }
  );

  return uploadToPreSignedUrlMutation;
}
