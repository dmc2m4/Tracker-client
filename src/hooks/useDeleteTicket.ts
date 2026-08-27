import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTicket } from "../api/tickets";

export function useDeleteTicket() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteTicket,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["tickets"],
            });
        },
    });
}