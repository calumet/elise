import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogBody,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@calumet/elise-ui/alert-dialog";
import { Button } from "@calumet/elise-ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@calumet/elise-ui/dropdown-menu";
import { useState } from "react";

const Confirmacion = () => (
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>¿Eliminar el archivo?</AlertDialogTitle>
    </AlertDialogHeader>
    <AlertDialogBody>
      <AlertDialogDescription>Se borra el archivo y no se puede deshacer</AlertDialogDescription>
    </AlertDialogBody>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancelar</AlertDialogCancel>
      <AlertDialogAction tone="danger">Eliminar</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
);

const AlertDialogStandalone = () => {
  const [open, setOpen] = useState(false);
  const [desdeMenu, setDesdeMenu] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger asChild>
          <Button tone="warning">Abrir alerta</Button>
        </AlertDialogTrigger>
        <Confirmacion />
      </AlertDialog>

      {/* El ítem se desmonta con el menú; al cerrar la alerta el foco vuelve a «Más acciones». */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Más acciones</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem tone="danger" onSelect={() => setDesdeMenu(true)}>
            Eliminar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialog open={desdeMenu} onOpenChange={setDesdeMenu}>
        <Confirmacion />
      </AlertDialog>
    </div>
  );
};

export default AlertDialogStandalone;
