import type { Ticket } from "../types/ticket";
import { Link } from "react-router-dom";

interface TicketCardProps {
  ticket: Ticket;
  onDelete: (ticketId: string) => void;
  onEdit: (ticket: Ticket) => void;
  isDeleting?: boolean;
}

export function TicketCard({
  ticket,
  onDelete,
  onEdit,
  isDeleting,
}: TicketCardProps) {
  const renderingStatus = {
    todo: "To Do",
    in_progress: "In Progress",
    done: "Done",
  };
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-lg font-semibold">{ticket.title}</h2>

        <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium">
          {renderingStatus[ticket.status]}
        </span>
      </div>

      <p className="text-sm text-gray-600">
        {ticket.description || "No description provided."}
      </p>
      <div className="mt-4 flex justify-end gap-2">
        <button
          onClick={() => onEdit(ticket)}
          className="cursor-pointer rounded bg-gray-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-gray-700"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(ticket.id)}
          disabled={isDeleting}
          className="cursor-pointer rounded bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Delete
        </button>
        <Link
          to={`/tickets/${ticket.id}`}
          className="rounded bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          View
        </Link>
      </div>
    </article>
  );
}
