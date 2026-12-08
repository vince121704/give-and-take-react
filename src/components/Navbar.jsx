import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
export default function Navbar({ page, onNavigate, savedCount, sessionCount }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["home", "Home"],
    ["tutors", "Find Tutors"],
    ["saved", `Saved Tutors (${savedCount})`],
    ["sessions", `My Sessions (${sessionCount})`],
  ];
  function navigate(id) {
    onNavigate(id);
    setOpen(false);
  }
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="brand-header">
        <div className="shell flex items-center justify-between gap-4 py-5">
          <a
            href="#home"
            onClick={() => navigate("home")}
            className="text-white"
          >
            <span className="block text-sm text-[#e5ce7b]">
              Asia Pacific College
            </span>
            <span className="block text-2xl font-bold tracking-tight">
              Give &amp; Take<span className="text-[#e5ce7b]">.</span>
            </span>
            <span className="text-xs text-blue-100">
              APC Peer-to-Peer Student Tutoring Platform
            </span>
          </a>
          <img
            src="nu-apc-cons-logo.png"
            alt="National University – Asia Pacific College"
            className="h-16 w-16 object-contain"
          />
        </div>
      </header>
      <nav aria-label="Main navigation" className="bg-[#123e73] text-white">
        <div className="shell">
          <button
            className="flex items-center gap-2 py-3 md:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />} Menu
          </button>
          <div
            id="navigation"
            className={`${open ? "flex" : "hidden"} flex-col md:flex md:flex-row md:items-center md:justify-between`}
          >
            <div className="flex flex-col md:flex-row">
              {links.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => navigate(id)}
                  aria-current={page === id ? "page" : undefined}
                  className={`nav-link ${page === id ? "active" : ""}`}
                >
                  {label}
                </a>
              ))}
            </div>
            <a
              href="#guide"
              onClick={() => navigate("home")}
              className="flex items-center gap-2 py-4 text-sm text-blue-100"
            >
              How it works <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
