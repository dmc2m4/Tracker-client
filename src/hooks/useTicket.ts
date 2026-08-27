import { useQuery } from "@tanstack/react-query";
import { getTicket } from "../api/tickets";

export function useTicket(id?: string) {
    return useQuery({
        queryKey: ["tickets", id],
        queryFn: () => getTicket(id!),
        enabled: !!id,
    });
}