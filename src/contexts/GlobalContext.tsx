import { PropsWithChildren } from 'react';

import NiceModal from '@ebay/nice-modal-react';
import { QueryClientProvider } from '@tanstack/react-query';
import { PrimeReactProvider } from 'primereact/api';
import { twMerge } from 'tailwind-merge';

import { Toaster } from '@/components/ui/toaster';
import ExtensionStatusModal from '@/shared/components/ExtensionStatusModal';

import queryClient from '../infra/reactQueryConfig';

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
