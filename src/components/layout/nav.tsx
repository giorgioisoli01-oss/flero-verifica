import type { ComponentType, SVGProps } from "react";
import { HomeIcon, ServiziIcon, EventiIcon, TrasparenzaIcon } from "../ui/icons";

// Voci di navigazione condivise fra Header (desktop) e BottomNav (mobile).
export interface NavItem {
  to: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  end?: boolean; // "end" = attivo solo su match esatto (per la Home "/")
}

export const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Home", icon: HomeIcon, end: true },
  { to: "/servizi", label: "Servizi", icon: ServiziIcon },
  { to: "/eventi", label: "Avvisi", icon: EventiIcon },
  { to: "/trasparenza", label: "Bilancio", icon: TrasparenzaIcon },
];
