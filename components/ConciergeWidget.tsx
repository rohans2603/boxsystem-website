"use client";

import { useEffect, useMemo, useState } from "react";
import { Bot, Send, X } from "lucide-react";
import Link from "next/link";

interface Message {
  role: "user" | "assistant";
  content: string;
  clarifyingQuestions?: string[];
  disclaimers?: string[];
  recommendedPrograms?: { label: string; href: string }[];
}

export default function ConciergeWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "I can guide you on fitness programming, boxing fundamentals, and the right program path. What are you training for right now?"
    }
  ]);
  const disabled = input.trim().length === 0;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const orderedMessages = useMemo(() => messages, [messages]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (disabled) return;

    const nextMessage: Message = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, nextMessage]);
    setInput("");

    const response = await fetch("/api/concierge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: nextMessage.content })
    });

    if (!response.ok) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I hit a snag. Try again or contact us directly."
        }
      ]);
      return;
    }

    const data = await response.json();
    setMessages((prev) => [...prev, data]);
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-ice px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink shadow-glow transition hover:-translate-y-1"
      >
        <Bot size={18} />
        AI Concierge
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-inkDeep shadow-card">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-steel">AI Concierge</p>
                <p className="text-sm text-white">Ask about fitness, boxing, or your next step.</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full border border-white/10 p-2 text-white"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="max-h-[55vh] overflow-y-auto px-6 py-4">
              <div className="space-y-4">
                {orderedMessages.map((message, index) => (
                  <div
                    key={`${message.role}-${index}`}
                    className={`rounded-2xl px-4 py-3 text-sm ${
                      message.role === "assistant"
                        ? "bg-white/5 text-steel"
                        : "bg-ice/20 text-white"
                    }`}
                  >
                    <p className="whitespace-pre-line text-white">{message.content}</p>
                    {message.clarifyingQuestions && message.clarifyingQuestions.length > 0 && (
                      <div className="mt-3 space-y-2 text-xs text-steel">
                        {message.clarifyingQuestions.map((item) => (
                          <p key={item}>- {item}</p>
                        ))}
                      </div>
                    )}
                    {message.recommendedPrograms && message.recommendedPrograms.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {message.recommendedPrograms.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="rounded-full border border-ice/40 px-3 py-1 text-xs uppercase tracking-[0.2em] text-ice"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                    {message.disclaimers && message.disclaimers.length > 0 && (
                      <div className="mt-3 text-xs text-steel">
                        {message.disclaimers.map((item) => (
                          <p key={item}>{item}</p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <form onSubmit={handleSubmit} className="border-t border-white/10 px-6 py-4">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2">
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask about training, recovery, or boxing skills"
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-steel focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={disabled}
                  className="rounded-full bg-ice px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition disabled:opacity-50"
                >
                  <Send size={16} />
                </button>
              </div>
              <p className="mt-3 text-[11px] text-steel">
                Not medical advice. If you have injuries or health concerns, consult a qualified professional.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
