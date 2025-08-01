import { DayPicker } from 'react-day-picker';
import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { ptBR } from 'date-fns/locale';
import { ProgressSpinner } from 'primereact/progressspinner';
import { RadioButton } from 'primereact/radiobutton';
import { z } from 'zod';

import { useScheduling } from '../hooks/useScheduling';
import { Step } from '../hooks/useWizard';

import 'react-day-picker/style.css';

const schedulingSchema = z.object({
  id: z.string({ message: 'Campo obrigatório' }),
});

export default function Scheduling() {
  const {
    isLoading,
    isByScheduling,
    schedule,
    selectedDate,
    availableDates,
    filteredTimes,
    handleDateSelect,
  } = useScheduling();

  const form = useForm<z.infer<typeof schedulingSchema>>({
    resolver: zodResolver(schedulingSchema),
  });

  if (isByScheduling || isLoading) {
    return (
      <div className="flex justify-center items-center">
        <ProgressSpinner />
      </div>
    );
  }

  return (
    <form
      className="w-full"
      id={Step.AGENDAMENTO}
      onSubmit={form.handleSubmit(schedule)}
    >
      <div className="flex flex-col gap-4 mt-0 justify-center items-center w-full">
        <p className="max-w-3xl text-center">
          Selecione uma data e horário para a sua reunião online com o cartório,
          você receberá os detalhes do agendamento via e-mail.
        </p>
        <div className="my-2 justify-center flex gap-4">
          <div>
            <label className="text-gray-600 font-bold">
              Selecione uma data:
            </label>
            <DayPicker
              modifiers={{ available: availableDates, selected: selectedDate }}
              modifiersStyles={{
                available: {
                  fontWeight: 'bold',
                  opacity: 1,
                },
              }}
              onDayClick={(date, motifier) => {
                if (motifier.available) {
                  handleDateSelect(date);
                  form.reset();
                }
              }}
              classNames={{
                day: 'opacity-50',
                selected: '!bg-primary !text-white font-bold',
              }}
              className="shadow-md p-4 border-2 my-2"
              locale={ptBR}
            />
          </div>
          <div>
            <label className="text-gray-600 font-bold">
              Selecione o horário:
            </label>
            <div
              className="shadow-md p-4 border-2 my-2 overflow-y-auto"
              style={{ height: 343 }}
            >
              <ul className="space-y-2">
                {filteredTimes?.map((t, index) => (
                  <li
                    key={index}
                    className={`py-1 px-2 ${
                      form.watch('id') === t.value ? 'bg-gray-200' : 'bg-gray-50'
                    }`}
                  >
                    <label className="flex items-center cursor-pointer">
                      <RadioButton
                        inputId={t.value}
                        name="time"
                        value={t.value}
                        onChange={e => form.setValue('id', e.value)}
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
    </form>
  );
}
