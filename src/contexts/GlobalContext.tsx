import { QueryClientProvider } from '@tanstack/react-query';
import { PrimeReactProvider } from 'primereact/api';

import { PropsWithChildren } from 'react';
import queryClient from '../infra/reactQueryConfig';
import NiceModal from '@ebay/nice-modal-react';
import { Toaster } from '@/components/ui/toaster';

import 'primereact/resources/themes/lara-light-cyan/theme.css';
import 'primeicons/primeicons.css';

export default function GlobalContext(props: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <PrimeReactProvider>
        <NiceModal.Provider>{props.children}</NiceModal.Provider>

        <Toaster />
      </PrimeReactProvider>
    </QueryClientProvider>
  );
}
