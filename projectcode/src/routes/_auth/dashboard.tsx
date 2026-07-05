import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";

import { Spinner, buttonClass } from "#/components/spinner";
import {
  createAssignment,
  deleteAssignment,
  editAssignment,
  getAssignments,
} from "#/lib/assignments";

export const Route = createFileRoute("/_auth/dashboard")({
  loader: async ({ context }) => {
    const assignments = await getAssignments();
    return { user: context.user, assignments };
  },
  component: Dashboard,
});

const inputClass =
  "block w-full border border-neutral-300 dark:border-neutral-700 px-3 py-2 bg-transparent";

// converts a stored Date into the string format datetime-local inputs expect
function toInputValue(date: Date) {
  const d = new Date(date);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function isUrgent(dueDate: Date) {
  const hoursLeft = (new Date(dueDate).getTime() - Date.now()) / (1000 * 60 * 60);
  return hoursLeft <= 24 && hoursLeft >= 0;
}

function Dashboard() {
  const { user, assignments } = Route.useLoaderData();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [pending, setPending] = useState(false);

  // tracks which assignment (if any) is currently being edited
  const [editingId, setEditingId] = useState<number | null>(null);
  const [originalTitle, setOriginalTitle] = useState("");
  const [originalDueDate, setOriginalDueDate] = useState("");

  const isEditing = editingId !== null;
  const isDirty = title !== originalTitle || dueDate !== originalDueDate;

  function startEdit(assignment: (typeof assignments)[number]) {
    const dateValue = toInputValue(assignment.dueDate);
    setEditingId(assignment.id);
    setTitle(assignment.title);
    setDueDate(dateValue);
    setOriginalTitle(assignment.title);
    setOriginalDueDate(dateValue);
  }

  function cancelEdit() {
    setEditingId(null);
    setTitle("");
    setDueDate("");
  }

  async function onDelete(id: number) {
    await deleteAssignment({ data: id });
    await router.invalidate();
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);

    if (isEditing) {
      if (isDirty) {
        await editAssignment({ data: { id: editingId, title, dueDate } });
      }
      setEditingId(null);
    } else {
      await createAssignment({ data: { title, dueDate } });
    }

    setTitle("");
    setDueDate("");
    await router.invalidate();
    setPending(false);
  }

  return (
    <div className="p-8 max-w-md space-y-6">
      <h1 className="text-4xl font-bold">Welcome, {user.name}</h1>

      <form onSubmit={onSubmit} className="space-y-3">
        <h2 className="text-2xl font-semibold">
          {isEditing ? "Edit assignment" : "New assignment"}
        </h2>
        <input
          className={inputClass}
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          className={inputClass}
          type="datetime-local"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />
        <div className="flex gap-2">
          <button
            disabled={pending || (isEditing && !isDirty)}
            className={buttonClass}
          >
            {pending && <Spinner />}
            {isEditing ? "Update Assignment" : "Add assignment"}
          </button>
          {isEditing && (
            <button type="button" onClick={cancelEdit} className={buttonClass}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">Your assignments</h2>
        {assignments.length === 0 ? (
          <p>No assignments yet.</p>
        ) : (
          <ul className="space-y-1">
            {assignments.map((a) => (
              <li
                key={a.id}
                className="border-b border-neutral-200 dark:border-neutral-800 py-1 flex items-center justify-between"
              >
                <span>
                  <span className="font-medium">{a.title}</span> — due{" "}
                  <span className={isUrgent(a.dueDate) ? "text-red-600 font-semibold" : ""}>
                    {new Date(a.dueDate).toLocaleString()}
                  </span>
                </span>
                <span className="flex gap-2 shrink-0">
                  <button onClick={() => startEdit(a)} aria-label="Edit assignment">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => onDelete(a.id)} aria-label="Delete assignment">
                    <Trash2 size={16} />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
