import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { FileResponse } from '../hooks/useGetFilesByUser';

import Listing from './Listing';

// Mock DropzonePage e FilesList
vi.mock('@/features/Home/components/DropzonePage', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="dropzone-page">{children}</div>
  ),
}));
vi.mock('@/features/Home/components/FilesList', () => ({
  __esModule: true,
  default: ({
    files,
    isLoading,
  }: {
    files: FileResponse[];
    isLoading: boolean;
  }) => (
    <div data-testid="files-list">
      {isLoading ? 'Carregando...' : files.map(f => f.name).join(', ')}
    </div>
  ),
}));

const files: FileResponse[] = [
  {
    id: '1',
    name: 'Arquivo 1',
    size: 1000,
    status: 'PROCESSED',
    created_at: '2025-08-07T12:00:00Z',
    updated_at: '2025-08-07T12:00:00Z',
    extension: 'txt',
    pre_signed_url: '',
    user_id: 'user-1',
    tags: [],
  },
  {
    id: '2',
    name: 'Arquivo 2',
    size: 2000,
    status: 'CREATED',
    created_at: '2025-08-07T12:00:00Z',
    updated_at: '2025-08-07T12:00:00Z',
    extension: 'pdf',
    pre_signed_url: '',
    user_id: 'user-1',
    tags: [],
  },
];

describe('Listing', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve renderizar DropzonePage e FilesList com arquivos', () => {
    render(<Listing files={files} isLoading={false} />);
    expect(screen.getByTestId('dropzone-page')).toBeInTheDocument();
    expect(screen.getByTestId('files-list')).toHaveTextContent(
      'Arquivo 1, Arquivo 2'
    );
  });

  test('deve passar isLoading corretamente para FilesList', () => {
    render(<Listing files={files} isLoading={true} />);
    expect(screen.getByTestId('files-list')).toHaveTextContent('Carregando...');
  });
});
