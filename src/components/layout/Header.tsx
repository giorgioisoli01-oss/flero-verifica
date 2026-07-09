import { Link, NavLink } from "react-router-dom";
import { COMUNE } from "../../config/comune";
import { NAV_ITEMS } from "./nav";

// Header in alto: stemma + nome del comune (link alla home) e, da tablet in su,
// la navigazione principale. Su mobile la navigazione e in basso (BottomNav).
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3" aria-label={`${COMUNE.nome} - vai alla home`}>
          <img src={COMUNE.stemma} alt="" className="h-9 w-9" />
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold text-ink">{COMUNE.appName}</span>
            <span className="text-xs text-slate-500">{COMUNE.nome}</span>
          </span>
        </Link>

        {/* Navigazione desktop (nascosta su mobile) */}
        <nav aria-label="Navigazione principale" className="hidden sm:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-brand-50 text-brand-700"
                        : "text-slate-600 hover:bg-slate-100 hover:text-ink",
                    ].join(" ")
                  }
                >
                  <item.icon className="text-lg" />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
