import { dataProvider } from "../dataProvider";
import { useAsync } from "./useAsync";

// Hook per la lista di avvisi ed eventi.
export function useEvents() {
  return useAsync(() => dataProvider.getEvents(), []);
}

// Hook per un singolo avviso/evento (dettaglio).
export function useEvent(id: string | undefined) {
  return useAsync(() => (id ? dataProvider.getEventById(id) : Promise.resolve(null)), [id]);
}
