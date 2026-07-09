import { dataProvider } from "../dataProvider";
import { useAsync } from "./useAsync";

// Hook per la lista dei servizi. I componenti usano questo, MAI i JSON.
export function useServices() {
  return useAsync(() => dataProvider.getServices(), []);
}

// Hook per un singolo servizio (dettaglio). Si riesegue se cambia l'id.
export function useService(id: string | undefined) {
  return useAsync(() => (id ? dataProvider.getServiceById(id) : Promise.resolve(null)), [id]);
}
