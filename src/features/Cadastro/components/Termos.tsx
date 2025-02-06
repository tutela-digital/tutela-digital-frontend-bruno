import { useForm } from 'react-hook-form';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../../../shared/components/Form';
import { Button } from '@/components/ui/button';
import { useState, useRef } from 'react';
import { pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';

import { useTermosStore } from '../stores/useTermosStore';
import useTermos from '../hooks/useTermos';
import useBrowser from '../hooks/useBrowser';
import { useScrollDetection } from '../hooks/useScrollDetection';
import { PDFViewer } from './PDFViewer';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

interface Termo {
  name: string;
  value: boolean;
}

interface TermosProps {
  termos: Termo[];
}

export const Termos = ({ onAccept }: { onAccept?: () => void }) => {
  const { data: termos } = useTermos();
  const { browserInfo } = useBrowser();
  const [numPages, setNumPages] = useState<number>(0);
  const pdfContainerRef = useRef<HTMLDivElement>(null);
  const isFullyScrolled = useScrollDetection(pdfContainerRef);

  const form = useForm<TermosProps>({
    mode: 'onBlur',
    criteriaMode: 'all',
  });

  const isAllChecked = () =>
    termos?.accepteds.every((_, index) => form.watch(`termos.${index}.value`));

  const { aceitarTermos } = useTermosStore();

  const onSubmit = () => {
    if (!isAllChecked()) return;

    const termosData = termos?.accepteds.map(term => ({
      browser: browserInfo?.browser || '',
      so: browserInfo?.os || '',
      latitude: browserInfo?.latitude || 0,
      longitude: browserInfo?.longitude || 0,
      checkbox_type: term.accepted_type,
    }));

    aceitarTermos(termosData!);
    onAccept?.();
  };

  return (
    <div className="w-[90%] max-w-7xl mx-auto h-[90vh] flex flex-col p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">Termos de Uso</h1>

      <div className="flex-1 mb-6 min-h-0" ref={pdfContainerRef}>
        <PDFViewer url={termos?.term_url} onLoadSuccess={setNumPages} />
      </div>

      {!isFullyScrolled && (
        <div className="text-sm text-gray-500 text-center mb-4">
          Role até o final do documento para habilitar os termos
        </div>
      )}

      <Form {...form}>
        <div className="w-fit mx-auto bg-white shadow-lg rounded-xl p-6 max-h-[30vh] overflow-y-auto">
          <div className="space-y-3">
            {termos?.accepteds.map((term, index) => (
              <FormField
                key={index}
                control={form.control}
                name={`termos.${index}.value`}
                render={({ field }) => (
                  <FormItem className="flex items-center gap-4 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors duration-200">
                    <div className="flex items-center justify-center gap-4 w-full px-4">
                      <FormControl>
                        <input
                          type="checkbox"
                          {...{ ...field, value: undefined }}
                          checked={field.value}
                          onChange={e => field.onChange(e.target.checked)}
                          disabled={!isFullyScrolled}
                          className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                      </FormControl>
                      <FormLabel className="text-gray-700 text-sm font-medium cursor-pointer m-0">
                        {term.accepted_label}
                      </FormLabel>
                    </div>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />
            ))}
          </div>
          <div className="flex justify-center mt-6">
            <Button
              type="submit"
              onClick={onSubmit}
              disabled={!isAllChecked()}
              className="text-center w-auto block py-1 border-primary bg-primary border-2 rounded-3xl"
            >
              Li e aceito os termos
            </Button>
          </div>
        </div>
      </Form>
    </div>
  );
};
