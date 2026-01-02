import SectionHeading from "@/components/SectionHeading";
import ProgramCard from "@/components/ProgramCard";

const fitnessPrograms = [
  {
    id: "strength-conditioning",
    title: "Strength & Conditioning",
    focus: "Fitness",
    who: "Athletes who want total-body strength, grit, and work capacity.",
    what: "Barbell, kettlebell, sled work, and mixed-modal conditioning blocks.",
    outcomes: "Higher force output, durable joints, and resilient movement patterns.",
    commitment: "4-5 days per week, 60-75 minutes."
  },
  {
    id: "body-recomp",
    title: "Fat Loss / Body Recomp",
    focus: "Fitness",
    who: "Clients who want to lean out while keeping power and strength.",
    what: "Hybrid circuits, loaded carries, metabolic finishers, and recovery work.",
    outcomes: "Improved body composition, steady energy, and athletic endurance.",
    commitment: "3-5 days per week, 45-60 minutes."
  },
  {
    id: "athletic-performance",
    title: "Athletic Performance",
    focus: "Fitness",
    who: "Competitive athletes needing speed, power, and stamina.",
    what: "Sprint mechanics, plyometrics, power lifts, and tempo conditioning.",
    outcomes: "Explosive output, faster acceleration, and game-ready conditioning.",
    commitment: "4-6 days per week, 60-90 minutes."
  }
];

const boxingPrograms = [
  {
    id: "fundamentals",
    title: "Fundamentals",
    focus: "Boxing",
    who: "Beginners who want safe, technical foundations.",
    what: "Stance, guard, footwork, and defensive positioning drills.",
    outcomes: "Sharper movement, balance, and confidence in the basics.",
    commitment: "2-3 days per week, 45-60 minutes."
  },
  {
    id: "technique-combos",
    title: "Technique + Combos",
    focus: "Boxing",
    who: "Athletes ready to refine timing and combinations.",
    what: "Pad work, combo sequencing, counter drills, and rhythm training.",
    outcomes: "Cleaner combinations, improved precision, and composure under pace.",
    commitment: "2-4 days per week, 60 minutes."
  },
  {
    id: "sparring-prep",
    title: "Sparring Prep",
    focus: "Boxing",
    who: "Athletes cleared for controlled sparring readiness.",
    what: "Defense patterns, controlled rounds, and safety-first contact prep.",
    outcomes: "Improved ring IQ and safe execution under pressure.",
    commitment: "2-3 days per week, 60-75 minutes."
  }
];

export default function ProgramsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-20 px-6 pb-24 pt-16 sm:px-10">
      <section>
        <SectionHeading
          eyebrow="Programs"
          title="Fitness-first tracks"
          subtitle="Strength, conditioning, and performance come first. Boxing is layered in once the engine is built."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {fitnessPrograms.map((program) => (
            <div key={program.id} id={program.id}>
              <ProgramCard {...program} />
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Boxing"
          title="Skill development"
          subtitle="Technical boxing sessions built on top of a strong fitness base. Safety-first at every step."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {boxingPrograms.map((program) => (
            <div key={program.id} id={program.id}>
              <ProgramCard {...program} />
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-steel">
          Safety disclaimer: Sparring prep is controlled, optional, and only for athletes who demonstrate readiness.
        </p>
      </section>
    </div>
  );
}
