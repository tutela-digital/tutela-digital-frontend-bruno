import { beforeEach, describe, expect, test, vi } from 'vitest';

import NiceModal from '@ebay/nice-modal-react';

import { showModalTerms } from './ModalTerms';

describe('ModalTerms', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('showModalTerms deve chamar NiceModal.show com ModalTerms', () => {
    // Arrange
    const showSpy = vi.spyOn(NiceModal, 'show').mockResolvedValue(undefined);

    // Act
    showModalTerms();

    // Assert
    expect(showSpy).toHaveBeenCalledWith(expect.any(Function));
  });

  test('showModalTerms deve retornar promise', () => {
    // Arrange
    vi.spyOn(NiceModal, 'show').mockResolvedValue(undefined);

    // Act
    const result = showModalTerms();

    // Assert
    expect(result).toBeInstanceOf(Promise);
  });
});
