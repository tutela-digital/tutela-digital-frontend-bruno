import { Document, Page } from 'react-pdf';
import { useState } from 'react';

interface PDFViewerProps {
  url: string | undefined;
  onLoadSuccess: (numPages: number) => void;
}

export const PDFViewer: React.FC<PDFViewerProps> = ({ url, onLoadSuccess }) => {
  const [numPages, setNumPages] = useState<number>(0);

  const handleLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    onLoadSuccess(numPages);
  };

  return (
    <Document
      file={url}
      onLoadSuccess={handleLoadSuccess}
      className="h-full overflow-y-auto w-full flex flex-col items-center"
    >
      {Array.from(new Array(numPages), (_, index) => (
        <Page
          key={`page_${index + 1}`}
          pageNumber={index + 1}
          width={undefined}
          scale={1.5}
          className="max-w-full"
        />
      ))}
    </Document>
  );
};
