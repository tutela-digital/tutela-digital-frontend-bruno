import { useState } from 'react';
import Button from '../../Login/components/Button';
import useGetPlanos from '../hooks/useGetPlanos';

enum Plano {
  ANUAL = 'ANUAL',
  SEMESTRAL = 'SEMESTRAL',
  TRIMESTRAL = 'TRIMESTRAL',
}

export default function PlanoStep() {
  useGetPlanos();

  const [plano, setPlano] = useState<Plano | undefined>();

  return (
    <div className="my-10 flex w-5/6 mx-auto gap-6">
      <div className="rounded-2xl shadow-xl border-2 p-4 flex-1">
        <h1 className="text-2xl font-bold">Plano anual</h1>
        <h1 className="text-2xl text-gray-500 font-bold">R$ 250,00</h1>

        <p className="text-lg mt-5">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit.
        </p>

        <div className="border-y border-gray-100 my-4"></div>

        <Button
          title="Selecionar plano"
          onClick={() => {
            setPlano(Plano.ANUAL);
          }}
          className={`
            w-auto rounded-lg mx-auto uppercas border-primary border-2 ${
              plano === Plano.ANUAL
                ? 'bg-primary text-white'
                : 'bg-white text-primary'
            }
          `}
        />
      </div>
      <div className="rounded-2xl shadow-xl border-2 p-4 flex-1">
        <h1 className="text-2xl font-bold">Plano semestral</h1>
        <h1 className="text-2xl text-gray-500 font-bold">R$ 250,00</h1>

        <p className="text-lg mt-5">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit.
        </p>

        <div className="border-y border-gray-100 my-4"></div>

        <Button
          title="Selecionar plano"
          onClick={() => {
            setPlano(Plano.SEMESTRAL);
          }}
          className={`
            w-auto rounded-lg mx-auto uppercas border-primary border-2 ${
              plano === Plano.SEMESTRAL
                ? 'bg-primary text-white'
                : 'bg-white text-primary'
            }
          `}
        />
      </div>
      <div className="rounded-2xl shadow-xl border-2 p-4 flex-1">
        <h1 className="text-2xl font-bold">Plano trimestral</h1>
        <h1 className="text-2xl text-gray-500 font-bold">R$ 250,00</h1>

        <p className="text-lg mt-5">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit.
        </p>

        <div className="border-y border-gray-100 my-4"></div>

        <Button
          title="Selecionar plano"
          onClick={() => {
            setPlano(Plano.TRIMESTRAL);
          }}
          className={`
            w-auto rounded-lg mx-auto uppercas border-primary border-2 ${
              plano === Plano.TRIMESTRAL
                ? 'bg-primary text-white'
                : 'bg-white text-primary'
            }
          `}
        />
      </div>
    </div>
  );
}
