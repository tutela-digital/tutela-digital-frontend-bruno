import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

import { useTermsStore } from '../stores/useTermsStore';

import useBrowser from './useBrowser';
import { useScrollDetection } from './useScrollDetection';
import useTerms from './useTerms';

interface Term {
  name: string;
  value: boolean;
}

interface TermsProps {
  termos: Term[];
}

export function useTermsAndConditions(onAccept?: () => void) {
  const { data: terms } = useTerms();
  const { browserInfo } = useBrowser();
  const pdfContainerRef = useRef<HTMLDivElement>(null!);
  const isFullyScrolled = useScrollDetection(pdfContainerRef);

  const form = useForm<TermsProps>({
    mode: 'onBlur',
    criteriaMode: 'all',
  });

  const [isActionDenied, setIsActionDenied] = useState(false);

  const isAllChecked = () =>
    terms?.accepteds.every((_, index) => form.watch(`termos.${index}.value`));

  const { acceptTerms } = useTermsStore();

  const handleSubmit = form.handleSubmit(() => {
    if (!isAllChecked()) return;

    const termsData = terms?.accepteds.map(term => ({
      browser: browserInfo?.browser || '',
      so: browserInfo?.os || '',
      latitude: browserInfo?.latitude || 0,
      longitude: browserInfo?.longitude || 0,
      checkbox_type: term.accepted_type,
    }));

    acceptTerms(termsData!);
    onAccept?.();
  });

  const handleCheckboxContainerClick = () => {
    if (!isFullyScrolled) {
      setIsActionDenied(true);
    } else {
      setIsActionDenied(false);
    }
  };

  return {
    form,
    terms,
    pdfContainerRef,
    isFullyScrolled,
    isActionDenied,
    isSubmitDisabled: !isAllChecked(),
    handleSubmit,
    handleCheckboxContainerClick,
  };
}
