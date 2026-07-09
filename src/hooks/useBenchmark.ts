import { dataProvider } from "../dataProvider";
import { useAsync } from "./useAsync";

// Hook per il confronto con comuni simili (benchmark).
export function useBenchmark() {
  return useAsync(() => dataProvider.getBenchmark(), []);
}
