import { beforeEach, describe, expect, test } from 'vitest';

import { Plan } from '../types';

import {
  formatPeriod,
  formatPrice,
  formatTabLabel,
  generateWhatsAppMessage,
  getStorageSize,
  isRecommendedPlan,
} from './planFormatters';

describe('planFormatters', () => {
  const createPlan = (id: string, name: string, amount: number): Plan => ({
    id,
    name,
    interval: 'month',
    amount,
    installments: 1,
    trialPeriod: 0,
  });

  describe('formatPrice', () => {
    test('deve formatar preços em centavos para exibição em reais', () => {
      expect(formatPrice(1999)).toContain('19,99');
      expect(formatPrice(0)).toContain('0,00');
      expect(formatPrice(1000000)).toContain('10.000,00');
    });
  });

  describe('formatPeriod', () => {
    test('deve traduzir períodos em inglês para português', () => {
      expect(formatPeriod('month')).toBe('mês');
      expect(formatPeriod('year')).toBe('ano');
      expect(formatPeriod('semester')).toBe('6 meses');
    });

    test('deve manter período original se não reconhecer', () => {
      expect(formatPeriod('quarterly')).toBe('quarterly');
    });
  });

  describe('formatTabLabel', () => {
    test('deve converter intervalos para labels de abas', () => {
      expect(formatTabLabel('month')).toBe('Mensal');
      expect(formatTabLabel('year')).toBe('Anual');
      expect(formatTabLabel('semester')).toBe('Semestral');
    });
  });

  describe('getStorageSize', () => {
    test('deve extrair tamanho de armazenamento do nome do plano', () => {
      expect(getStorageSize('Plano 5GB')).toBe('5GB');
      expect(getStorageSize('Plano 100GB Pro')).toBe('100GB');
    });

    test('deve retornar nome completo se não houver tamanho', () => {
      expect(getStorageSize('Plano Básico')).toBe('Plano Básico');
    });
  });

  describe('isRecommendedPlan', () => {
    let plans: Plan[];

    beforeEach(() => {
      plans = [
        createPlan('1', 'Plano 1GB', 1000),
        createPlan('2', 'Plano 5GB', 2000),
        createPlan('3', 'Plano 10GB', 3000),
      ];
    });

    test('deve identificar plano recomendado (5GB ou do meio)', () => {
      // Comportamento: plano com "5gb" é sempre recomendado
      const planWith5gb = plans.find(p => p.name.toLowerCase().includes('5gb'));
      expect(isRecommendedPlan(planWith5gb!, plans)).toBe(true);
    });

    test('deve recomendar plano do meio quando não há 5GB', () => {
      const plansWithout5gb = [
        createPlan('1', 'Plano 1GB', 1000),
        createPlan('3', 'Plano 10GB', 3000),
      ]; // 2 planos sem 5GB

      const secondPlan = plansWithout5gb[1]; // O segundo plano (10GB)
      expect(isRecommendedPlan(secondPlan, plansWithout5gb)).toBe(true);
    });

    test('não deve recomendar nenhum plano se lista vazia', () => {
      expect(isRecommendedPlan(plans[0], [])).toBe(false);
    });
  });

  describe('generateWhatsAppMessage', () => {
    test('deve gerar mensagem codificada para WhatsApp', () => {
      const message = generateWhatsAppMessage();
      expect(message).toContain('Ol%C3%A1'); // "Olá" codificado
      expect(message).toContain('plano%20personalizado'); // "plano personalizado" codificado
    });
  });
});
