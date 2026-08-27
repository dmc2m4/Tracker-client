import { TicketCard } from "./TicketCard";
import { useTickets } from "../hooks/useTickets";
import { Loading } from "./Loading";
import { useDeleteTicket } from "../hooks/useDeleteTicket";
import type { Ticket } from "../types/ticket";

interface TicketListProps {
  onEdit: (ticket: Ticket) => void;
}

export function TicketList({ onEdit }: TicketListProps) {
  const { data: tickets, isLoading, isError, error } = useTickets();
  const deleteTicketMutation = useDeleteTicket();

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return <p className="text-red-500">{(error as Error).message}</p>;
  }

  if (!tickets?.length) {
    return <p>No tickets found.</p>;
  }
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ticket?",
    );

    if (!confirmed) return;

    deleteTicketMutation.mutate(id);
  };
  return (
    <div className="space-y-4">
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          onEdit={onEdit}
          onDelete={handleDelete}
          isDeleting={deleteTicketMutation.isPending}
        />
      ))}
    </div>
  );
}
