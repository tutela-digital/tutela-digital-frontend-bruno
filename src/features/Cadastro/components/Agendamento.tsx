import { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { ptBR } from "date-fns/locale";
import Select from "../../../shared/components/Select";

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

  const [selected, setSelected] = useState<Date>();

  return (
    <div className="my-2 justify-center flex">
      <div className="flex gap-4 mt-0">
        <div className="flex-1">
          <label className="text-gray-600 font-bold">Selecione uma data</label>
          <DayPicker
            classNames={{
              selected: "text-white bg-primary rounded-md font-bold",
              today: "text-primary font-bold"
            }}
            className="shadow-md p-4 border-2 my-2"
            mode="single"
            selected={selected}
            onSelect={setSelected}
            locale={ptBR}
            styles={{
              selected: {
                backgroundColor: "#825b3b",
                color: "#fff"
              }
            }}
          />
        </div>
        <div className="flex-1">
          <label className="text-gray-600 font-bold">Selecione o horário</label>
          <Select options={timeOptions} className="rounded-md" defaultValue="" />
        </div>
      </div>
    </div>
  )
}
