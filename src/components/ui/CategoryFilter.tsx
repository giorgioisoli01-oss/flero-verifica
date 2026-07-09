export interface FilterOption {
  value: string;
  label: string;
  count?: number; // numero di elementi in quella categoria (facoltativo)
}

interface CategoryFilterProps {
  options: FilterOption[];
  // valore selezionato; null = "Tutte"
  selected: string | null;
  onChange: (value: string | null) => void;
  label?: string;
}

// Filtro a "chip": una fila di pulsanti selezionabili, scorrevole su mobile.
// Ogni chip usa aria-pressed per comunicare lo stato agli screen reader.
export function CategoryFilter({ options, selected, onChange, label = "Filtra per categoria" }: CategoryFilterProps) {
  const chips: FilterOption[] = [{ value: "__all__", label: "Tutte" }, ...options];

  return (
    <div role="group" aria-label={label} className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <div className="flex w-max gap-2 pb-1">
        {chips.map((opt) => {
          const value = opt.value === "__all__" ? null : opt.value;
          const isActive = selected === value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(value)}
              className={[
                "whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                isActive
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-brand-400 hover:text-brand-700",
              ].join(" ")}
            >
              {opt.label}
              {typeof opt.count === "number" && (
                <span className={isActive ? "ml-1.5 text-brand-100" : "ml-1.5 text-slate-400"}>{opt.count}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
