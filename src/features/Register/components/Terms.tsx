import { pdfjs } from 'react-pdf';

import { Button } from 'primereact/button';
import { Message } from 'primereact/message';

import { useTermsAndConditions } from '../hooks/useTermsAndConditions';

import { PDFViewer } from './PDFViewer';
import { TermItem } from './TermItem';

import 'react-pdf/dist/esm/Page/TextLayer.css';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

export const Terms = ({ onAccept }: { onAccept?: () => void }) => {
  const {
    form,
    terms,
    pdfContainerRef,
    isFullyScrolled,
    isActionDenied,
    isSubmitDisabled,
    handleSubmit,
    handleCheckboxContainerClick,
  } = useTermsAndConditions(onAccept);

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

      <form onSubmit={handleSubmit}>
        <div className="w-fit mx-auto bg-white shadow-lg rounded-xl p-6 max-h-[30vh] overflow-y-auto">
          <div className="space-y-3">
            {terms?.accepteds.map((term, index) => (
              <TermItem
                key={index}
                control={form.control}
                index={index}
                label={term.accepted_label}
                isDisabled={!isFullyScrolled}
                onContainerClick={handleCheckboxContainerClick}
              />
            ))}
          </div>
          <div className="flex justify-center mt-6">
            <Button
              type="submit"
              disabled={isSubmitDisabled}
              className="w-auto primary-button"
              label="Li e aceito os termos"
            />
          </div>
        </div>
      </form>
    </div>
  );
};
