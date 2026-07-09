import type { DataProvider } from "./types";
import type { Service, CityEvent, Transparency, HistoryData, Benchmark } from "../types";

// I file JSON vengono importati direttamente: Vite li impacchetta come dati.
// (grazie a "resolveJsonModule" in tsconfig.json)
import servicesData from "../data/services.json";
import eventsData from "../data/events.json";
import transparencyData from "../data/transparency.json";
import historyData from "../data/history.json";
import benchmarkData from "../data/benchmark.json";

// ============================================================================
// IMPLEMENTAZIONE ATTIVA: dati da file JSON locali
// ----------------------------------------------------------------------------
// Legge i 3 file in /src/data. E l'implementazione usata oggi (MVP senza
// backend). Ogni metodo e async e restituisce una copia dei dati, per imitare
// una vera chiamata di rete e non esporre i dati originali a modifiche.
// ============================================================================

// I dati importati sono "solo lettura": li trattiamo come i tipi dell'app.
const services = servicesData as unknown as Service[];
const events = eventsData as unknown as CityEvent[];
const transparency = transparencyData as unknown as Transparency;
const history = historyData as unknown as HistoryData;
const benchmark = benchmarkData as unknown as Benchmark;

// Piccola utility: simula la latenza di una rete (facoltativa, 0ms di default).
// Rende visibile lo stato di "caricamento" e prepara il terreno alle API vere.
const delay = (ms = 0) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const localJsonProvider: DataProvider = {
  async getServices() {
    await delay();
    return structuredClone(services);
  },

  async getServiceById(id: string) {
    await delay();
    return structuredClone(services.find((s) => s.id === id) ?? null);
  },

  async getEvents() {
    await delay();
    return structuredClone(events);
  },

  async getEventById(id: string) {
    await delay();
    return structuredClone(events.find((e) => e.id === id) ?? null);
  },

  async getTransparency() {
    await delay();
    return structuredClone(transparency);
  },

  async getHistory() {
    await delay();
    return structuredClone(history);
  },

  async getBenchmark() {
    await delay();
    return structuredClone(benchmark);
  },
};
