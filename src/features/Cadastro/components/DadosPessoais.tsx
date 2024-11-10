import { useForm } from "react-hook-form";
import Input from "../../Login/components/Input";
import { Form, FormControl, FormField } from "../../../shared/components/Form";
import { z } from "zod";

const formSchema = z.object({
  name: z.string(),
  cpf_cnpj: z.string(),
  phone: z.string(),
  birth_date: z.string(),
});

function DadosPessoais() {
  const form = useForm({
    resolver: zodResolver(formSchema),
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
  }

  return (
    <Form {...form}>
      <form
        className="my-10 w-5/6 mx-auto"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="flex gap-4 mb-4">
          <FormField
            control={form.control}
            name="nome"
            render={() => {
              return <FormControl></FormControl>;
            }}
          />
          <div className="flex-1">
            <label className="text-gray-600 font-bold">Nome</label>
            <Input
              placeholder="Nome completo"
              type="text"
              className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
            />
          </div>
          <div className="flex-1">
            <label className="text-gray-600 font-bold">CPF</label>
            <Input
              placeholder="123.456.789-10"
              mask="999.999.999-99"
              type="text"
              className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
            />
          </div>
        </div>

        <div className="flex gap-4 mt-4">
          <div className="flex-1">
            <label className="text-gray-600 font-bold">Data nascimento</label>
            <Input
              placeholder="DD/MM/AAAA"
              mask="99/99/9999"
              type="text"
              className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
            />
          </div>
          <div className="flex-1">
            <label className="text-gray-600 font-bold">
              Celular (WhatsApp)
            </label>
            <Input
              mask="(99) 9 9999-9999"
              placeholder="(99) 9 9999-9999"
              type="text"
              className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
            />
          </div>
        </div>
      </form>
    </Form>
  );
}

export default DadosPessoais;
function zodResolver(
  formSchema: z.ZodObject<
    {
      name: z.ZodString;
      cpf_cnpj: z.ZodString;
      phone: z.ZodString;
      birth_date: z.ZodString;
    },
    "strip",
    z.ZodTypeAny,
    { name: string; cpf_cnpj: string; phone: string; birth_date: string },
    { name: string; cpf_cnpj: string; phone: string; birth_date: string }
  >
):
  | import("react-hook-form").Resolver<
      import("react-hook-form").FieldValues,
      any
    >
  | undefined {
  throw new Error("Function not implemented.");
}
