import { QueryClientProvider } from '@tanstack/react-query';
import { PrimeReactProvider } from 'primereact/api';

import { PropsWithChildren } from 'react';
import queryClient from '../infra/reactQueryConfig';
import NiceModal from '@ebay/nice-modal-react';
import { Toaster } from '@/components/ui/toaster';
import { twMerge } from 'tailwind-merge';
import ExtensionStatusModal from '@/shared/components/ExtensionStatusModal';

export default function GlobalContext(props: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <PrimeReactProvider
        value={{
          ptOptions: {
            mergeSections: true,
            mergeProps: true,
            classNameMergeFunction: twMerge,
          },
        }}
      >
        <NiceModal.Provider>{props.children}</NiceModal.Provider>
        <ExtensionStatusModal />
        <Toaster />
      </PrimeReactProvider>
    </QueryClientProvider>
  );
}
