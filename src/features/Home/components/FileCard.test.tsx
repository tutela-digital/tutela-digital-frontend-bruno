import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { FileResponse } from '../hooks/useGetFilesByUser';

import FileCard from './FileCard';

vi.mock('primereact/panel', () => ({
  Panel: ({
    children,
    header,
    footer,
    className,
  }: {
    children: any;
    header: any;
    footer: any;
    className?: string;
  }) => (
    <div className={className}>
      <div data-testid="panel-header">{header}</div>
      {children}
      <div data-testid="panel-footer">{footer}</div>
    </div>
  ),
}));
vi.mock('primereact/chip', () => ({
  Chip: ({ label }: { label: string }) => (
    <span data-testid="chip">{label}</span>
  ),
}));
vi.mock('./FileDetailsPopover', () => ({
  FileDetailsPopover: () => <div data-testid="popover">Popover</div>,
}));
vi.mock('../utils/fileHelpers', () => ({
  getStatusText: (status: string) => `Status: ${status}`,
}));

const mockFile: FileResponse = {
  id: '1234567890abcdef',
  name: 'documento.pdf',
  created_at: '2025-08-07T12:00:00Z',
  status: 'PROCESSED',
  extension: 'pdf',
  pre_signed_url: '',
  size: 1234,
  updated_at: '2025-08-07T12:00:00Z',
  user_id: 'user-1',
  tags: [],
};

describe('FileCard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve renderizar nome, data, status e id do arquivo', () => {
    render(<FileCard file={mockFile} />);
    // O header mostra os últimos 10 caracteres do id
    expect(screen.getByTestId('panel-header')).toHaveTextContent('7890abcdef');
    expect(screen.getByText(/documento.pdf/i)).toBeInTheDocument();
    expect(screen.getByText('07/08/2025')).toBeInTheDocument();
    expect(screen.getByText('Status: PROCESSED')).toBeInTheDocument();
  });

  test('deve renderizar o popover no footer', () => {
    render(<FileCard file={mockFile} />);
    expect(screen.getByTestId('panel-footer')).toContainElement(
      screen.getByTestId('popover')
    );
  });
});
