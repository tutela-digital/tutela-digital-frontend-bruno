import { ptBR } from 'date-fns/locale';
import { useEffect, useMemo, useState } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { Step } from '../hooks/useWizard';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormMessage,
} from '@/shared/components/Form';
import { LoadingSpinner } from '@/components/spinner';
import { useToast } from '@/shared/hooks/use-toast';
import { useAgendamento } from '../hooks/useAgendamento';

const agendamentoSchema = z.object({
  id: z.string({ message: 'Campo obrigatório' }),
});

export default function Agendamento() {
  const { toast } = useToast();
  const { data, isLoading, isError, agendar, isAgendando } = useAgendamento();
  const [selected, setSelected] = useState<Date>();
  const [time, setTime] = useState<string>();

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
          label: new Date(item.date_time_init).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          value: item.id,
        }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    [selected, data]
  );

  const form = useForm<z.infer<typeof agendamentoSchema>>({
    resolver: zodResolver(agendamentoSchema),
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

  if (isAgendando || isLoading)
    return (
      <div className="flex justify-center items-center">
        <LoadingSpinner size="large" color="accent" />
      </div>
    );

  return (
    <Form {...form}>
      <form
        className="w-full"
        id={Step.AGENDAMENTO}
        onSubmit={form.handleSubmit(val => {
          agendar(val);
        })}
      >
        <div className="flex gap-4 mt-0 justify-center w-full">
          <FormField
            control={form.control}
            name="id"
            render={({ field }) => {
              return (
                <FormControl>
                  <div className="my-2 justify-center flex gap-4">
                    <div className="flex-1">
                      <label className="text-gray-600 font-bold">
                        Selecione uma data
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
                          selected:
                            'text-white bg-primary rounded-md font-bold text-white',
                        }}
                        className="shadow-md p-4 border-2 my-2"
                        locale={ptBR}
                        styles={{
                          selected: {
                            backgroundColor: '#825b3b',
                            color: '#fff',
                          },
                        }}
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-gray-600 font-bold">
                        Selecione o horário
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
                                  <input
                                    type="radio"
                                    name="time"
                                    value={t.value}
                                    className="form-radio text-blue-600"
                                    onChange={e => {
                                      field.onChange(e.target.value);
                                    }}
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
                      <FormMessage />
                    </div>
                  </div>
                </FormControl>
              );
            }}
          />
        </div>
      </form>
    </Form>
  );
}
