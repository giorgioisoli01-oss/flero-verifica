import { Link } from "react-router-dom";

// Pagina 404: percorso inesistente.
export function NotFound() {
  return (
    <div className="container-app py-16 text-center">
      <p className="text-5xl font-black text-brand-200">404</p>
      <h1 className="mt-3">Pagina non trovata</h1>
      <p className="mt-2 text-slate-600">La pagina che cerchi non esiste o e stata spostata.</p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center rounded-xl bg-brand-600 px-5 py-2.5 font-semibold text-white hover:bg-brand-700"
      >
        Torna alla home
      </Link>
    </div>
  );
}
