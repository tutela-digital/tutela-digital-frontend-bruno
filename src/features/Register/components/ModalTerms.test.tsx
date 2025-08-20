// ✅ Imports corretos para Vitest
import NiceModal from '@ebay/nice-modal-react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { showModalTerms } from './ModalTerms';

// ✅ Estrutura AAA + Reset entre testes
describe('ModalTerms', () => {
  beforeEach(() => {
    vi.clearAllMocks(); // Reset mocks entre testes
  });

  test('deve chamar NiceModal.show com ModalTerms quando showModalTerms é executado', () => {
    // Arrange
    const showSpy = vi.spyOn(NiceModal, 'show').mockResolvedValue(undefined);

    // Act
    showModalTerms();

    // Assert
    expect(showSpy).toHaveBeenCalledWith(expect.any(Function));
  });

  test('deve retornar promise quando showModalTerms é chamado', () => {
    // Arrange
    vi.spyOn(NiceModal, 'show').mockResolvedValue(undefined);

    // Act
    const result = showModalTerms();

    // Assert
    expect(result).toBeInstanceOf(Promise);
  });
});
