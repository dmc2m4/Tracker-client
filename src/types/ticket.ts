export type TicketStatus = "todo" | "in_progress" | "done";

export interface Ticket {
    id: string;
    title: string;
    description: string | null;
    status: TicketStatus;
    created_at: string;
    updated_at: string;
}

export interface TicketResponse {
    id: string;
    attributes: {
        title: string;
        description: string | null;
        status: TicketStatus;
        created_at: string;
        updated_at: string;
    }
}

export interface CreateTicketRequest {
    title: string;
    description?: string;
    status: "todo" | "in_progress" | "done";
}

export interface UpdateTicketRequest extends CreateTicketRequest {
    id: string;
}