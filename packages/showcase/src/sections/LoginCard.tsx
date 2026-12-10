import { Button } from "@calumet/elise-ui/button";
import { Form, FormControl, FormField, FormLabel } from "@calumet/elise-ui/form";
import { Input } from "@calumet/elise-ui/input";
import { PasswordField } from "@calumet/elise-ui/password-field";
import { Separator } from "@calumet/elise-ui/separator";
import React, { useState } from "react";

const LoginCard = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Login simulado completado.");
  };

  return (
    <div className="w-full max-w-sm space-y-4 rounded-sm border border-border bg-card p-5 shadow-sm">
      <div>
        <h3 className="text-lg font-semibold tracking-tight">Iniciar sesión</h3>
        <p className="text-base text-muted-foreground">Demo de inputs con borde y PasswordField.</p>
      </div>
      <Form method="post" className="space-y-3" onSubmit={onSubmit}>
        <FormField name="email">
          <FormLabel>Email</FormLabel>
          <FormControl asChild>
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="demo@elise.dev"
            />
          </FormControl>
        </FormField>
        <FormField name="password">
          <FormLabel>Contraseña</FormLabel>
          <FormControl asChild>
            <PasswordField value={password} onChange={(e) => setPassword(e.target.value)} />
          </FormControl>
        </FormField>
        <Button type="submit" fullWidth>
          Entrar
        </Button>
      </Form>
      <Separator />
      <p className="text-sm text-muted-foreground">
        Esto es solo una demo visual. Integra tu lógica de auth favorita aquí.
      </p>
      {status && <p className="text-sm text-success-subtle-foreground">{status}</p>}
    </div>
  );
};

export default LoginCard;
