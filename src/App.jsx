import { useEffect, useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TutorCard from "./components/TutorCard";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import { tutors, schools } from "./data/tutors";
function readStored(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
export default function App() {
  const [page, setPage] = useState(() =>
    ["tutors", "saved", "sessions"].includes(location.hash.slice(1))
      ? location.hash.slice(1)
      : "home",
  );
  const [query, setQuery] = useState("");
  const [school, setSchool] = useState("");
  const [saved, setSaved] = useState(() =>
    readStored("gnt-react-saved").filter((id) =>
      tutors.some((t) => t.id === id),
    ),
  );
  const [sessions, setSessions] = useState(() =>
    readStored("gnt-react-sessions").filter(
      (s) => s && typeof s.id === "string" && typeof s.tutor === "string",
    ),
  );
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState(
    "Welcome to Give & Take! Find support from your APC peers.",
  );
  useEffect(() => {
    try {
      localStorage.setItem("gnt-react-saved", JSON.stringify(saved));
      localStorage.setItem("gnt-react-sessions", JSON.stringify(sessions));
    } catch {
      /* State remains usable when browser storage is unavailable. */
    }
  }, [saved, sessions]);
  useEffect(() => {
    function sync() {
      const next = location.hash.slice(1);
      if (["home", "tutors", "saved", "sessions"].includes(next)) {
        setPage(next);
        setSelected(null);
      }
    }
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);
  function navigate(next) {
    setPage(next);
    setSelected(null);
    if (location.hash !== `#${next}`) location.hash = next;
  }
  function toggleSave(id) {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }
  function book(session) {
    setSessions((current) => [...current, session]);
    setNotice(
      `Session requested with ${session.tutor}. Your request is saved in My Sessions.`,
    );
    navigate("sessions");
  }
  const results = tutors.filter(
    (t) =>
      (page !== "saved" || saved.includes(t.id)) &&
      (!school || school === t.school) &&
      `${t.name} ${t.subjects.join(" ")}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  function cards(items) {
    return (
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((tutor) => (
          <TutorCard
            key={tutor.id}
            tutor={tutor}
            saved={saved.includes(tutor.id)}
            onSave={toggleSave}
            onSelect={(t) => {
              setSelected(t);
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
          />
        ))}
      </div>
    );
  }
  return (
    <>
      <Navbar
        page={page}
        onNavigate={navigate}
        savedCount={saved.length}
        sessionCount={sessions.length}
      />
      <div className="border-b border-blue-100 bg-[#edf3f9]">
        <p role="status" className="shell py-3 text-sm text-[#123e73]">
          {notice}
        </p>
      </div>
      <main id="main" tabIndex="-1" className="shell min-h-[65vh] pt-8">
        {selected ? (
          <BookingForm
            key={selected.id}
            tutor={selected}
            onBook={book}
            onBack={() => setSelected(null)}
          />
        ) : (
          <>
            {page === "home" && (
              <>
                <Hero onBrowse={() => navigate("tutors")} />
                <section className="section-space">
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <h2 className="section-title">A peer who gets it.</h2>
                      <p className="mt-2 text-slate-600">
                        Explore tutors from your APC community.
                      </p>
                    </div>
                    <button
                      onClick={() => navigate("tutors")}
                      className="flex items-center gap-2 text-sm font-semibold text-[#1e5aa8]"
                    >
                      View all tutors <ArrowRight size={16} />
                    </button>
                  </div>
                  {cards(tutors)}
                </section>
                <section
                  id="guide"
                  className="section-space border-t border-slate-200 pt-10"
                >
                  <h2 className="section-title">How it works</h2>
                  <div className="mt-7 grid gap-8 sm:grid-cols-3">
                    {[
                      [
                        "Find your match",
                        "Browse subjects, rates, and tutor profiles to find the right support.",
                      ],
                      [
                        "Plan a session",
                        "Choose a subject, date, and time. Tell your tutor what you want to work on.",
                      ],
                      [
                        "Learn together",
                        "Bring your questions, share ideas, and work through the difficult parts.",
                      ],
                    ].map(([title, text], index) => (
                      <div key={title}>
                        <span className="text-sm font-semibold text-[#85690b]">
                          Step {index + 1}
                        </span>
                        <h3 className="mt-2 text-lg font-semibold text-[#0b3a6e]">
                          {title}
                        </h3>
                        <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
                          {text}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
                <section className="section-space">
                  <h2 className="section-title">
                    Tutors by school / department
                  </h2>
                  <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                    {schools.map((item) => (
                      <div
                        key={item}
                        className="flex justify-between gap-5 py-4 text-sm"
                      >
                        <span>{item}</span>
                        <span className="shrink-0 text-slate-600">
                          {tutors.filter((t) => t.school === item).length}{" "}
                          tutor(s)
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}
            {(page === "tutors" || page === "saved") && (
              <section>
                <h1 className="page-title">
                  {page === "saved"
                    ? "Your saved tutors"
                    : "Find your peer tutor"}
                </h1>
                <p className="mt-3 text-slate-600">
                  A subject you find difficult might be someone else’s favorite.
                </p>
                <div className="my-8 grid items-end gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-[1fr_1fr_auto]">
                  <label>
                    Search tutors or subjects
                    <div className="relative">
                      <Search
                        size={18}
                        className="pointer-events-none absolute left-3 top-4 text-slate-500"
                      />
                      <input
                        className="pl-10"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Try Programming or Ana"
                      />
                    </div>
                  </label>
                  <label>
                    School / department
                    <select
                      value={school}
                      onChange={(e) => setSchool(e.target.value)}
                    >
                      <option value="">All schools</option>
                      {schools.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                  <button
                    className="secondary h-12"
                    onClick={() => {
                      setQuery("");
                      setSchool("");
                    }}
                  >
                    Clear filters
                  </button>
                </div>
                <p aria-live="polite" className="mb-5 text-sm text-slate-500">
                  Showing {results.length} tutor
                  {results.length === 1 ? "" : "s"} · Sample profiles from the
                  original USERDES project
                </p>
                {results.length ? (
                  cards(results)
                ) : (
                  <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center">
                    <h2 className="text-xl font-semibold text-[#0b3a6e]">
                      {page === "saved" && !saved.length
                        ? "Keep your shortlist here"
                        : "No tutors match these filters"}
                    </h2>
                    <p className="mt-3 text-slate-600">
                      {page === "saved" && !saved.length
                        ? "Save a tutor using the bookmark button on their profile card."
                        : "Try another subject or choose All schools."}
                    </p>
                    <button
                      className="primary mt-5"
                      onClick={() => {
                        setQuery("");
                        setSchool("");
                        navigate("tutors");
                      }}
                    >
                      Browse tutors
                    </button>
                  </div>
                )}
              </section>
            )}
            {page === "sessions" && (
              <section>
                <h1 className="page-title">My sessions</h1>
                <p className="mt-3 text-slate-600">
                  Your locally saved tutoring requests, all in one place.
                </p>
                {!sessions.length ? (
                  <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8">
                    <h2 className="text-xl font-semibold text-[#0b3a6e]">
                      Your next learning session starts here.
                    </h2>
                    <p className="mt-3 text-slate-600">
                      Find a peer tutor and request a time that works for you.
                    </p>
                    <button
                      className="primary mt-5"
                      onClick={() => navigate("tutors")}
                    >
                      Find a Tutor
                    </button>
                  </div>
                ) : (
                  <div className="mt-8 space-y-4">
                    {sessions.map((session) => (
                      <article
                        key={session.id}
                        className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row"
                      >
                        <div>
                          <span className="rounded bg-[#f7efd0] px-2 py-1 text-xs font-semibold text-[#6d560c]">
                            {session.status}
                          </span>
                          <h2 className="mt-3 text-xl font-bold text-[#0b3a6e]">
                            {session.subject} with {session.tutor}
                          </h2>
                          <p className="mt-2 text-sm text-slate-600">
                            {session.date} at {session.time} · {session.mode}
                          </p>
                          <p className="mt-1 text-sm text-slate-600">
                            Requested by {session.name} · ₱{session.rate}/hour
                          </p>
                          {session.notes && (
                            <p className="mt-3 max-w-xl break-words text-sm text-slate-600">
                              {session.notes}
                            </p>
                          )}
                        </div>
                        {session.status === "Pending" && (
                          <button
                            className="secondary self-start"
                            onClick={() => {
                              setSessions((current) =>
                                current.map((s) =>
                                  s.id === session.id
                                    ? { ...s, status: "Cancelled" }
                                    : s,
                                ),
                              );
                              setNotice(
                                "Your session request has been cancelled.",
                              );
                            }}
                          >
                            Cancel request
                          </button>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
