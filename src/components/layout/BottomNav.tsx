import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "./nav";

// Barra di navigazione in basso, visibile solo su mobile (< sm).
// E lo standard delle app mobile: pollice-friendly e sempre a portata.
export function BottomNav() {
  return (
    <nav
      aria-label="Navigazione principale"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur sm:hidden"
    >
      <ul className="mx-auto flex max-w-3xl items-stretch justify-around">
        {NAV_ITEMS.map((item) => (
          <li key={item.to} className="flex-1">
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  "flex flex-col items-center gap-1 px-2 py-2.5 text-[11px] font-medium transition-colors",
                  isActive ? "text-brand-700" : "text-slate-500 hover:text-ink",
                ].join(" ")
              }
            >
              <item.icon className="text-2xl" />
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
