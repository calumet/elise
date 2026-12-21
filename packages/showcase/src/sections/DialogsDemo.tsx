import { openAlert } from "@calumet/elise-alerts";
import { Button } from "@calumet/elise-ui/button";
import { DateField } from "@calumet/elise-ui/date-field";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@calumet/elise-ui/dialog";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@calumet/elise-ui/drawer";
import { Field } from "@calumet/elise-ui/field";
import { Input } from "@calumet/elise-ui/input";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@calumet/elise-ui/sheet";
import { Textarea } from "@calumet/elise-ui/textarea";
import { useState } from "react";

const DialogsDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Modal completo: cabecera y pie fijos sobre banda tenue, cuerpo que se
          desplaza, y las acciones con la primaria al final de la fila. */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button>Modal completo</Button>
        </DialogTrigger>
        <DialogContent aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Nueva compañía</DialogTitle>
            <DialogDescription>
              Los campos marcados con asterisco son obligatorios
            </DialogDescription>
          </DialogHeader>

          <DialogBody className="flex flex-col gap-4">
            <Field label="Nombre" required>
              {(control) => <Input {...control} placeholder="Calumet S.A.S." />}
            </Field>
            <Field label="NIT" description="Sin dígito de verificación">
              {(control) => <Input {...control} placeholder="900123456" inputMode="numeric" />}
            </Field>
            <DateField label="Inicio del contrato" min="2026-01-01" />
            <Field label="Notas" description="Solo lo ve su equipo">
              {(control) => <Textarea {...control} rows={4} placeholder="Contexto del acuerdo…" />}
            </Field>
            <p className="text-sm text-muted-foreground">
              El cuerpo es lo único que se desplaza: baje aquí y verá que el título y las acciones
              se quedan donde están
            </p>
            <div
              className="h-40 rounded-md border border-dashed border-border"
              aria-hidden="true"
            />
          </DialogBody>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <Button onClick={() => setOpen(false)}>Crear compañía</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Modal corto</Button>
        </DialogTrigger>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>¿Descartar los cambios?</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <DialogDescription>Se perderá lo que haya escrito en el formulario</DialogDescription>
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Seguir editando</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button tone="danger">Descartar</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* El panel lateral comparte las tres zonas con el diálogo: cabecera y pie
          sobre banda tenue con su filete, cuerpo en blanco y desplazable. */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">Panel lateral</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Filtros del catálogo</SheetTitle>
            <SheetDescription>Se aplican al cerrar el panel</SheetDescription>
          </SheetHeader>

          <SheetBody className="flex flex-col gap-4">
            <Field label="Buscar por nombre">
              {(control) => <Input {...control} placeholder="Café…" />}
            </Field>
            <Field label="Proveedor">
              {(control) => <Input {...control} placeholder="Finca…" />}
            </Field>
            <p className="text-sm text-muted-foreground">
              El cuerpo es lo único que se desplaza: baje aquí y verá que el título y las acciones
              se quedan donde están
            </p>
            <div
              className="h-64 rounded-md border border-dashed border-border"
              aria-hidden="true"
            />
          </SheetBody>

          <SheetFooter>
            <SheetClose asChild>
              <Button variant="outline">Quitar filtros</Button>
            </SheetClose>
            <SheetClose asChild>
              <Button>Aplicar</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <Drawer>
        <DrawerTrigger asChild>
          <Button variant="outline">Hoja desde abajo</Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Compartir informe</DrawerTitle>
            <DrawerDescription>
              Arrástrela hacia abajo o toque fuera para cerrarla
            </DrawerDescription>
          </DrawerHeader>
          <DrawerBody className="flex flex-col gap-4">
            <Field label="Correo de quien lo recibe">
              {(control) => <Input {...control} type="email" placeholder="nombre@escuela.edu" />}
            </Field>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DrawerClose>
            <DrawerClose asChild>
              <Button>Enviar</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      <Button
        tone="success"
        onClick={() =>
          openAlert({
            variant: "confirm",
            title: "¿Eliminar el borrador?",
            description: "Se borra el borrador. No se puede deshacer.",
            confirmLabel: "Eliminar",
            cancelLabel: "Cancelar",
          })
        }
      >
        Pedir confirmación
      </Button>

      <Button
        onClick={() =>
          openAlert({
            variant: "info",
            title: "Información",
            description: "Esto es un ejemplo de alerta informativa",
          })
        }
      >
        Info
      </Button>

      <Button
        tone="warning"
        onClick={() =>
          openAlert({
            variant: "alert",
            title: "Alerta",
            description: "Revise este cambio antes de continuar",
          })
        }
      >
        Alerta
      </Button>

      <Button
        tone="danger"
        onClick={() =>
          openAlert({
            variant: "error",
            title: "No se pudo guardar",
            description: "Revise la conexión e inténtelo de nuevo",
          })
        }
      >
        Error
      </Button>

      <Button
        tone="success"
        onClick={() =>
          openAlert({
            variant: "success",
            title: "Guardado",
            description: "Los cambios ya están en el portal",
          })
        }
      >
        Éxito
      </Button>
    </div>
  );
};

export default DialogsDemo;
