import { useState } from "react";
export default function BookingForm({ tutor, onBook, onBack }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    date: "",
    time: "",
    mode: "Online (Video Call)",
    notes: "",
  });
  const [error, setError] = useState("");
  const [today] = useState(() => new Date());
  const minimum = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError("");
  }
  function submit(event) {
    event.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject ||
      !form.date ||
      !form.time
    )
      return setError("Enter your name, email, subject, date, and time.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return setError("Enter a valid email address.");
    if (new Date(`${form.date}T${form.time}`) <= new Date())
      return setError("Choose a future date and time.");
    onBook({
      ...form,
      name: form.name.trim(),
      tutor: tutor.name,
      rate: tutor.rate,
      id: crypto.randomUUID(),
      status: "Pending",
    });
  }
  return (
    <section className="mx-auto max-w-4xl">
      <button className="text-sm font-semibold text-[#1e5aa8]" onClick={onBack}>
        ← Back to tutors
      </button>
      <h1 className="page-title mt-6">Book a session with {tutor.name}</h1>
      <div className="mt-7 grid gap-8 md:grid-cols-[1fr_1.7fr]">
        <aside>
          <p className="leading-7 text-slate-600">{tutor.bio}</p>
          <h2 className="mt-6 font-semibold">Availability</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {tutor.availability}
          </p>
          <p className="mt-6 text-xl font-bold text-[#0b3a6e]">
            ₱{tutor.rate} <span className="text-sm font-normal">/ hour</span>
          </p>
          <p className="mt-5 text-sm leading-6 text-slate-500">
            This is a local classroom prototype. Requests are saved on this
            browser; no tutor is contacted and no payment is collected.
          </p>
        </aside>
        <form
          noValidate
          onSubmit={submit}
          className="space-y-5 rounded-xl border border-slate-200 bg-white p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["name", "Your name", "text"],
              ["email", "Email address", "email"],
            ].map(([name, label, type]) => (
              <label key={name}>
                {label}
                <input
                  name={name}
                  type={type}
                  value={form[name]}
                  onChange={change}
                  required
                  autoComplete={name}
                />
              </label>
            ))}
          </div>
          <label>
            Subject
            <select
              name="subject"
              value={form.subject}
              onChange={change}
              required
            >
              <option value="">Select a subject</option>
              {tutor.subjects.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              Date
              <input
                type="date"
                name="date"
                min={minimum}
                value={form.date}
                onChange={change}
                required
              />
            </label>
            <label>
              Time
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={change}
                required
              />
            </label>
          </div>
          <label>
            Session mode
            <select name="mode" value={form.mode} onChange={change}>
              <option>Online (Video Call)</option>
              <option>In person at APC</option>
            </select>
          </label>
          <label>
            What would you like help with?{" "}
            <span className="font-normal text-slate-500">(optional)</span>
            <textarea
              name="notes"
              rows="3"
              maxLength={1000}
              value={form.notes}
              onChange={change}
            />
          </label>
          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}
          <button className="primary w-full">Request session</button>
        </form>
      </div>
    </section>
  );
}
