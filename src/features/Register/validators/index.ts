export function isValidCPF(cpf: string): boolean {
  const cleanCPF = cpf.replace(/\D/g, '');

  if (cleanCPF.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cleanCPF)) return false;

  const cpfArray = cleanCPF.split('').map(Number);

  const calcFirstDigit = cpfArray
    .slice(0, 9)
    .reduce((acc, curr, i) => acc + curr * (10 - i), 0);
  const firstDigit = calcFirstDigit % 11 < 2 ? 0 : 11 - (calcFirstDigit % 11);

  if (firstDigit !== cpfArray[9]) return false;

  const calcSecondDigit = cpfArray
    .slice(0, 10)
    .reduce((acc, curr, i) => acc + curr * (11 - i), 0);
  const secondDigit =
    calcSecondDigit % 11 < 2 ? 0 : 11 - (calcSecondDigit % 11);

  return secondDigit === cpfArray[10];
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
