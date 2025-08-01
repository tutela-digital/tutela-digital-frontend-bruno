import { useForm } from 'react-hook-form';

import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import { TermItem } from './TermItem';

// Mock do Checkbox do PrimeReact para evitar dependências visuais
vi.mock('primereact/checkbox', () => ({
  Checkbox: ({
    checked,
    onChange,
    disabled,
    inputId,
    className,
  }: {
    checked: boolean;
    onChange: (e: { checked: boolean }) => void;
    disabled: boolean;
    inputId: string;
    className?: string;
  }) => (
    <input
      type="checkbox"
      data-testid="checkbox"
      id={inputId}
      checked={checked}
      disabled={disabled}
      className={className}
      onChange={e => onChange && onChange({ checked: e.currentTarget.checked })}
    />
  ),
}));

describe('TermItem', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  function setup({
    value = false,
    isDisabled = false,
    label = 'Aceito os termos',
    onContainerClick = vi.fn(),
  } = {}) {
    const Wrapper = () => {
      const { control } = useForm({
        defaultValues: { termos: [{ value }] },
      });
      return (
        <TermItem
          control={control}
          index={0}
          label={label}
          isDisabled={isDisabled}
          onContainerClick={onContainerClick}
        />
      );
    };
    render(<Wrapper />);
    return { onContainerClick };
  }

  test('renderiza label e checkbox', () => {
    setup();
    expect(screen.getByLabelText(/aceito os termos/i)).toBeInTheDocument();
    expect(screen.getByTestId('checkbox')).toBeInTheDocument();
  });

  test('checkbox reflete valor inicial', () => {
    setup({ value: true });
    expect(screen.getByTestId('checkbox')).toBeChecked();
  });

  test('dispara onContainerClick ao clicar no container', async () => {
    const { onContainerClick } = setup();
    const user = userEvent.setup();
    const label = screen.getByLabelText(/aceito os termos/i);
    const container = label.closest('div');
    expect(container).not.toBeNull();
    if (container) {
      await user.click(container);
    }
    expect(onContainerClick).toHaveBeenCalled();
  });

  test('checkbox pode ser marcado/desmarcado', async () => {
    setup({ value: false });
    const user = userEvent.setup();
    const checkbox = screen.getByTestId('checkbox');
    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  test('checkbox fica desabilitado quando isDisabled=true', () => {
    setup({ isDisabled: true });
    expect(screen.getByTestId('checkbox')).toBeDisabled();
  });
});
