import schedulingApi from '@/services/schedulingApi';
import { useQuery } from '@tanstack/react-query';
import { ptBR } from 'date-fns/locale';
import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import useWizard, { Step } from '../hooks/useWizard';
import useAuth from '../hooks/useAuth';

const generateTimeOptions = () => {
  const options = [];
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 15) {
      const hour = h.toString().padStart(2, '0');
      const minute = m.toString().padStart(2, '0');
      const timeLabel = `${hour}:${minute}`;
      options.push({ value: timeLabel, label: timeLabel });
    }
  }

  return options;
};

const timeOptions = generateTimeOptions();

export default function Agendamento() {
  const token = useAuth(state => state.token);
  const step = useWizard(state => state.step);
  const userId = useWizard(state => state.userId);
  const {} = useQuery({
    queryKey: ['agendamento'],
    queryFn: async () => {
      const res = await schedulingApi.get('/availability', {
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

  return (
    <div className="my-2 justify-center flex">
      <div className="flex gap-4 mt-0 w-3/6">
        <div className="flex-1">
          <label className="text-gray-600 font-bold">Selecione uma data</label>
          <DayPicker
            classNames={{
              selected: 'text-white bg-primary rounded-md font-bold',
              today: 'text-primary font-bold',
            }}
            className="shadow-md p-4 border-2 my-2"
            mode="single"
            selected={selected}
            onSelect={setSelected}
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
          <label className="text-gray-600 font-bold">Selecione o horário</label>
          <div className="relative w-full">
            <div
              className="shadow-md p-4 border-2 my-2 overflow-y-auto"
              style={{
                height: 343,
              }}
            >
              <ul className="space-y-2">
                {timeOptions.map((t, index) => (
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
                          setTime(e.target.value);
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
        </div>
      </div>
    </div>
  );
}
