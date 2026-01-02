import Link from "next/link";
import { ArrowRight, Dumbbell, Flame, Shield, Sparkles } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import TestimonialCard from "@/components/TestimonialCard";
import FAQItem from "@/components/FAQItem";

const programs = [
  {
    title: "Strength & Conditioning",
    detail: "Build force, grit, and work capacity with performance-driven cycles.",
    icon: Dumbbell
  },
  {
    title: "Fat Loss / Body Recomp",
    detail: "Dial in metabolic output and lean mass for real-world results.",
    icon: Flame
  },
  {
    title: "Athletic Performance",
    detail: "Speed, power, and stamina built for competitive athletes.",
    icon: Sparkles
  },
  {
    title: "Boxing Fundamentals",
    detail: "Learn stance, guard, and footwork through tight, technical sessions.",
    icon: Shield
  }
];

const faqs = [
  {
    q: "Is this fitness-first even if I want boxing skills?",
    a: "Yes. Conditioning is the foundation. We build fitness first, then layer boxing technique."
  },
  {
    q: "Do you offer remote coaching?",
    a: "Yes. We coach athletes worldwide with structured programming and video feedback."
  },
  {
    q: "How soon can I start sparring?",
    a: "We never rush. Sparring prep comes after mechanics, conditioning, and safety readiness."
  },
  {
    q: "What equipment do I need?",
    a: "A training space, basic weights, and boxing basics. We tailor requirements to your plan."
  }
];

export default function HomePage() {
  return (
    <div id="top" className="space-y-24 pb-24">
      <section className="mx-auto max-w-6xl px-6 pt-20 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-1">
          <div className="animate-fade-up">
            <p className="text-xs uppercase tracking-[0.4em] text-steel">Fitness first. Boxing second.</p>
            <h1 className="mt-4 font-display text-5xl uppercase tracking-[0.2em] text-white sm:text-6xl lg:text-7xl">
              Real-world performance, built in the dark.
            </h1>
            <p className="mt-5 max-w-xl text-sm text-steel">
              BoxSystem Performance is a fitness-first training system that builds strength, conditioning, and
              resilient movement. Boxing skill development is layered on top for sharper focus and combat-ready
              confidence.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-ice px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition hover:-translate-y-1"
              >
                Get Started <ArrowRight size={16} />
              </Link>
              <Link
                href="#concierge"
                className="inline-flex items-center gap-2 rounded-full border border-ice/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ice transition hover:bg-ice hover:text-ink"
              >
                Ask the Concierge
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 sm:px-10" id="programs">
        <SectionHeading
          eyebrow="Programs"
          title="Performance tracks"
          subtitle="Fitness-first training built for strength, conditioning, and real-world output. Boxing is layered for technical confidence."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {programs.map((program) => (
            <div
              key={program.title}
              className="gradient-border rounded-2xl p-6 transition hover:-translate-y-1 hover:border-ice/60"
            >
              <program.icon className="text-ice" size={28} />
              <h3 className="mt-4 font-display text-3xl uppercase tracking-[0.15em] text-white">
                {program.title}
              </h3>
              <p className="mt-3 text-sm text-steel">{program.detail}</p>
            </div>
          ))}
        </div>
        <Link
          href="/programs"
          className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-ice"
        >
          Explore all programs <ArrowRight size={14} />
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-6 sm:px-10" id="process">
        <SectionHeading
          eyebrow="How it works"
          title="Assessment to progression"
          subtitle="Structured coaching that prioritizes safety, measurable output, and athletic longevity."
        />
        <div className="grid gap-6 md:grid-cols-4">
          {[
            "Assessment",
            "Plan",
            "Coaching",
            "Progression"
          ].map((step, index) => (
            <div key={step} className="rounded-2xl border border-white/10 bg-inkDeep/70 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-steel">0{index + 1}</p>
              <h3 className="mt-3 font-display text-2xl uppercase tracking-[0.2em] text-white">{step}</h3>
              <p className="mt-3 text-sm text-steel">
                {index === 0 && "Movement screen, conditioning baseline, and goal mapping."}
                {index === 1 && "Periodized training blocks with performance benchmarks."}
                {index === 2 && "Technique cues, feedback loops, and weekly adjustments."}
                {index === 3 && "Tracking, recovery tuning, and next-cycle evolution."}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 sm:px-10" id="about">
        <SectionHeading
          eyebrow="About"
          title="Coaching with intent"
          subtitle="BoxSystem Performance blends strength science, athletic conditioning, and boxing skill to create durable, adaptable athletes."
        />
        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-white/10 bg-inkDeep/80 p-6">
            <p className="text-sm text-steel">
              Built for athletes who want real-world performance, our coaching system focuses on resilient movement,
              power output, and disciplined technical work. Every plan starts with a fitness-first base, then adds
              boxing mechanics for precision and composure.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-ice"
            >
              Meet the team <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-4">
            {[
              "Science-backed programming",
              "Safety-first sparring readiness",
              "Coaching that adapts to life"
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-inkDeep/70 p-5">
                <p className="text-sm text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 sm:px-10" id="proof">
        <SectionHeading
          eyebrow="Social proof"
          title="Athletes talk"
          subtitle="High-performance clients, functional athletes, and boxing beginners all train with the same intensity."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <TestimonialCard
            quote="My conditioning went through the roof without burning out. Every cycle feels intentional."
            name="Avery R."
            detail="Hybrid athlete"
          />
          <TestimonialCard
            quote="Boxing felt safe and structured. The fitness base made everything click faster."
            name="Jordan M."
            detail="Beginner boxer"
          />
          <TestimonialCard
            quote="Coaching pushed my speed and power while keeping recovery dialed in."
            name="Shawn L."
            detail="Performance client"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 sm:px-10" id="faq">
        <SectionHeading
          eyebrow="FAQ"
          title="Answers upfront"
          subtitle="No noise. Just direct answers to common training questions."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {faqs.map((faq) => (
            <FAQItem key={faq.q} question={faq.q} answer={faq.a} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 sm:px-10" id="concierge">
        <div className="rounded-3xl border border-white/10 bg-inkDeep/80 p-8 md:p-12">
          <SectionHeading
            eyebrow="AI Concierge"
            title="Guidance on demand"
            subtitle="Ask about conditioning, boxing basics, or recovery. The concierge guides you to the right program path."
          />
          <p className="text-sm text-steel">
            Use the floating AI Concierge button in the bottom-right to start a chat.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 sm:px-10" id="contact">
        <div className="rounded-3xl border border-white/10 bg-inkDeep/80 p-8 md:p-12">
          <SectionHeading
            eyebrow="Contact"
            title="Ready to train?"
            subtitle="Tell us your goal and we will match you to the right performance track."
          />
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-ice px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition hover:-translate-y-1"
          >
            Contact the team <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
