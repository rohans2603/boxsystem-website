interface FAQItemProps {
  question: string;
  answer: string;
}

export default function FAQItem({ question, answer }: FAQItemProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-inkDeep/80 p-5">
      <h4 className="text-base font-semibold text-white">{question}</h4>
      <p className="mt-3 text-sm text-steel">{answer}</p>
    </div>
  );
}
