import { NextRequest, NextResponse } from "next/server";
import kb from "@/data/concierge_kb.json";

interface KBEntry {
  id: string;
  title: string;
  tags: string[];
  summary: string;
  details: string[];
  clarifyingQuestions?: string[];
  recommendedPrograms?: { label: string; href: string }[];
  disclaimers?: string[];
}

interface ConciergeResponse {
  role: "assistant";
  content: string;
  clarifyingQuestions?: string[];
  recommendedPrograms?: { label: string; href: string }[];
  disclaimers?: string[];
}

function scoreEntry(entry: KBEntry, message: string) {
  const text = message.toLowerCase();
  return entry.tags.reduce((score, tag) => {
    return text.includes(tag.toLowerCase()) ? score + 2 : score;
  }, 0);
}

function buildResponse(message: string): ConciergeResponse {
  const clean = message.trim().toLowerCase();

  if (clean.split(" ").length < 3) {
    return {
      role: "assistant",
      content: "Got it. Tell me your goal and your current training level so I can guide you.",
      clarifyingQuestions: [
        "What is your main goal right now (strength, conditioning, fat loss, boxing skills)?",
        "How many days per week can you train?"
      ]
    };
  }

  const entries = (kb as KBEntry[]).map((entry) => ({
    entry,
    score: scoreEntry(entry, clean)
  }));

  const best = entries.sort((a, b) => b.score - a.score)[0]?.entry;

  if (!best || best.title === "General") {
    return {
      role: "assistant",
      content:
        "I can help with fitness programming, boxing fundamentals, recovery, and next steps. Share your goal and any training background.",
      clarifyingQuestions: [
        "What are you training for right now?",
        "Any injuries or constraints I should know about?"
      ],
      recommendedPrograms: [
        { label: "Fitness Programs", href: "/programs#strength-conditioning" },
        { label: "Boxing Basics", href: "/programs#fundamentals" }
      ]
    };
  }

  return {
    role: "assistant",
    content: `${best.summary}\n\n${best.details.join(" ")}`,
    clarifyingQuestions: best.clarifyingQuestions,
    recommendedPrograms: best.recommendedPrograms,
    disclaimers: best.disclaimers
  };
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const message = typeof body.message === "string" ? body.message : "";

  // TODO: Optional LLM integration. Replace local KB logic with OpenAI or another provider here.
  const response = buildResponse(message);

  return NextResponse.json(response);
}
