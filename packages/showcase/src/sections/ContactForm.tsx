import { FormErrorSummary, FormField, useZodForm, z } from "@calumet/elise-forms";
import { Button } from "@calumet/elise-ui/button";
import { Checkbox } from "@calumet/elise-ui/checkbox";
import { FormRow } from "@calumet/elise-ui/form";
import { Input } from "@calumet/elise-ui/input";
import { RadioGroup, RadioGroupItem } from "@calumet/elise-ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@calumet/elise-ui/select";
import { Textarea } from "@calumet/elise-ui/textarea";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(2, "Escriba su nombre"),
  email: z.email("Escriba el correo completo, como ada@elise.dev"),
  topic: z.string().min(1, "Elija el tema"),
  channel: z.string().min(1, "Elija cómo prefiere la respuesta"),
  message: z.string().min(4, "Escriba el mensaje"),
  agree: z.boolean().refine((val) => val === true, { message: "Acepte los términos para enviar" }),
});

const ContactForm = () => {
  const [success, setSuccess] = useState<string | null>(null);

  const form = useZodForm(schema, {
    defaultValues: {
      name: "",
      email: "",
      topic: "",
      channel: "",
      message: "",
      agree: false,
    },
    shouldFocusError: false,
  });

  /* Un servidor de mentira: «ocupado» en el mensaje falla sin campo, y un correo
     de ejemplo.com lo rechaza en su campo. */
  const onSubmit = form.handleSubmit(async ({ email, message }) => {
    setSuccess(null);
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (message.includes("ocupado")) {
      form.setError("root", { message: "El servidor no respondió. Inténtelo de nuevo." });
    } else if (email.endsWith("@ejemplo.com")) {
      form.setError("email", { message: "Ese correo ya tiene una cuenta" });
    } else {
      setSuccess("Mensaje enviado");
    }
  });

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="w-full max-w-lg space-y-4">
      <FormErrorSummary form={form} rootTitle="No se envió" />
      <FormRow>
        <FormField form={form} name="name" label="Nombre" description="Su nombre completo">
          <Input placeholder="Ada Lovelace" />
        </FormField>
        <FormField form={form} name="email" label="Correo">
          <Input type="email" placeholder="ada@elise.dev" />
        </FormField>
      </FormRow>
      <FormField form={form} name="topic" label="Tema">
        {(field) => (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger
              id={field.id}
              aria-invalid={field["aria-invalid"]}
              aria-describedby={field["aria-describedby"]}
            >
              <SelectValue placeholder="Elegir tema" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="soporte">Soporte</SelectItem>
              <SelectItem value="ventas">Ventas</SelectItem>
            </SelectContent>
          </Select>
        )}
      </FormField>
      <FormField form={form} name="channel">
        {(field, { error }) => (
          <RadioGroup
            id={field.id}
            label="Cómo prefiere la respuesta"
            value={field.value}
            onValueChange={field.onChange}
            error={error}
          >
            <RadioGroupItem value="correo" label="Por correo" />
            <RadioGroupItem value="llamada" label="Con una llamada" />
          </RadioGroup>
        )}
      </FormField>
      <FormField form={form} name="message" label="Mensaje" description="Detalle su solicitud">
        <Textarea placeholder="Cuente su idea" />
      </FormField>
      <FormField form={form} name="agree">
        {(field, { error }) => (
          <Checkbox
            id={field.id}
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
