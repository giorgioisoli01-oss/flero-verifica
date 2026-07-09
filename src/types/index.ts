// ============================================================================
// TIPI CONDIVISI (TypeScript)
// ----------------------------------------------------------------------------
// Un solo posto in cui e definita la "forma" dei dati. Questi tipi descrivono
// esattamente cosa contengono i file JSON in /src/data. Se domani i dati
// arriveranno da un'API, la forma restera la stessa: cambia solo la sorgente.
// ============================================================================

// --- Comune -----------------------------------------------------------------
export interface ComuneConfig {
  appName: string; // nome del portale mostrato nell'interfaccia
  nome: string;
  nomeBreve: string;
  provincia: string;
  regione: string;
  stemma: string;
  colorePrimario: string;
  mappa: { lat: number; lng: number; zoom: number };
  contattiGenerali: { centralino?: string; email?: string; pec?: string; sito?: string };
  // Pro Loco / associazione che organizza gli eventi del paese (opzionale).
  proLoco?: { nome: string; email?: string; facebook?: string; instagram?: string };
  annoTrasparenza: number;
}

// --- Geolocalizzazione condivisa --------------------------------------------
export interface LatLng {
  lat: number;
  lng: number;
}

// ============================================================================
// SERVIZI E ORARI
// ============================================================================

// Categorie ammesse per i servizi. Usare l'unione di stringhe rende impossibile
// scrivere una categoria non prevista (errore a compile-time).
export type ServiceCategory =
  | "ambiente"
  | "sport"
  | "istruzione"
  | "uffici"
  | "cultura"
  | "sociale"
  | "salute"
  | "commercio";

// Una fascia oraria: ["08:00", "12:30"] = aperto dalle 8:00 alle 12:30.
export type TimeInterval = [string, string];

// Orari settimanali: per ogni giorno, una lista di fasce.
// Lista vuota [] = chiuso quel giorno.
export interface WeeklyHours {
  lun: TimeInterval[];
  mar: TimeInterval[];
  mer: TimeInterval[];
  gio: TimeInterval[];
  ven: TimeInterval[];
  sab: TimeInterval[];
  dom: TimeInterval[];
}

export interface Address {
  via: string;
  cap: string;
  citta: string;
  lat: number;
  lng: number;
}

export interface ServiceContacts {
  telefono?: string;
  email?: string;
  sito?: string;
}

export interface Service {
  id: string;
  nome: string;
  categoria: ServiceCategory;
  descrizione: string;
  indirizzo: Address;
  orari?: WeeklyHours; // opzionale: alcuni servizi non pubblicano gli orari
  contatti: ServiceContacts;
  note?: string;
}

// ============================================================================
// AVVISI ED EVENTI
// ============================================================================

export type EventKind = "evento" | "avviso";

// Categorie: alcune valgono per gli eventi, altre per gli avvisi.
export type EventCategory =
  // eventi
  | "sagra"
  | "cultura"
  | "sport"
  | "istituzionale"
  // avvisi
  | "viabilita"
  | "rifiuti"
  | "scuola"
  | "allerta";

export interface EventLocation extends Partial<LatLng> {
  nome: string;
}

export interface CityEvent {
  id: string;
  tipo: EventKind;
  titolo: string;
  categoria: EventCategory;
  dataInizio: string; // ISO "YYYY-MM-DD"
  dataFine: string; // = dataInizio se singolo giorno
  oraInizio?: string; // "HH:MM"
  oraFine?: string; // "HH:MM"
  tuttoIlGiorno: boolean;
  luogo: EventLocation;
  descrizione: string;
  immagine?: string | null;
}

// ============================================================================
// TRASPARENZA ("Dove vanno i miei soldi")
// ============================================================================

export type PublicWorkStatus = "progettata" | "in-corso" | "completata";

export interface PublicWork {
  id: string;
  nome: string;
  descrizione: string;
  costo: number;
  stato: PublicWorkStatus;
  anno: number;
  categoria: string;
  luogo?: LatLng;
}

export interface SpendingItem {
  categoria: string;
  importo: number;
}

export interface RevenueItem {
  fonte: string;
  importo: number;
}

// --- Andamento storico (trend degli ultimi anni) ----------------------------
export interface BilancioAnno {
  anno: number;
  entrate: number;
  spese: number;
}

export interface PopolazioneAnno {
  anno: number;
  valore: number;
}

export interface HistoryData {
  bilancio: BilancioAnno[];
  popolazione: PopolazioneAnno[];
  fonte?: string;
}

// --- Confronto con comuni simili (benchmark) --------------------------------
export interface BenchmarkComune {
  nome: string;
  popolazione: number;
  spesaPerAbitante: number;
  isRiferimento?: boolean; // true per il comune di questa app (Flero)
}

export interface Benchmark {
  metrica: string;
  anno: number;
  unita: string;
  fonte?: string;
  comuni: BenchmarkComune[];
}

export interface Transparency {
  anno: number;
  valuta: string;
  popolazione: number;
  fonte?: string; // nota sulla provenienza dei dati
  riepilogo: {
    spesaTotale: number;
    entrateTotali: number;
    entrateDaTributi: number;
  };
  spesePerCategoria: SpendingItem[];
  entratePerFonte: RevenueItem[];
  operePubbliche: PublicWork[];
}
