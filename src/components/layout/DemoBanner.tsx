import { COMUNE } from "../../config/comune";

// Striscia sottile in cima a tutte le pagine: chiarisce subito che questo e
// un prototipo dimostrativo indipendente, non il sito ufficiale del Comune.
// Non e chiudibile: deve restare visibile a chi riceve il link "a freddo".
export function DemoBanner() {
  return (
    <div className="border-b border-amber-200 bg-amber-50 text-amber-900">
      <p className="container-app py-1.5 text-center text-xs">
        Prototipo dimostrativo indipendente, con dati da fonti pubbliche — non e il sito
        ufficiale del Comune.{" "}
        {COMUNE.contattiGenerali.sito && (
          <a
            className="font-medium underline"
            href={COMUNE.contattiGenerali.sito}
            target="_blank"
            rel="noreferrer"
          >
            Vai al sito ufficiale
          </a>
        )}
      </p>
    </div>
  );
}
