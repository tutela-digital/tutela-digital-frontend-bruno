import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { Terms } from './Terms';

// Mock dependências externas
vi.mock('./PDFViewer', () => ({
  PDFViewer: ({ url }: { url: string }) => (
    <div data-testid="pdf-viewer">PDF: {url}</div>
  ),
}));
vi.mock('primereact/button', () => ({
  Button: (
    props: React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string }
  ) => <button {...props}>{props.label}</button>,
}));
vi.mock('primereact/message', () => ({
  Message: (props: { text: string }) => (
    <div data-testid="message">{props.text}</div>
  ),
}));
vi.mock('./TermItem', () => ({
  TermItem: ({
    label,
    onContainerClick,
  }: {
    label: string;
    onContainerClick: () => void;
  }) => (
    <div data-testid="term-item" onClick={onContainerClick}>
      <input type="checkbox" aria-label={label} />
      <label>{label}</label>
    </div>
  ),
}));

// Mock do hook useTermsAndConditions
const mockHandleSubmit = vi.fn(() => {});
const mockHandleCheckboxContainerClick = vi.fn();
const mockOnAccept = vi.fn();

const defaultTerms = {
  term_url: 'https://example.com/termo.pdf',
  accepteds: [
    { accepted_label: 'Aceito o termo 1', accepted_type: 'type1' },
    { accepted_label: 'Aceito o termo 2', accepted_type: 'type2' },
  ],
};

let isFullyScrolled = true;
const isActionDenied = false;
let isSubmitDisabled = false;

vi.mock('../hooks/useTermsAndConditions', () => ({
  useTermsAndConditions: () => ({
    form: { control: {} },
    terms: defaultTerms,
    pdfContainerRef: { current: null },
    isFullyScrolled,
    isActionDenied,
    isSubmitDisabled,
    handleSubmit: mockHandleSubmit,
    handleCheckboxContainerClick: mockHandleCheckboxContainerClick,
  }),
}));

describe('Terms', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renderiza título, PDF, termos e botão', () => {
    render(<Terms onAccept={mockOnAccept} />);
    expect(screen.getByText(/Termos de Uso/i)).toBeInTheDocument();
    expect(screen.getByTestId('pdf-viewer')).toHaveTextContent(
      'PDF: https://example.com/termo.pdf'
    );
    expect(screen.getByLabelText(/aceito o termo 1/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/aceito o termo 2/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /li e aceito os termos/i })
    ).toBeInTheDocument();
  });

  test('exibe mensagem de rolagem obrigatória quando não está totalmente rolado', () => {
    isFullyScrolled = false;
    isSubmitDisabled = true;
    render(<Terms onAccept={mockOnAccept} />);
    expect(screen.getByTestId('message')).toHaveTextContent(
      /role até o final do documento/i
    );
    isFullyScrolled = true;
    isSubmitDisabled = false;
  });

  test('chama handleCheckboxContainerClick ao clicar em um termo', async () => {
    render(<Terms onAccept={mockOnAccept} />);
    const user = userEvent.setup();
    const checkbox = screen.getByLabelText(/aceito o termo 1/i);
    await user.click(checkbox.closest('div')!);
    expect(mockHandleCheckboxContainerClick).toHaveBeenCalled();
  });

  test('chama handleSubmit ao submeter o formulário', async () => {
    render(<Terms onAccept={mockOnAccept} />);
    const user = userEvent.setup();
    const button = screen.getByRole('button', {
      name: /li e aceito os termos/i,
    });
    await user.click(button);
    expect(mockHandleSubmit).toHaveBeenCalled();
  });
});
