import { create } from 'zustand';

export interface TermsData {
  browser: string;
  so: string;
  latitude: number;
  longitude: number;
  checkbox_type: string;
}

interface TermsStore {
  termsAccepted: boolean;
  termsData?: TermsData[];
  acceptTerms: (termsData: TermsData[]) => void;
  resetTerms: () => void;
}

export const useTermsStore = create<TermsStore>(set => ({
  termsAccepted: false,
  termsData: [],
  acceptTerms: (termsData: TermsData[]) =>
    set({ termsAccepted: true, termsData: termsData }),
  resetTerms: () => set({ termsAccepted: false, termsData: [] }),
}));
