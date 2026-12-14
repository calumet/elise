import { FormField, useZodForm, z } from "@calumet/elise-forms";
import { Button } from "@calumet/elise-ui/button";
import { Checkbox } from "@calumet/elise-ui/checkbox";
import { FormRow } from "@calumet/elise-ui/form";
import { Input } from "@calumet/elise-ui/input";
import { Textarea } from "@calumet/elise-ui/textarea";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(2, "Escriba su nombre"),
  email: z.email("Escriba el correo completo, como ada@elise.dev"),
  message: z.string().min(4, "Escriba el mensaje"),
  agree: z.boolean().refine((val) => val === true, { message: "Acepte los términos para enviar" }),
});

const ContactForm = () => {
  const [success, setSuccess] = useState<string | null>(null);

  const form = useZodForm(schema, {
    defaultValues: {
      name: "",
      email: "",
      message: "",
      agree: false,
    },
  });

  const onSubmit = form.handleSubmit(() => {
    setSuccess("Mensaje enviado");
  });

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="w-full max-w-lg space-y-4">
      <FormRow>
        <FormField form={form} name="name" label="Nombre" description="Su nombre completo">
          <Input placeholder="Ada Lovelace" />
        </FormField>
        <FormField form={form} name="email" label="Correo">
          <Input type="email" placeholder="ada@elise.dev" />
        </FormField>
      </FormRow>
      <FormField form={form} name="message" label="Mensaje" description="Detalle su solicitud">
        <Textarea placeholder="Cuente su idea" />
      </FormField>
      <FormField form={form} name="agree">
        {(field, { error }) => (
          <Checkbox
            label="Acepto los términos y políticas"
            checked={field.value}
            onCheckedChange={field.onChange}
            error={error}
          />
        )}
      </FormField>
      {success && <p className="text-sm text-success-subtle-foreground">{success}</p>}
      <Button type="submit" disabled={form.formState.isSubmitting}>
        Enviar
      </Button>
    </form>
  );
};

export default ContactForm;
