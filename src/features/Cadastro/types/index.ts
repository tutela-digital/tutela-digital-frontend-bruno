export interface Plan {
  id: string | number;
  name: string;
  amount: number;
  interval: string;
  installments: number;
  trialPeriod: number;
}

export interface Pagamento {
  customer: {
    name: string;
    email: string;
    cpf: string;
    phone: string;
    address: {
      street: string;
      number: string;
      complement?: string;
      zipCode: string;
      city: string;
      state: string;
      country: string;
    };
    userId: string;
  };
  plan: {
    name: string;
    amount: number;
    interval: string;
    installments: number;
    trialPeriod: number;
  };
  creditCard: {
    saveCard: boolean;
    cardNumber: string;
    holder: string;
    expirationDate: string;
    securityCode: string;
    userId: string;
  };
}

export interface Certificate {
  label: string;
  certificateData: string;
  expirationDate: string;
  validity: string;
}
