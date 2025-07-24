import { useState } from 'react';
import { Document, Page } from 'react-pdf';

interface PDFViewerProps {
  url: string | undefined;
}

export const PDFViewer: React.FC<PDFViewerProps> = ({ url }) => {
  const [numPages, setNumPages] = useState<number>(0);

  const handleLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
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
