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
  created_at: string; // ISO date string
  extension: string;
  id: string;
  name: string;
  pre_signed_url: string;
  size: number;
  status: "WAITING_UPLOAD" | "UPLOADED" | "FAILED"; // Enum example
  tags: {
    color: string;
    id: string;
    name: string;
    userId: string;
  }[];
  updated_at: string; // ISO date string
  user_id: string;
}


export default function useGetPreSignedUrl() {
  return useMutation<PreSignedUrlResponse, Error, FileProps>({
    mutationFn: async ({ name, size, extension, user_id, tag_ids }: FileProps) => {
      const response = await filesApi.post<PreSignedUrlResponse>("/files", {
        name,
        size,
        extension,
        user_id,
        tag_ids,
      });

      return response.data;
    },
  });
}
