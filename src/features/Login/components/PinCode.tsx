import React, { ChangeEvent, KeyboardEvent, useRef } from 'react';
import usePinCode from '../hooks/usePinCode';

const PinInput: React.FC = () => {
  const { pin, setPin } = usePinCode();
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const { value } = e.target;
    if (/^\d$/.test(value)) { // Verifica se é um dígito
      setPin(index, value);
      if (inputsRef.current[index + 1]) {
        inputsRef.current[index + 1]?.focus(); // Move o foco para o próximo input
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace') {
      if (pin[index]) {
        setPin(index, ''); // Limpa o valor atual
      } else if (inputsRef.current[index - 1]) {
        inputsRef.current[index - 1]?.focus(); // Volta para o input anterior
      }
    }
  };

  return (
    <div className="flex space-x-2">
      {pin.map((digit, index) => (
        <input
          key={index}
          type="text"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          ref={(el) => (inputsRef.current[index] = el)}
          className="w-12 h-12 text-center text-2xl border rounded"
        />
      ))}
    </div>
  );
};

export default PinInput;
