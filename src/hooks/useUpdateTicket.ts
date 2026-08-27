import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTicket } from "../api/tickets";

export function useUpdateTicket() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateTicket,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["tickets"],
            });
        },
    });
}