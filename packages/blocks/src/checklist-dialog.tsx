/**
 * Elegir con {@link ChecklistPicker} dentro de un diálogo que aplica o cancela:
 * cada apertura parte de lo aplicado, y lo marcado no sale hasta aplicar. En el
 * teléfono el diálogo es una hoja desde abajo.
 *
 * @module
 */

import { Button } from "@calumet/elise-ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@calumet/elise-ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@calumet/elise-ui/drawer";
import { useIsMobile } from "@calumet/elise-ui/use-mobile";
import * as React from "react";

import { ChecklistPicker, type ChecklistPickerProps } from "./checklist-picker";
import { useElLabel } from "./lib/i18n";

/** Props de {@link ChecklistDialog}. */
export type ChecklistDialogProps = Omit<ChecklistPickerProps, "selected" | "onToggle"> & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;

  /** Lo aplicado. Cada apertura parte de aquí. */
  selected: ReadonlySet<string>;

  /** Recibe el conjunto entero al aplicar; el diálogo se cierra solo. */
  onApply: (ids: ReadonlySet<string>) => void;

  applyLabel?: string;
  cancelLabel?: string;
};

const DIALOG_PARTS = {
  Header: DialogHeader,
  Title: DialogTitle,
  Description: DialogDescription,
  Footer: DialogFooter,
  Close: DialogClose,
};

const DRAWER_PARTS = {
  Header: DrawerHeader,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Footer: DrawerFooter,
  Close: DrawerClose,
};

/**
 * Elegir con {@link ChecklistPicker} dentro de un diálogo con Aplicar y Cancelar.
 *
 * El borrador vive dentro y se descarta al cerrar sin aplicar. Los textos por
 * defecto salen del namespace `ui` de `elise-i18n`. En el teléfono se abre como
 * hoja desde abajo.
 */
export function ChecklistDialog({
  open,
  onOpenChange,
  ...props
}: ChecklistDialogProps): React.JSX.Element {
  const mobile = useIsMobile();
  const describedBy = !props.description && { "aria-describedby": undefined };

  if (mobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent
          {...describedBy}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            (event.currentTarget as HTMLElement).focus();
          }}
        >
          <ChecklistDialogBody parts={DRAWER_PARTS} {...props} />
        </DrawerContent>
      </Drawer>
    );
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md" {...describedBy}>
        <ChecklistDialogBody parts={DIALOG_PARTS} {...props} />
      </DialogContent>
    </Dialog>
  );
}

function ChecklistDialogBody({
  parts: { Header, Title, Description, Footer, Close },
  title,
  description,
  selected,
  onApply,
  applyLabel,
  cancelLabel,
  ...picker
}: Omit<ChecklistDialogProps, "open" | "onOpenChange"> & {
  parts: typeof DIALOG_PARTS | typeof DRAWER_PARTS;
}): React.JSX.Element {
  const defaultApply = useElLabel("checklistDialogApply");
  const defaultCancel = useElLabel("checklistDialogCancel");
  const [draft, setDraft] = React.useState(selected);

  return (
    <>
      <Header>
        <Title>{title}</Title>
        {description && <Description>{description}</Description>}
      </Header>
      <ChecklistPicker
        {...picker}
        selected={draft}
        onToggle={(id, checked) =>
          setDraft((prev) => {
            const next = new Set(prev);
            if (checked) next.add(id);
            else next.delete(id);
            return next;
          })
        }
      />
      <Footer>
        <Close asChild>
          <Button variant="outline">{cancelLabel ?? defaultCancel}</Button>
        </Close>
        <Close asChild>
          <Button onClick={() => onApply(draft)}>{applyLabel ?? defaultApply}</Button>
        </Close>
      </Footer>
    </>
  );
}
