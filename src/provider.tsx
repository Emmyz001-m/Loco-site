import { Provider } from "react-redux";
import type { ReactNode } from "react";
import { store } from "./lib/stores/store";
export function AppProvider({ children }: { children: ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
