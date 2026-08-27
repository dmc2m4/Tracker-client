import type { Ticket } from "../types/ticket";

interface TicketDetailCardProps {
  ticket: Ticket;
}

const renderingStatus: Record<Ticket["status"], string> = {
  todo: "To Do",
  in_progress: "In Progress",
  done: "Done",
};

export function TicketDetailCard({ ticket }: TicketDetailCardProps) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">{ticket.title}</h1>

        <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium">
          {renderingStatus[ticket.status]}
        </span>
      </div>

      <section className="mb-8">
        <h2 className="mb-2 text-lg font-semibold">Description</h2>

        <p className="whitespace-pre-wrap text-gray-700">
          {ticket.description || "No description provided."}
        </p>
      </section>

      <div className="grid grid-cols-1 gap-6 border-t pt-6 text-sm md:grid-cols-2">
        <div>
          <p className="font-medium text-gray-500">Created At</p>

          <p>{new Date(ticket.created_at).toLocaleString()}</p>
        </div>

        <div>
          <p className="font-medium text-gray-500">Updated At</p>

          <p>{new Date(ticket.updated_at).toLocaleString()}</p>
        </div>
      </div>
    </article>
  );
}
