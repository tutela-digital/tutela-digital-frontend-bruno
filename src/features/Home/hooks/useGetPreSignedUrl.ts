import { useMutation } from "@tanstack/react-query";
import filesApi from "../../../services/filesApi";

interface FileProps {
  name: string;
  size: number;
  extension: string;
  user_id: string;
  tag_ids: string[];
}

interface PreSignedUrlResponse {
  preSignedUrl: string;
}

export default function useGetPreSignedUrl() {
  const getPreSignedUrlMutation = useMutation<string, Error, FileProps>(async ({ name, size, extension, user_id, tag_ids }) => {
    const response = await filesApi.post<PreSignedUrlResponse>("/files", { 
      name, 
      size, 
      extension, 
      user_id, 
      tag_ids 
    });

    if (!response.data || !response.data.preSignedUrl) {
      throw new Error("Erro ao obter URL pré-assinada");
    }

    return response.data.preSignedUrl; 
  });

  return getPreSignedUrlMutation; 
}
