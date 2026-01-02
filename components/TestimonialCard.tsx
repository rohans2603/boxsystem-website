interface TestimonialCardProps {
  quote: string;
  name: string;
  detail: string;
}

export default function TestimonialCard({ quote, name, detail }: TestimonialCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-inkDeep/80 p-5">
      <p className="text-sm text-white">"{quote}"</p>
      <p className="mt-4 text-xs uppercase tracking-[0.3em] text-steel">{name}</p>
      <p className="mt-1 text-xs text-steel">{detail}</p>
    </div>
  );
}
