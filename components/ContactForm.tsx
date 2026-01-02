"use client";

import { useState } from "react";

const initialState = {
  name: "",
  email: "",
  goal: "",
  message: ""
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Unable to send message.");
      }

      setStatus("sent");
      setForm(initialState);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Unable to send message.");
    }
  }

  return (
    <form
      className="rounded-2xl border border-white/10 bg-inkDeep/80 p-6"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-4">
        <input
          className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-steel"
          placeholder="Name"
          name="name"
          value={form.name}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, name: event.target.value }))
          }
          required
        />
        <input
          className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-steel"
          placeholder="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, email: event.target.value }))
          }
          required
        />
        <input
          className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-steel"
          placeholder="Primary goal"
          name="goal"
          value={form.goal}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, goal: event.target.value }))
          }
        />
        <textarea
          className="min-h-[140px] rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-steel"
          placeholder="Tell us about your training background and schedule"
          name="message"
          value={form.message}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, message: event.target.value }))
          }
          required
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-ice px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition hover:-translate-y-1 disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
        {status === "sent" && (
          <p className="text-xs text-ice">Message sent. We will reply soon.</p>
        )}
        {status === "error" && (
          <p className="text-xs text-red-300">{error}</p>
        )}
      </div>
    </form>
  );
}
