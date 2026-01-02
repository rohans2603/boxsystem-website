import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-6 pb-24 pt-16 sm:px-10">
      <SectionHeading
        eyebrow="Contact"
        title="Start your performance plan"
        subtitle="Pricing depends on goals and frequency. Message us and we will build the right plan."
      />

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <ContactForm />

        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-inkDeep/80 p-6 text-sm text-steel">
            <p className="text-white">Scheduling</p>
            <p className="mt-2">Schedule link placeholder for consultations and assessments.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-inkDeep/80 p-6 text-sm text-steel">
            <p className="text-white">Location</p>
            <p className="mt-2">Private facility access in select cities + remote coaching worldwide.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-inkDeep/80 p-6 text-sm text-steel">
            <p className="text-white">Pricing</p>
            <p className="mt-2">Pricing depends on goals and frequency. Message us for details.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
