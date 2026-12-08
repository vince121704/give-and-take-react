import { ArrowRight } from "lucide-react";
export default function Hero({ onBrowse }) {
  return (
    <section className="hero grid overflow-hidden rounded-xl border border-slate-200 bg-white md:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col justify-center p-7 sm:p-12">
        <h1 className="max-w-lg text-4xl font-bold leading-[1.12] tracking-tight text-[#0b3a6e] sm:text-5xl">
          Find a peer tutor
          <br />
          at APC.
        </h1>
        <p className="mt-5 max-w-md leading-7 text-slate-600">
          Search by subject, see what each tutor offers, and request a session
          that fits your schedule.
        </p>
        <button className="primary mt-7 self-start" onClick={onBrowse}>
          Find a Tutor <ArrowRight size={18} />
        </button>
        <p className="mt-6 text-sm text-slate-500">
          A little help. A new perspective. A better understanding.
        </p>
      </div>
      <figure className="relative min-h-64">
        <img
          src="Asia-Pacific-College.jpg"
          alt="Asia Pacific College campus"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <figcaption className="absolute bottom-4 left-4 bg-white px-4 py-2 text-xs font-semibold text-[#0b3a6e]">
          Our campus. Our learning community.
        </figcaption>
      </figure>
    </section>
  );
}
