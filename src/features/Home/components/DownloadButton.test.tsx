import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { DownloadButton } from './DownloadButton';

describe('DownloadButton', () => {
  const onDownload = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve exibir o texto padrão e estar habilitado', () => {
    render(<DownloadButton onDownload={onDownload} isPending={false} />);
    const button = screen.getByRole('button', { name: /solicitar download/i });
    expect(button).toBeInTheDocument();
    expect(button).toBeEnabled();
    expect(button.querySelector('.pi-download')).toBeTruthy();
  });

  test('deve exibir loading e estar desabilitado quando isPending', () => {
    render(<DownloadButton onDownload={onDownload} isPending={true} />);
    const button = screen.getByRole('button', { name: /solicitando/i });
    expect(button).toBeDisabled();
    expect(button.querySelector('.pi-spinner')).toBeTruthy();
    expect(button.querySelector('.pi-spin')).toBeTruthy();
  });

  test('deve chamar onDownload ao clicar', async () => {
    render(<DownloadButton onDownload={onDownload} isPending={false} />);
    const button = screen.getByRole('button', { name: /solicitar download/i });
    await userEvent.click(button);
    expect(onDownload).toHaveBeenCalledTimes(1);
  });

  test('não deve chamar onDownload se desabilitado', async () => {
    render(<DownloadButton onDownload={onDownload} isPending={true} />);
    const button = screen.getByRole('button', { name: /solicitando/i });
    await userEvent.click(button);
    expect(onDownload).not.toHaveBeenCalled();
  });
});
