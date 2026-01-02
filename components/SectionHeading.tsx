interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-8">
      <p className="text-xs uppercase tracking-[0.4em] text-steel">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl uppercase tracking-[0.2em] text-white sm:text-5xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-4 max-w-2xl text-sm text-steel">{subtitle}</p> : null}
    </div>
  );
}
