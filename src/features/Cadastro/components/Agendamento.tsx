import schedulingApi from '@/services/schedulingApi';
import { useMutation, useQuery } from '@tanstack/react-query';
import { ptBR } from 'date-fns/locale';
import { useEffect, useMemo, useState } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import useWizard, { Step } from '../hooks/useWizard';
import useAuth from '../hooks/useAuth';
import { format } from 'date-fns';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormMessage,
} from '@/shared/components/Form';
import { useModal } from '@ebay/nice-modal-react';
import { LoadingSpinner } from '@/components/spinner';
import { useToast } from '@/hooks/use-toast';

const agendamentoSchema = z.object({
  id: z.string({ message: 'Campo obrigatório' }),
});

export default function Agendamento() {
  const { toast } = useToast();
  const token = useAuth(state => state.token);
  const step = useWizard(state => state.step);
  const userId = useWizard(state => state.userId);
  const { data, isLoading, isError } = useQuery({
    queryKey: ['agendamento'],
    queryFn: async () => {
      const res = await schedulingApi.get<
        {
          date_time_end: string;
          date_time_init: string;
          id: string;
          meeting_duration_minutes: number;
          status: string;
        }[]
      >('/availability', {
        params: {
          start_date: format(new Date(), 'dd/MM/yyyy'),
        },
        headers: {
          'user-id': userId,
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    },
    enabled: step === Step.AGENDAMENTO,
  });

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
    [selected]
  );

  const form = useForm<z.infer<typeof agendamentoSchema>>({
    resolver: zodResolver(agendamentoSchema),
  });

  const modal = useModal();
  const { mutate: agendar, isPending: isAgendando } = useMutation({
    mutationFn: async ({ id }: z.infer<typeof agendamentoSchema>) => {
      const selectedItem = data?.find(item => item.id === id)!;
      return schedulingApi.post(
        '/scheduler',
        {
          user_id: userId,
          available_dates_id: selectedItem,
        },
        {
          headers: {
            'user-id': userId,
            Authorization: `Bearer ${token}`,
          },
        }
      );
    },
    onSuccess: () => {
      modal.hide();
    },
    onError: () => {
      toast({
        title: 'Erro ao agendar',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    },
  });

  useEffect(() => {
    if (isError) {
      toast({
        title: 'Erro ao caregar datas de agendamento',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    }
  }, [isError]);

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
