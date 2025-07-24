import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { pdfjs } from 'react-pdf';

import { Button } from 'primereact/button';
import { Checkbox } from 'primereact/checkbox';
import { Message } from 'primereact/message';

import useBrowser from '../hooks/useBrowser';
import { useScrollDetection } from '../hooks/useScrollDetection';
import useTerms from '../hooks/useTerms';
import { useTermsStore } from '../stores/useTermsStore';

import { PDFViewer } from './PDFViewer';

import 'react-pdf/dist/esm/Page/TextLayer.css';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

interface Term {
  name: string;
  value: boolean;
}

interface TermsProps {
  termos: Term[];
}

export const Terms = ({ onAccept }: { onAccept?: () => void }) => {
  const { data: terms } = useTerms();
  const { browserInfo } = useBrowser();
  const pdfContainerRef = useRef<HTMLDivElement>(null!);
  const isFullyScrolled = useScrollDetection(pdfContainerRef);

  const form = useForm<TermsProps>({
    mode: 'onBlur',
    criteriaMode: 'all',
  });

  const [isActionDenied, setIsActionDenied] = useState(false);
  const isAllChecked = () =>
    terms?.accepteds.every((_, index) => form.watch(`termos.${index}.value`));

  const { acceptTerms } = useTermsStore();

  const onSubmit = () => {
    if (!isAllChecked()) return;

    const termsData = terms?.accepteds.map(term => ({
      browser: browserInfo?.browser || '',
      so: browserInfo?.os || '',
      latitude: browserInfo?.latitude || 0,
      longitude: browserInfo?.longitude || 0,
      checkbox_type: term.accepted_type,
    }));

    acceptTerms(termsData!);
    onAccept?.();
  };

  return (
    <div className="w-[90%] max-w-7xl mx-auto h-[90vh] flex flex-col gap-4 p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">Termos de Uso</h1>

      <div className="flex-1 mb-6 min-h-0" ref={pdfContainerRef}>
        <PDFViewer url={terms?.term_url} />
      </div>

      {!isFullyScrolled && (
        <div className="flex justify-center">
          <Message
            severity={isActionDenied ? 'error' : 'info'}
            text="Role até o final do documento para habilitar os termos"
            className="max-w-lg"
          />
        </div>
      )}

      <form
        onSubmit={e => {
          e.preventDefault();
          onSubmit();
        }}
      >
        <div className="w-fit mx-auto bg-white shadow-lg rounded-xl p-6 max-h-[30vh] overflow-y-auto">
          <div className="space-y-3">
            {terms?.accepteds.map((term, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors duration-200"
              >
                <div
                  onClick={() =>
                    !isFullyScrolled
                      ? setIsActionDenied(true)
                      : setIsActionDenied(false)
                  }
                  className="flex items-center justify-center gap-4 w-full px-4"
                >
                  <Checkbox
                    inputId={`termo-${index}`}
                    checked={form.watch(`termos.${index}.value`)}
                    onChange={e =>
                      form.setValue(`termos.${index}.value`, e.checked || false)
                    }
                    disabled={!isFullyScrolled}
                    className="w-5 h-5"
                  />
                  <label
                    htmlFor={`termo-${index}`}
                    className="text-slate-700 text-sm font-medium cursor-pointer m-0"
                  >
                    {term.accepted_label}
                  </label>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-6">
            <Button
              type="submit"
              disabled={!isAllChecked()}
              className=" w-auto primary-button"
              label="Li e aceito os termos"
            />
          </div>
        </div>
      </form>
    </div>
  );
};
