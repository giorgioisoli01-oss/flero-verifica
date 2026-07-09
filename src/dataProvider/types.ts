import type { Service, CityEvent, Transparency, HistoryData, Benchmark } from "../types";

// ============================================================================
// IL "CONTRATTO" DEL DATA PROVIDER
// ----------------------------------------------------------------------------
// Questa interfaccia definisce COSA sa fornire l'app, non COME.
// I componenti dipendono solo da questa interfaccia (via gli hooks), mai dai
// file JSON. Domani basta creare un'altra implementazione (es. che chiama una
// vera API REST) e collegarla in ./index.ts: nessun componente va toccato.
//
// Tutti i metodi sono asincroni (Promise) di proposito: cosi l'interfaccia e
// gia identica a quella di una sorgente di rete, e passare ai dati remoti in
// futuro non cambia le firme.
// ============================================================================
export interface DataProvider {
  // Servizi e orari
  getServices(): Promise<Service[]>;
  getServiceById(id: string): Promise<Service | null>;

  // Avvisi ed eventi
  getEvents(): Promise<CityEvent[]>;
  getEventById(id: string): Promise<CityEvent | null>;

  // Trasparenza
  getTransparency(): Promise<Transparency>;

  // Andamento storico (trend degli ultimi anni)
  getHistory(): Promise<HistoryData>;

  // Confronto con comuni simili (benchmark)
  getBenchmark(): Promise<Benchmark>;
}
