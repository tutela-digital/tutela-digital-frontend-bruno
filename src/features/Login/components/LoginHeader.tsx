import { FaShieldAlt } from 'react-icons/fa';

export function LoginHeader() {
  return (
    <div className="h-16 bg-primary w-full flex justify-start items-center px-10">
      <FaShieldAlt fontSize={30} color="#fff" />
      <h1 className="text-2xl font-bold ml-4 text-white">Tutela Digital</h1>
    </div>
  );
}
