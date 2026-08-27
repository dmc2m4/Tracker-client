import { Link, useParams } from "react-router-dom";

import { Loading } from "../components/Loading";
import { TicketDetailCard } from "../components/TicketDetailCard";
import { useTicket } from "../hooks/useTicket";

export default function TicketDetail() {
  const { id } = useParams();
  const { data: ticket, isLoading, isError, error } = useTicket(id);

  if (!id) {
    return (
      <main className="container mx-auto p-8">
        <p className="text-red-600">Invalid ticket id.</p>
      </main>
    );
  }

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return (
      <main className="container mx-auto p-8">
        <p className="text-red-600">{(error as Error).message}</p>
      </main>
    );
  }

  if (!ticket) {
    return (
      <main className="container mx-auto p-8">
        <p>Ticket not found.</p>
      </main>
    );
  }

  return (
    <main className="container mx-auto max-w-4xl p-8">
      <Link
        to="/"
        className="mb-6 inline-flex items-center text-blue-600 hover:underline"
      >
        ← Back to Dashboard
      </Link>

      <TicketDetailCard ticket={ticket} />
    </main>
  );
}
