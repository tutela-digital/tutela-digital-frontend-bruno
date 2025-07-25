export function isValidCPForCNPJ(document: string): boolean {
  const cleanDoc = document.replace(/\D/g, '');

  if (cleanDoc.length !== 11 && cleanDoc.length !== 14) return false;
  if (/^(\d)\1+$/.test(cleanDoc)) return false;

  const numbers = cleanDoc.split('').map(Number);

  if (cleanDoc.length === 11) {
    // Validação CPF
    const calcFirstDigit = numbers
      .slice(0, 9)
      .reduce((acc, curr, i) => acc + curr * (10 - i), 0);
    const firstDigit = calcFirstDigit % 11 < 2 ? 0 : 11 - (calcFirstDigit % 11);

    if (firstDigit !== numbers[9]) return false;

    const calcSecondDigit = numbers
      .slice(0, 10)
      .reduce((acc, curr, i) => acc + curr * (11 - i), 0);
    const secondDigit =
      calcSecondDigit % 11 < 2 ? 0 : 11 - (calcSecondDigit % 11);

    return secondDigit === numbers[10];
  } else {
    // Validação CNPJ
    const weightsCNPJ1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const weightsCNPJ2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

    const calcFirstDigit = numbers
      .slice(0, 12)
      .reduce((acc, curr, i) => acc + curr * weightsCNPJ1[i], 0);
    const firstDigit = calcFirstDigit % 11 < 2 ? 0 : 11 - (calcFirstDigit % 11);

    if (firstDigit !== numbers[12]) return false;

    const calcSecondDigit = numbers
      .slice(0, 13)
      .reduce((acc, curr, i) => acc + curr * weightsCNPJ2[i], 0);
    const secondDigit =
      calcSecondDigit % 11 < 2 ? 0 : 11 - (calcSecondDigit % 11);

    return secondDigit === numbers[13];
  }
}

export function isValidCreditCard(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, '').split('').map(Number);
  let sum = 0;
  let isEven = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = digits[i];

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

export function validatePlanSelection(planId?: string | number) {
  if (!planId) {
    return {
      valid: false,
      title: 'Selecione um plano',
      description: 'Por favor, selecione um plano para continuar',
    };
  }
  return { valid: true };
}
