import { useState } from "react";
import { useCreateTicket } from "../hooks/useCreateTicket";
import type { Ticket } from "../types/ticket";
import { useUpdateTicket } from "../hooks/useUpdateTicket";

interface TicketFormProps {
  ticket?: Ticket;
  onSuccess?: () => void;
}

export function TicketForm({ ticket, onSuccess }: TicketFormProps) {
  const createMutation = useCreateTicket();
  const updateMutation = useUpdateTicket();
  const isEditing = !!ticket;
  const isPending = createMutation.isPending || updateMutation.isPending;

  const [title, setTitle] = useState(ticket?.title ?? "");
  const [description, setDescription] = useState(ticket?.description ?? "");
  const [status, setStatus] = useState<string>(ticket?.status ?? "todo");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (isEditing) {
      updateMutation.mutate(
        {
          id: ticket.id,
          title,
          description,
          status: status as "todo" | "in_progress" | "done",
        },
        {
          onSuccess: () => {
            onSuccess?.();
          },
        },
      );
    } else {
      createMutation.mutate(
        {
          title,
          description,
          status: status as "todo" | "in_progress" | "done",
        },
        {
          onSuccess: () => {
            setTitle("");
            setDescription("");
            setStatus("todo");
            onSuccess?.();
          },
        },
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8 rounded-lg border p-4 space-y-4"
    >
      {createMutation.isError && (
        <p className="rounded border border-red-300 bg-red-100 p-2 text-red-700">
          {createMutation.error.message}
        </p>
      )}

      {updateMutation.isError && (
        <p className="rounded border border-red-300 bg-red-100 p-2 text-red-700">
          {updateMutation.error.message}
        </p>
      )}

      <input
        className="w-full rounded border p-2"
        placeholder="Title"
        value={title}
        onChange={(e) => {
          if (isEditing) {
            updateMutation.reset();
          } else {
            createMutation.reset();
          }
          setTitle(e.target.value);
        }}
      />

      <textarea
        className="w-full rounded border p-2"
        placeholder="Description"
        rows={4}
        value={description}
        onChange={(e) => {
          if (isEditing) {
            updateMutation.reset();
          } else {
            createMutation.reset();
          }
          setDescription(e.target.value);
        }}
      />

      <select
        className="w-full rounded border p-2"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="todo">To Do</option>
        <option value="in_progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <button
        type="submit"
        disabled={isPending}
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        {isPending
          ? isEditing
            ? "Updating..."
            : "Creating..."
          : isEditing
            ? "Update Ticket"
            : "Create Ticket"}
      </button>
    </form>
  );
}
