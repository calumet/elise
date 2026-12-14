import { toast } from "@calumet/elise-toasts";
import { Button } from "@calumet/elise-ui/button";
import { Field } from "@calumet/elise-ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@calumet/elise-ui/select";
import { BlockStack } from "@calumet/elise-ui/stack";

import { type Posicion, ponerPosicionToast, usePosicionToast } from "../toast-posicion";

const POSICIONES: [Posicion, string][] = [
  ["bottom-center", "Abajo al centro"],
  ["bottom-left", "Abajo a la izquierda"],
  ["bottom-right", "Abajo a la derecha"],
  ["top-left", "Arriba a la izquierda"],
  ["top-right", "Arriba a la derecha"],
];

const ToastDemo = () => {
  const posicion = usePosicionToast();
  return (
    <BlockStack gap={4}>
      <Field id="toast-posicion" label="Posición">
        {(props) => (
          <Select value={posicion} onValueChange={(v) => ponerPosicionToast(v as Posicion)}>
            <SelectTrigger {...props} className="w-60">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {POSICIONES.map(([valor, rotulo]) => (
                <SelectItem key={valor} value={valor}>
                  {rotulo}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </Field>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          onClick={() =>
            toast({
              title: "Guardado",
              description: "Los cambios ya se ven en la tienda",
              variant: "info",
              actionLabel: "Deshacer",
              action: () =>
                toast({
                  title: "Cambios deshechos",
                  description: "Volvió la versión anterior",
                  variant: "info",
                }),
            })
          }
        >
          Toast info
        </Button>

        <Button
          tone="warning"
          onClick={() =>
            toast({
              title: "Archivo grande",
              description: "Puede tardar en subir",
              variant: "alert",
            })
          }
        >
          Toast alerta
        </Button>

        <Button
          tone="danger"
          onClick={() =>
            toast({
              title: "Sin conexión",
              description: "Revise la red e inténtelo de nuevo",
              duration: 6000,
              variant: "error",
            })
          }
        >
          Toast error
        </Button>

        <Button
          tone="success"
          onClick={() =>
            toast({
              title: "Pedido enviado",
              description: "Le llegará un correo al cliente",
              variant: "success",
            })
          }
        >
          Toast éxito
        </Button>
      </div>
    </BlockStack>
  );
};

export default ToastDemo;
