import SectionHeading from "@/components/SectionHeading";

const differentiators = [
  "Fitness-first programming backed by data and progression",
  "Boxing technique layered only after movement quality is strong",
  "Coaching built around real-world stress and recovery needs",
  "No ego training. Safety, structure, and long-term results"
];

const credentials = [
  "Certified Strength & Conditioning Specialist (placeholder)",
  "USA Boxing Coach Level 1 (placeholder)",
  "Precision Nutrition Level 1 (placeholder)",
  "Functional Movement Screen (placeholder)"
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-6 pb-24 pt-16 sm:px-10">
      <section>
        <SectionHeading
          eyebrow="Mission"
          title="Build durable athletes"
          subtitle="We train people for real-world performance: strength, conditioning, and composure under pressure."
        />
        <div className="rounded-2xl border border-white/10 bg-inkDeep/80 p-6 text-sm text-steel">
          BoxSystem Performance blends science-backed training with boxing precision. We focus on safe progression,
          movement quality, and measurable output so athletes can train hard without burning out.
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Coaching philosophy"
          title="Evidence. Execution. Evolution."
          subtitle="Every training block is built with data, guided by coaching, and refined by performance feedback."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-inkDeep/80 p-6 text-sm text-steel">
            We start with assessment and then build periodized cycles that balance intensity, recovery, and skill
            development. Fitness is always the priority. Boxing training is added with clear intent and safety.
          </div>
          <div className="rounded-2xl border border-white/10 bg-inkDeep/80 p-6 text-sm text-steel">
            Our system is designed to be sustainable. We track progress, adjust training stress, and educate
            athletes so the work stays consistent and productive.
          </div>
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="What makes us different"
          title="No shortcuts"
          subtitle="Every athlete earns performance with structure, accountability, and smart progression."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {differentiators.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-inkDeep/80 p-5 text-sm text-white">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Credentials"
          title="Built on expertise"
          subtitle="Credentials shown here are placeholders. Replace with your verified experience."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {credentials.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-inkDeep/80 p-5 text-sm text-steel">
              {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
