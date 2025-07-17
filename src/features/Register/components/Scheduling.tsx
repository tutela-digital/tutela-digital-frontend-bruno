import { useEffect, useMemo, useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { ptBR } from 'date-fns/locale';
import { ProgressSpinner } from 'primereact/progressspinner';
import { RadioButton } from 'primereact/radiobutton';
import { z } from 'zod';

import { useToast } from '@/shared/hooks/use-toast';

import { useScheduling } from '../hooks/useScheduling';
import { Step } from '../hooks/useWizard';

import 'react-day-picker/style.css';

const schedulingSchema = z.object({
  id: z.string({ message: 'Campo obrigatório' }),
});

export default function Scheduling() {
  const { toast } = useToast();
  const { data, isLoading, isError, schedule, isByScheduling } =
    useScheduling();
  const [selected, setSelected] = useState<Date>();
  const [time, setTime] = useState<string>();

  useEffect(() => {
    if (data && data.length > 0) {
      const today = new Date();
      today.setHours(0, 0, 0, 0); // zerando as horas para comparar apenas as datas

      // Verifica primeiro se há horários disponíveis para hoje
      const hasAvailableToday = data.some(item => {
        const itemDate = new Date(item.date_time_init);
        return (
          item.status === 'AVAILABLE' &&
          itemDate.toDateString() === today.toDateString()
        );
      });

      if (hasAvailableToday) {
        setSelected(today);
      } else {
        // Se não houver horários hoje, pega a próxima data disponível
        const firstAvailableDate = data
          .filter(
            item =>
              item.status === 'AVAILABLE' &&
              new Date(item.date_time_init) > today
          )
          .sort(
            (a, b) =>
              new Date(a.date_time_init).getTime() -
              new Date(b.date_time_init).getTime()
          )[0];

        if (firstAvailableDate) {
          setSelected(new Date(firstAvailableDate.date_time_init));
        }
      }
    }
  }, [data]);

  const availableDates = data
    ?.filter(item => item.status === 'AVAILABLE')
    .map(item => new Date(item.date_time_init));

  const filteredTimes = useMemo(
    () =>
      data
        ?.filter(item => {
          const initDate = new Date(item.date_time_init);
          return (
            item.status === 'AVAILABLE' &&
            selected &&
            initDate.toDateString() === selected.toDateString()
          );
        })
        .map(item => ({
          label: new Date(item.date_time_init).toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'UTC',
          }),
          value: item.id,
        }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    [selected, data]
  );

  const form = useForm<z.infer<typeof schedulingSchema>>({
    resolver: zodResolver(schedulingSchema),
  });

  useEffect(() => {
    if (isError) {
      toast({
        title: 'Erro ao caregar datas de agendamento',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    }
  }, [isError, toast]);

  if (isByScheduling || isLoading)
    return (
      <div className="flex justify-center items-center">
        <ProgressSpinner />
      </div>
    );

  return (
    <form
      className="w-full"
      id={Step.AGENDAMENTO}
      onSubmit={form.handleSubmit(val => {
        schedule(val);
      })}
    >
      <div className="flex flex-col gap-4 mt-0 justify-center items-center w-full">
        <p className="max-w-3xl text-center">
          Selecione uma data e horário para a sua reunião online com o cartório,
          você receberá os detalhes do agendamento via e-mail.
        </p>
        <div className="my-2 justify-center flex gap-4">
          <div className="">
            <label className="text-gray-600 font-bold">
              Selecione uma data:
            </label>
            <DayPicker
              modifiers={{
                available: availableDates,
                selected,
              }}
              modifiersStyles={{
                available: {
                  fontWeight: 'bold',
                  opacity: 1,
                },
              }}
              onDayClick={(date, motifier) => {
                if (motifier.available) {
                  setSelected(date);
                  setTime(undefined);
                }
              }}
              classNames={{
                day: 'opacity-50',
                selected: '!bg-primary !text-white font-bold',
              }}
              className="shadow-md p-4 border-2 my-2"
              locale={ptBR}
              styles={{
                selected: {
                  backgroundColor: '#825b3b',
                },
              }}
            />
          </div>
          <div className="">
            <label className="text-gray-600 font-bold">
              Selecione o horário:
            </label>
            <div className="relative w-full">
              <div
                className="shadow-md p-4 border-2 my-2 overflow-y-auto"
                style={{
                  height: 343,
                }}
              >
                <ul className="space-y-2">
                  {filteredTimes?.map((t, index) => (
                    <li
                      key={index}
                      className={`py-1 px-2 ${t.value === time ? 'bg-gray-200' : 'bg-gray-50'}`}
                    >
                      <label className="flex items-center cursor-pointer">
                        <RadioButton
                          inputId={t.value}
                          name="time"
                          value={t.value}
                          onChange={e => {
                            form.setValue('id', e.value);
                          }}
                          checked={form.watch('id') === t.value}
                        />
                        <span className="ml-2 text-gray-700 font-semibold select-none">
                          {t.label}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
