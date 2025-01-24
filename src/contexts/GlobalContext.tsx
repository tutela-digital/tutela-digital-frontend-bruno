import { QueryClientProvider } from '@tanstack/react-query';
import { PropsWithChildren } from 'react';
import queryClient from '../infra/reactQueryConfig';
import NiceModal from '@ebay/nice-modal-react';
import { Toaster } from '@/components/ui/toaster';

export default function GlobalContext(props: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <NiceModal.Provider>{props.children}</NiceModal.Provider>
      <Toaster />
    </QueryClientProvider>
  );
}
