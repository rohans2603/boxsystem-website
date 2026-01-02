import Link from "next/link";

interface ProgramCardProps {
  title: string;
  focus: string;
  who: string;
  what: string;
  outcomes: string;
  commitment: string;
  href?: string;
}

export default function ProgramCard({
  title,
  focus,
  who,
  what,
  outcomes,
  commitment,
  href = "/contact"
}: ProgramCardProps) {
  return (
    <div className="gradient-border rounded-2xl p-6 shadow-card transition hover:-translate-y-1 hover:border-ice/60">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-steel">{focus}</p>
          <h3 className="mt-3 font-display text-3xl uppercase tracking-[0.15em] text-white">
            {title}
          </h3>
        </div>
      </div>
      <div className="mt-4 space-y-3 text-sm text-steel">
        <p><span className="text-white">Who it is for:</span> {who}</p>
        <p><span className="text-white">What you do:</span> {what}</p>
        <p><span className="text-white">Outcomes:</span> {outcomes}</p>
        <p><span className="text-white">Time commitment:</span> {commitment}</p>
      </div>
      <Link
        href={href}
        className="mt-6 inline-flex items-center justify-center rounded-full border border-ice/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ice transition hover:bg-ice hover:text-ink"
      >
        Ask about pricing
      </Link>
    </div>
  );
}
