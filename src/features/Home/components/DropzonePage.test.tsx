import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import * as ModalDropzoneModule from '@/features/Home/components/ModalDropzone';
import { render, screen } from '@/test/test-utils';

import DropzonePage from './DropzonePage';

vi.mock('@/features/Home/components/ModalDropzone', () => ({
  showModalDropzone: vi.fn(),
}));

describe('DropzonePage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve renderizar botão e children', () => {
    render(
      <DropzonePage>
        <div>Conteúdo de Teste</div>
      </DropzonePage>
    );
    expect(
      screen.getByRole('button', { name: /selecionar arquivo/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/conteúdo de teste/i)).toBeInTheDocument();
  });

  test('deve chamar showModalDropzone ao clicar no botão', async () => {
    render(<DropzonePage>child</DropzonePage>);
    const user = userEvent.setup();
    await user.click(
      screen.getByRole('button', { name: /selecionar arquivo/i })
    );
    expect(ModalDropzoneModule.showModalDropzone).toHaveBeenCalled();
  });
});
