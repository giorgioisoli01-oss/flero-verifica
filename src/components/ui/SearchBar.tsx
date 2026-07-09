import { SearchIcon } from "./icons";

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  // id per collegare l'etichetta accessibile all'input
  id?: string;
  label?: string;
}

// Campo di ricerca accessibile: etichetta nascosta ma presente per gli screen
// reader, icona decorativa, pulsante per svuotare.
export function SearchBar({
  value,
  onChange,
  placeholder = "Cerca...",
  id = "ricerca",
  label = "Cerca",
}: SearchBarProps) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-slate-400" />
      <input
        id={id}
        type="search"
        inputMode="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-base text-ink shadow-sm placeholder:text-slate-400 focus:border-brand-500"
      />
    </div>
  );
}
