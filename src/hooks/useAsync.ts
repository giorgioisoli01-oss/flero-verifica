import { useEffect, useState } from "react";

// Stato di una operazione asincrona: dati, caricamento in corso, eventuale errore.
export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

// ============================================================================
// HOOK GENERICO: esegue una funzione asincrona e ne espone lo stato.
// ----------------------------------------------------------------------------
// Tutti gli hook dei dati (useServices, useEvents, ...) si appoggiano a questo.
// `deps` permette di rieseguire quando cambiano dei parametri (es. un id).
// ============================================================================
export function useAsync<T>(fn: () => Promise<T>, deps: unknown[] = []): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let attivo = true; // evita aggiornamenti se il componente si smonta
    setState({ data: null, loading: true, error: null });

    fn()
      .then((data) => {
        if (attivo) setState({ data, loading: false, error: null });
      })
      .catch((err: unknown) => {
        if (attivo) {
          const messaggio = err instanceof Error ? err.message : "Errore sconosciuto";
          setState({ data: null, loading: false, error: messaggio });
        }
      });

    return () => {
      attivo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
