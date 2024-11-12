
import { useMutation, useQueryClient } from "@tanstack/react-query";
import filesApi from "../../../services/filesApi";
import { useToast } from "@/hooks/use-toast";

interface CreateTagParams {
    name: string;
    color: string;
    user_id: string;
}

export default function useCreateTag() {
    const queryClient = useQueryClient();
    const { toast } = useToast();
    const user_id = "ENJl8XO6PbmLARBkW9xAazV0K4Zwor1QeM7Yd"
    return useMutation({
        mutationFn: async (tag: CreateTagParams) => {
            const { data } = await filesApi.post('/tags', {
                name: tag.name,
                color: tag.color,
                user_id,
            });
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tagsByUser', user_id] });
            toast({
                title: "Tag criada com sucesso",
                variant: "success"
            })
        },
    });
}