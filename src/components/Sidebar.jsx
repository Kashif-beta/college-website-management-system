import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const NAV_ITEMS = [
  { label: "Home", to: "/", icon: "home" },
  { label: "About", to: "/about", icon: "info" },
  { label: "Admissions", to: "/admissions", icon: "cap" },
  { label: "Courses", to: "/courses", icon: "book" },
  { label: "Faculty", to: "/faculty", icon: "users" },
  { label: "Gallery", to: "/gallery", icon: "image" },
  { label: "Student Corner", to: "/student-corner", icon: "folder" },
  { label: "Contact", to: "/contact", icon: "mail" },
];

const ICONS = {
  home: "M3 11.5 12 4l9 7.5M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9",
  info: "M12 8h.01M11 12h1v5h1M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  cap: "m12 3 10 5-10 5L2 8l10-5ZM6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5",
  book: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15ZM20 18H6.5A2.5 2.5 0 0 0 4 20.5",
  users: "M17 21v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 5 19.5V21M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM21 21v-1.5a3.2 3.2 0 0 0-2.2-3M16 4.2a3.5 3.5 0 0 1 0 6.6",
  image: "M4 5h16v14H4V5Zm3 10 3.5-4.5L13 15l2.5-3L20 17H4l3-2Z M9 9.5a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5Z",
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z",
  mail: "M4 6h16v12H4V6Zm0 0 8 7 8-7",
  lock: "M6 11V8a6 6 0 1 1 12 0v3M5 11h14v9H5v-9Zm7 4v2",
  id: "M3 5.5A1.5 1.5 0 0 1 4.5 4h15A1.5 1.5 0 0 1 21 5.5v13A1.5 1.5 0 0 1 19.5 20h-15A1.5 1.5 0 0 1 3 18.5v-13ZM7 15c0-1.4 1.6-2.5 3-2.5s3 1.1 3 2.5M10 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM15 9h3M15 12h3",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
};

function Icon({ name, className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={ICONS[name]} />
    </svg>
  );
}

function Seal({ className = "w-9 h-9" }) {
  return (
    <svg viewBox="0 0 40 40" className={className}>
      <circle cx="20" cy="20" r="18" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="14" fill="none" stroke="var(--gold)" strokeWidth="0.6" opacity="0.6" />
      <text x="20" y="25" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="13"
        fill="var(--gold)" fontWeight="600">XYZ</text>
    </svg>
  );
}

