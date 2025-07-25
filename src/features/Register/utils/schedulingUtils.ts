import { addHours, format } from 'date-fns';

/**
 * Gera a data de início para busca de slots (data atual)
 */
export function generateStartDate(): string {
  const date = new Date();
  return format(date, 'yyyy-MM-dd');
}

/**
 * Gera o horário de início para busca de slots (2 horas a partir de agora)
 */
export function generateStartHour(): string {
  const date = new Date();
  return format(addHours(date, 2), 'HH:mm');
}

/**
 * Gera os parâmetros de data e horário para a consulta de disponibilidade
 */
export function generateAvailabilityParams(): {
  start_date: string;
  start_hour: string;
} {
  return {
    start_date: generateStartDate(),
    start_hour: generateStartHour(),
  };
}
