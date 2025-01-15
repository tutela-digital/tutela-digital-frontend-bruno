import { LoadingSpinner } from '@/components/spinner';
import useGetPlanos from '../hooks/useGetPlanos';
import useWizard, { Step } from '../hooks/useWizard';

const formatMoney = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
}).format;

export default function PlanoStep() {
  const { data: planos, isLoading } = useGetPlanos();

  const { gotToNextStep, setPlanoId, planoId, setPlano } = useWizard();

  if (isLoading)
    return (
      <div className="flex justify-center items-center">
        <LoadingSpinner size="large" color="accent" />
      </div>
    );

  return (
    <form
      id={Step.PLANO}
      onSubmit={e => {
        e.preventDefault();
        gotToNextStep();
      }}
    >
      <div className="my-10 flex w-5/6 mx-auto gap-6">
        {planos?.map(plano => (
          <div className="rounded-2xl shadow-xl border-2 p-4 flex-1">
            <label className="cursor-pointer flex flex-col">
              <input
                type="radio"
                name="plano"
                value={plano.id}
                checked={planoId === plano.id}
                onChange={e => {
                  if (e.target.checked) {
                    setPlanoId(plano.id);
                    setPlano(plano);
                  }
                }}
                required
                className="hidden peer"
              />
              <div
                className={`
              peer-checked:border-primary peer-checked:bg-primary
              peer-checked:text-white border-2 rounded-lg p-4 flex flex-col
              transition-colors duration-200 text-primary bg-white
            `}
              >
                <h1 className="text-2xl font-bold">{plano.name}</h1>
                <h1 className="text-2xl text-gray-500 font-bold">
                  {formatMoney(plano.amount)}
                </h1>
                <div className="border-y border-gray-100 my-4"></div>
              </div>
            </label>
          </div>
        ))}
      </div>
    </form>
  );
}