function NavList({ items, currentPath, expanded, onNavigate }) {
  return (
    <nav className="flex-1 flex flex-col gap-1 px-3">
      {items.map((item) => {
        const active = currentPath === item.to;
        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={`group relative flex items-center gap-4 rounded-lg px-3 py-3 overflow-hidden
              transition-base ${active ? "text-[var(--gold)]" : "text-slate-300 hover:text-[var(--gold-soft)]"}`}
          >
            <span
              className={`absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-full bg-[var(--gold)]
                transition-all duration-300 ${active ? "opacity-100" : "opacity-0 group-hover:opacity-60"}`}
            />
            <Icon name={item.icon} className="w-5 h-5 shrink-0" />
            <span
              className={`whitespace-nowrap text-sm font-medium transition-all duration-300 ${
                expanded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 md:hidden"
              }`}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 inset-x-0 h-16 bg-[var(--ink)] flex items-center justify-between px-4 z-40 border-b border-white/10">
        <Link to="/" className="flex items-center gap-2">
          <Seal className="w-8 h-8" />
          <span className="font-display text-white text-lg tracking-wide">XYZ College</span>
        </Link>
        <button
          aria-label="Toggle menu"
          onClick={() => setMobileOpen(true)}
          className="text-white p-2 rounded-md hover:bg-white/10 transition-base"
        >
          <Icon name="menu" className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile backdrop */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile drawer */}
      <aside
        className={`md:hidden fixed inset-y-0 left-0 w-72 bg-[var(--ink)] z-50 flex flex-col
          transition-transform duration-300 ease-out ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Seal className="w-8 h-8" />
            <span className="font-display text-white text-lg">XYZ College</span>
          </div>
          <button onClick={() => setMobileOpen(false)} className="text-white/70 hover:text-white transition-base" aria-label="Close menu">
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 flex flex-col py-6 overflow-y-auto">
          <NavList items={NAV_ITEMS} currentPath={pathname} expanded onNavigate={() => setMobileOpen(false)} />
        </div>
        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            to="/student/login"
            onClick={() => setMobileOpen(false)}
            className="w-full flex items-center gap-3 justify-center rounded-lg border border-white/20 text-slate-200
              px-4 py-3 text-sm font-semibold hover:border-[var(--gold)]/50 hover:text-[var(--gold)] transition-base"
          >
            <Icon name="id" className="w-4 h-4" /> Student Login
          </Link>
          <Link
            to="/admin/login"
            onClick={() => setMobileOpen(false)}
            className="w-full flex items-center gap-3 justify-center rounded-lg border border-[var(--gold)]/50 text-[var(--gold)]
              px-4 py-3 text-sm font-semibold hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-base"
          >
            <Icon name="lock" className="w-4 h-4" /> Admin Login
          </Link>
          <div className="flex justify-center pt-1">
            <ThemeToggle />
          </div>
        </div>
      </aside>

      {/* Desktop hover-expand rail — fixed, overlays content, no reflow */}
      <aside
        className="group hidden md:flex fixed inset-y-0 left-0 z-50 flex-col
          bg-[var(--ink)] border-r border-white/10 shadow-2xl
          w-20 hover:w-72 transition-[width] duration-300 ease-out overflow-hidden"
      >
        <Link to="/" className="flex items-center gap-3 h-20 px-5 shrink-0 border-b border-white/10">
          <Seal className="w-9 h-9 animate-seal-pulse shrink-0" />
          <span className="font-display text-white text-lg tracking-wide whitespace-nowrap
            opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
            XYZ College
          </span>
        </Link>

        <div className="flex-1 flex flex-col py-6 overflow-y-auto overflow-x-hidden">
          <span className="px-5 mb-2 text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]
            opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            Navigate
          </span>
          <NavListDesktop items={NAV_ITEMS} currentPath={pathname} />
        </div>

        <div className="p-3 border-t border-white/10 shrink-0 space-y-2">
          <Link
            to="/student/login"
            className="w-full flex items-center gap-4 rounded-lg px-3 py-3 text-slate-300
              border border-white/15 hover:border-[var(--gold)]/50 hover:text-[var(--gold)] transition-base"
          >
            <Icon name="id" className="w-5 h-5 shrink-0" />
            <span className="whitespace-nowrap text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Student Login
            </span>
          </Link>
          <Link
            to="/admin/login"
            className="w-full flex items-center gap-4 rounded-lg px-3 py-3 text-[var(--gold)]
              border border-[var(--gold)]/40 hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-base"
          >
            <Icon name="lock" className="w-5 h-5 shrink-0" />
            <span className="whitespace-nowrap text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Admin Login
            </span>
          </Link>
          <div className="flex justify-center pt-1">
            <ThemeToggle />
          </div>
        </div>
      </aside>

      {/* Spacer so page content sits clear of the collapsed rail (desktop) / top bar (mobile) */}
      <div className="md:w-20 md:shrink-0 h-16 md:h-0" aria-hidden="true" />
    </>
  );
}

// Desktop nav needs the label to always render (for the width transition to reveal it smoothly)
function NavListDesktop({ items, currentPath }) {
  return (
    <nav className="flex-1 flex flex-col gap-1 px-3">
      {items.map((item) => {
        const active = currentPath === item.to;
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`group/item relative flex items-center gap-4 rounded-lg px-3 py-3
              transition-base ${active ? "text-[var(--gold)]" : "text-slate-300 hover:text-[var(--gold-soft)]"}`}
          >
            <span
              className={`absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-full bg-[var(--gold)]
                transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0 group-hover/item:opacity-60"}`}
            />
            <Icon name={item.icon} className="w-5 h-5 shrink-0" />
            <span className="whitespace-nowrap text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

export default Sidebar;