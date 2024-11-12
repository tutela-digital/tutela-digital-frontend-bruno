import { useMutation } from "@tanstack/react-query";
import axios from "axios";

interface UploadToPreSignedUrlProps {
  file: File;
  preSignedUrl: string;
  fileId: string;
  userId: string;
}

export default function useUploadToPreSignedUrl() {
  return useMutation<void, Error, UploadToPreSignedUrlProps>({
    mutationFn: async ({ file, preSignedUrl, fileId, userId }: UploadToPreSignedUrlProps) => {
      const response = await axios.put(preSignedUrl, file, {
        headers: {
          "Content-Type": file.type,
          "x-amz-meta-fileid": fileId,
          "x-amz-meta-userid": userId,
          "x-amz-meta-fileprocess": "ENCRYPT_FILE",
        },
      });
      return response.data;
    },

  });
}
