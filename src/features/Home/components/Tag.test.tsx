import { SetStateAction } from 'react';

import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { render, screen } from '@/test/test-utils';

import Tag, { Tag as TagType } from './Tag';

// Mocks PrimeReact components
vi.mock('primereact/button', () => ({
  Button: ({
    onClick,
    disabled,
  }: {
    onClick: () => void;
    disabled: boolean;
  }) => <button data-testid="add-btn" onClick={onClick} disabled={disabled} />,
}));
vi.mock('primereact/chip', () => ({
  Chip: ({
    label,
    className,
    onClick,
  }: {
    label: string;
    className?: string;
    onClick?: () => void;
  }) => (
    <span data-testid="chip" className={className} onClick={onClick}>
      {label}
    </span>
  ),
}));
vi.mock('primereact/inputtext', () => ({
  InputText: ({
    value,
    onChange,
    disabled,
  }: {
    value: string;
    onChange: (e: { target: { value: string } }) => void;
    disabled: boolean;
  }) => (
    <input
      data-testid="input"
      value={value}
      onChange={onChange}
      disabled={disabled}
    />
  ),
}));
vi.mock('primereact/progressspinner', () => ({
  ProgressSpinner: () => <div data-testid="spinner">Carregando...</div>,
}));

// Mocks de hooks
vi.mock('@/features/Register/hooks/useAuth', () => ({
  __esModule: true,
  default: () => 'user-1',
}));
const mutateMock = vi.fn();
vi.mock('../hooks/useCreateTag', () => ({
  __esModule: true,
  default: () => ({ mutate: mutateMock, isPending: false }),
}));

const baseTags: TagType[] = [
  { id: '1', name: 'Importante', color: 'red', user_id: 'user-1' },
  { id: '2', name: 'Pessoal', color: 'blue', user_id: 'user-1' },
];

describe('Tag', () => {
  let selectedTags: string[];
  let setSelectedTags: (value: SetStateAction<string[]>) => void;

  beforeEach(() => {
    vi.clearAllMocks();
    selectedTags = [];
    setSelectedTags = (value: SetStateAction<string[]>) => {
      selectedTags = typeof value === 'function' ? value(selectedTags) : value;
    };
  });

  test('exibe mensagem de cadastro quando não há tags', () => {
    render(
      <Tag
        tags={[]}
        selectedTags={[]}
        setSelectedTags={setSelectedTags}
        isLoading={false}
      />
    );
    expect(
      screen.getByText(/cadastrar e selecionar ao menos uma categoria/i)
    ).toBeInTheDocument();
  });

  test('exibe mensagem de seleção quando há tags', () => {
    render(
      <Tag
        tags={baseTags}
        selectedTags={[]}
        setSelectedTags={setSelectedTags}
        isLoading={false}
      />
    );
    expect(
      screen.getByText(/selecionar ao menos uma categoria/i)
    ).toBeInTheDocument();
  });

  test('renderiza input, botão e chips das tags', () => {
    render(
      <Tag
        tags={baseTags}
        selectedTags={[]}
        setSelectedTags={setSelectedTags}
        isLoading={false}
      />
    );
    expect(screen.getByTestId('input')).toBeInTheDocument();
    expect(screen.getByTestId('add-btn')).toBeInTheDocument();
    expect(screen.getAllByTestId('chip')).toHaveLength(2);
    expect(screen.getByText('Importante')).toBeInTheDocument();
    expect(screen.getByText('Pessoal')).toBeInTheDocument();
  });

  test('chama setNewTag ao digitar no input', async () => {
    render(
      <Tag
        tags={baseTags}
        selectedTags={[]}
        setSelectedTags={setSelectedTags}
        isLoading={false}
      />
    );
    const user = userEvent.setup();
    const input = screen.getByTestId('input');
    await user.type(input, 'Nova');
    expect((input as HTMLInputElement).value).toBe('Nova');
  });

  test('chama mutate ao clicar em adicionar categoria', async () => {
    render(
      <Tag
        tags={baseTags}
        selectedTags={[]}
        setSelectedTags={setSelectedTags}
        isLoading={false}
      />
    );
    const user = userEvent.setup();
    const input = screen.getByTestId('input');
    await user.type(input, 'NovaTag');
    await user.click(screen.getByTestId('add-btn'));
    expect(mutateMock).toHaveBeenCalledWith({
      name: 'NovaTag',
      color: 'green',
      user_id: 'user-1',
    });
  });

  test('chama setSelectedTags ao clicar em chip', async () => {
    render(
      <Tag
        tags={baseTags}
        selectedTags={[]}
        setSelectedTags={setSelectedTags}
        isLoading={false}
      />
    );
    const user = userEvent.setup();
    await user.click(screen.getByText('Importante'));
    expect(selectedTags).toContain('1');
    await user.click(screen.getByText('Importante'));
    expect(selectedTags).not.toContain('1');
  });

  test('exibe spinner quando isLoading for true', () => {
    render(
      <Tag
        tags={baseTags}
        selectedTags={[]}
        setSelectedTags={setSelectedTags}
        isLoading={true}
      />
    );
    expect(screen.getByTestId('spinner')).toBeInTheDocument();
  });
});
