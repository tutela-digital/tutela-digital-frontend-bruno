import { QueryClientProvider } from '@tanstack/react-query';
import { PrimeReactProvider } from 'primereact/api';
import { PropsWithChildren } from "react";
import queryClient from '../infra/reactQueryConfig';

export default function GlobalContext(props: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <PrimeReactProvider>
        {props.children}
      </PrimeReactProvider>
    </QueryClientProvider>
  )
}
