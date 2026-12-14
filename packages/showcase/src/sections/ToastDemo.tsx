import { toast } from "@calumet/elise-toasts";
import { Button } from "@calumet/elise-ui/button";

const ToastDemo = () => {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        onClick={() =>
          toast({
            title: "Guardado",
            description: "Cambios sincronizados.",
            variant: "info",
            actionLabel: "Deshacer",
            action: () =>
              toast({
                title: "Cambios deshechos",
                description: "Volvió la versión anterior.",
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
            title: "Sesión por vencer",
            description: "Guarde lo que esté editando",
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
            title: "Éxito",
            description: "La operación finalizó correctamente.",
            variant: "success",
          })
        }
      >
        Toast éxito
      </Button>
    </div>
  );
};

export default ToastDemo;
