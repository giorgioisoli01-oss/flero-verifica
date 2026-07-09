import { dataProvider } from "../dataProvider";
import { useAsync } from "./useAsync";

// Hook per i dati storici (andamento degli ultimi anni: bilancio, popolazione).
export function useHistory() {
  return useAsync(() => dataProvider.getHistory(), []);
}
