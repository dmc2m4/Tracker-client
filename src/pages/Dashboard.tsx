import { useState } from "react";

import { Modal } from "../components/Modal";
import { TicketForm } from "../components/TicketForm";
import { TicketList } from "../components/TicketList";
import type { Ticket } from "../types/ticket";

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  const handleEdit = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setSelectedTicket(null);
    setIsModalOpen(true);
  };

  return (
    <main className="container mx-auto p-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Tracker Dashboard</h1>

        <button
          onClick={handleCreate}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          New Ticket
        </button>
      </div>

      <TicketList onEdit={handleEdit} />

      <Modal
        open={isModalOpen}
        title={selectedTicket ? "Edit Ticket" : "Create Ticket"}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTicket(null);
        }}
      >
        <TicketForm
          ticket={selectedTicket ?? undefined}
          onSuccess={() => {
            setIsModalOpen(false);
            setSelectedTicket(null);
          }}
        />
      </Modal>
    </main>
  );
}
