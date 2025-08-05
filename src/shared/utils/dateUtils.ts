export const formatAppointmentDate = (dateString: string): string => {
  return new Date(dateString)
    .toLocaleString('pt-BR', { timeZone: 'UTC', hour12: false })
    .replace(/:\d{2}(?!.*:)/g, '').replace(/, /, ' ');
};
