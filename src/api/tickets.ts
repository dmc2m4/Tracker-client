import { api } from "./client";
import type { Ticket, CreateTicketRequest, TicketResponse, UpdateTicketRequest } from "../types/ticket";
import axios from "axios";

type ApiError = {
    error: {
        code: string;
        message: string[];
    };
};

export async function getTickets(): Promise<Ticket[]> {
    const response = await api.get("/tickets");

    return response.data.data.map((ticket: TicketResponse) => ({
        id: ticket.id,
        ...ticket.attributes
    }));
}

export async function createTicket(
    ticket: CreateTicketRequest
): Promise<Ticket> {
    try {
        const response = await api.post("/tickets", { ticket });

        return {
            id: response.data.data.id,
            ...response.data.data.attributes,
        };
    } catch (error) {
        if (axios.isAxiosError<ApiError>(error)) {
            throw new Error(
                error.response?.data.error.message.join(", ") ??
                "Failed to create ticket",
                {
                    cause: error,
                }
            );
        }

        throw error;
    }
}

export async function deleteTicket(id: string): Promise<void> {
    await api.delete(`/tickets/${id}`);
}

export async function updateTicket(
    ticket: UpdateTicketRequest
): Promise<Ticket> {
    try {
        const response = await api.patch(`/tickets/${ticket.id}`, {
            ticket: {
                title: ticket.title,
                description: ticket.description,
                status: ticket.status,
            },
        });

        return {
            id: response.data.data.id,
            ...response.data.data.attributes,
        };
    } catch (error) {
        if (axios.isAxiosError<ApiError>(error)) {
            throw new Error(
                error.response?.data.error.message.join(", ") ??
                "Failed to create ticket",
                {
                    cause: error,
                }
            );
        }

        throw error;
    }
}

export async function getTicket(id: string): Promise<Ticket> {
    try {
        const response = await api.get(`/tickets/${id}`);

        return {
            id: response.data.data.id,
            ...response.data.data.attributes,
        };
    } catch (error) {
        if (axios.isAxiosError<ApiError>(error)) {
            throw new Error(
                error.response?.data.error.message.join(", ") ??
                "Failed to fetch ticket",
                {
                    cause: error,
                }
            );
        }

        throw error;
    }
}