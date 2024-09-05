import useWizard, { steps } from "../hooks/useWizard";

export default function WizardMenu() {

  const { step, setStep } = useWizard();

  return (
    <ol className="items-center w-full space-y-4 sm:flex sm:space-x-8 sm:space-y-0 rtl:space-x-reverse justify-between">
      {
        steps.map(({ id, label, description, value }) => (
          <li
            key={id}
            onClick={() => setStep(value)}
            className={`flex items-center space-x-2.5 rtl:space-x-reverse cursor-pointer ${step === value
              ? "text-primary"
              : "text-gray-400"
              }`}
          >
            <span
              className={`flex items-center justify-center w-8 h-8 border rounded-full shrink-0 ${step === value
                ? "bg-primary text-white"
                : "border-gray-400"
                }`}
            >
              {id}
            </span>
            <span>
              <h3 className="font-medium leading-tight">{label}</h3>
              <p className="text-sm">{description}</p>
            </span>
          </li>
        ))
      }
    </ol>
  );
}
