import { Bookmark, ArrowUpRight, Star } from "lucide-react";
export default function TutorCard({ tutor, saved, onSave, onSelect }) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex items-start justify-between">
        <div className="avatar" style={{ background: tutor.color }}>
          {tutor.name
            .split(" ")
            .map((word) => word[0])
            .join("")}
        </div>
        <button
          className="icon-button"
          aria-label={`${saved ? "Unsave" : "Save"} ${tutor.name}`}
          aria-pressed={saved}
          onClick={() => onSave(tutor.id)}
        >
          <Bookmark size={20} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <h3 className="mt-5 text-xl font-bold text-[#0b3a6e]">{tutor.name}</h3>
      <p className="mt-1 min-h-10 text-sm text-slate-600">{tutor.school}</p>
      <div className="my-5 flex flex-wrap gap-2">
        {tutor.subjects.map((subject) => (
          <span
            key={subject}
            className="rounded bg-[#edf3f9] px-2 py-1 text-xs font-medium text-[#123e73]"
          >
            {subject}
          </span>
        ))}
      </div>
      <p className="mb-6 text-sm leading-6 text-slate-600">{tutor.bio}</p>
      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
        <p>
          <strong className="text-lg text-[#0b3a6e]">₱{tutor.rate}</strong>
          <span className="text-xs text-slate-500"> / hour</span>
        </p>
        <span className="flex items-center gap-1 text-sm">
          <Star size={14} fill="#d4af37" stroke="#85690b" />
          {tutor.rating}
          <span className="text-slate-500">({tutor.reviewCount})</span>
        </span>
      </div>
      <button
        onClick={() => onSelect(tutor)}
        className="secondary mt-4 justify-between"
      >
        View profile &amp; book <ArrowUpRight size={17} />
      </button>
    </article>
  );
}
