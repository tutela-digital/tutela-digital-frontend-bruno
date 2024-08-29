import { SubmitHandler, useForm } from "react-hook-form";
import { AiOutlineSafetyCertificate } from "react-icons/ai";
import { CiCloud } from "react-icons/ci";
import Button from "./components/Button";
import Input from "./components/Input";

type Inputs = {
  termos: boolean;
  email: string
}

export default function Login() {

  const {
    watch,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    reValidateMode: "onChange",
    defaultValues: {
      termos: false,
      email: ""
    }
  });

  const termos = watch("termos");

  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);

  return (
    <div className="flex items-center min-h-dvh">
      <div className="py-4 flex-initial w-6/12 justify-center flex">
        <img src="./start-page-image.png" alt="" className="w-8/12 h-auto" />
      </div>
      <div className="py-12 flex-initial w-6/12 justify-center flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-5">Acesse sua conta</h1>
        <Button
          title="Usando certificado digital"
          Icon={AiOutlineSafetyCertificate}
        />
        <Button
          title="Usando certificado digital em nuvem"
          Icon={CiCloud}
        />

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center">
          <h1 className="text-4xl font-bold mb-5 mt-5">Faça seu cadastro</h1>

          <Input
            placeholder="digite seu e-mail"
            {...register("email", {
              required: "E-mail é obrigatório",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Endereço de e-mail inválido",
              },
            })}
            type="text"
            className="mb-0 lowercase"
          />

          {
            errors.email?.message && (
              <p className="text-red-600 font-bold mb-5">{errors.email?.message}</p>
            )
          }

          <div className="flex items-center mb-4">
            <input
              id="default-checkbox"
              type="checkbox"
              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
              {...register("termos")}
            />
            <label htmlFor="default-checkbox" className="ms-2 text-lg font-medium text-black">Eu aceito os <strong> Termos de uso</strong></label>
          </div>

          <Button title="Criar conta" type="submit" className="justify-center" disabled={!termos} />
        </form>
      </div>
    </div>
  )
}
