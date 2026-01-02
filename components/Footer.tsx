import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-inkDeep">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:px-10 md:grid-cols-3">
        <div>
          <p className="font-display text-lg uppercase tracking-[0.3em] text-white">BoxSystem Performance</p>
          <p className="mt-3 text-sm text-steel">
            Fitness-first coaching and boxing skill development built for real-world performance.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-steel">Navigation</p>
          <div className="mt-4 flex flex-col gap-2 text-sm text-white">
            <Link href="/programs" className="hover:text-ice">
              Programs
            </Link>
            <Link href="/about" className="hover:text-ice">
              About
            </Link>
            <Link href="/contact" className="hover:text-ice">
              Contact
            </Link>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-steel">Get in touch</p>
          <p className="mt-3 text-sm text-white">Training floors in select cities + remote coaching.</p>
          <p className="mt-2 text-sm text-steel">Contact for pricing.</p>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-4 text-center text-xs text-steel">
        Built for athletes. No medical advice. Train smart.
      </div>
    </footer>
  );
}
