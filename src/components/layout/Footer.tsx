import { COMUNE } from "../../config/comune";

// Footer con recapiti del comune e una nota sui dati. Sobrio, sempre in fondo.
export function Footer() {
  const { contattiGenerali: c } = COMUNE;
  return (
    <footer className="mt-10 border-t border-slate-200 bg-white">
      <div className="container-app py-8 text-sm text-slate-600">
        <p className="font-semibold text-ink">{COMUNE.nome}</p>
        <p className="mt-1">
          {COMUNE.provincia} - {COMUNE.regione}
        </p>
        <ul className="mt-3 space-y-1">
          {c.centralino && <li>Centralino: {c.centralino}</li>}
          {c.email && (
            <li>
              Email:{" "}
              <a className="text-brand-700 underline" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </li>
          )}
          {c.sito && (
            <li>
              Sito ufficiale:{" "}
              <a className="text-brand-700 underline" href={c.sito} target="_blank" rel="noreferrer">
                {c.sito}
              </a>
            </li>
          )}
        </ul>

        {/* Pro Loco: associazione che organizza feste ed eventi del paese */}
        {COMUNE.proLoco && (
          <div className="mt-5 border-t border-slate-100 pt-4">
            <p className="font-semibold text-ink">{COMUNE.proLoco.nome}</p>
            <p className="mt-1 text-xs text-slate-500">Feste, sagre ed eventi del paese</p>
            <ul className="mt-2 space-y-1">
              {COMUNE.proLoco.email && (
                <li>
                  Email:{" "}
                  <a className="text-brand-700 underline" href={`mailto:${COMUNE.proLoco.email}`}>
                    {COMUNE.proLoco.email}
                  </a>
                </li>
              )}
              {(COMUNE.proLoco.facebook || COMUNE.proLoco.instagram) && (
                <li className="flex gap-3">
                  {COMUNE.proLoco.facebook && (
                    <a className="text-brand-700 underline" href={COMUNE.proLoco.facebook} target="_blank" rel="noreferrer">
                      Facebook
                    </a>
                  )}
                  {COMUNE.proLoco.instagram && (
                    <a className="text-brand-700 underline" href={COMUNE.proLoco.instagram} target="_blank" rel="noreferrer">
                      Instagram
                    </a>
                  )}
                </li>
              )}
            </ul>
          </div>
        )}

        <p className="mt-4 text-xs text-slate-400">
          {COMUNE.appName} - sito informativo dimostrativo. I dati provengono da fonti pubbliche (sito
          del Comune, CBBO, scuole, Pro Loco, openbilanci.it) e possono variare: verifica orari ed
          eventi sui canali ufficiali.
        </p>
      </div>
    </footer>
  );
}
