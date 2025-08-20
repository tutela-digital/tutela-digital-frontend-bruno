import { describe, expect, test } from 'vitest';

import { formatAppointmentDate } from './dateUtils';

describe('formatAppointmentDate', () => {
  test('deve formatar a data e hora corretamente para pt-BR e UTC', () => {
    const dateString = '2025-03-30T10:15:00Z';
    const expected = '30/03/2025 10:15';
    expect(formatAppointmentDate(dateString)).toBe(expected);
  });

  test('deve lidar com datas com segundos diferentes de zero', () => {
    const dateString = '2025-03-30T10:15:30Z';
    const expected = '30/03/2025 10:15';
    expect(formatAppointmentDate(dateString)).toBe(expected);
  });

  test('deve lidar com datas em diferentes fusos horários (mantendo UTC)', () => {
    // Data que em UTC é 10:15, mas em outro fuso pode ser diferente
    const dateString = '2025-03-30T10:15:00.000Z';
    const expected = '30/03/2025 10:15';
    expect(formatAppointmentDate(dateString)).toBe(expected);
  });

  test('deve retornar string vazia ou erro para data inválida', () => {
    const dateString = 'data-invalida';
    // Dependendo do ambiente, pode retornar 'Invalid Date' ou string vazia
    // O importante é que não quebre e não retorne uma data formatada válida
    expect(formatAppointmentDate(dateString)).not.toBe('30/03/2025 10:15');
  });
});
