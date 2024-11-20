import { QueryClientProvider } from "@tanstack/react-query";
import { PrimeReactProvider } from "primereact/api";
import { PropsWithChildren } from "react";
import queryClient from "../infra/reactQueryConfig";
import NiceModal from "@ebay/nice-modal-react";

export default function GlobalContext(props: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <PrimeReactProvider>
        <NiceModal.Provider>{props.children}</NiceModal.Provider>
      </PrimeReactProvider>
    </QueryClientProvider>
  );
}
