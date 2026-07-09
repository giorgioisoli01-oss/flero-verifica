import { dataProvider } from "../dataProvider";
import { useAsync } from "./useAsync";

// Hook per i dati di trasparenza ("Dove vanno i miei soldi").
export function useTransparency() {
  return useAsync(() => dataProvider.getTransparency(), []);
}
