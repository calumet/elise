/**
 * Raíz del modal. Guarda si está abierto, y admite `open` con `onOpenChange` para controlarlo desde afuera.
 *
 * @module
 */

import { X } from "@calumet/elise-icons";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as React from "react";

import { cn } from "@/lib/cn";
import {
  DIALOG_BODY,
  DIALOG_DESCRIPTION,
  DIALOG_FOOTER,
  DIALOG_HEADER,
  DIALOG_OVERLAY,
  DIALOG_PANEL,
  DIALOG_TITLE,
  DRAWER_BODY,
} from "@/lib/dialog-classes";
import { InDrawer } from "@/lib/drawer-layer";
import { useFocusReturn } from "@/lib/hooks/use-focus-return";
import { useElLabel } from "@/lib/i18n";

import { Drawer, DrawerContent, DrawerFooter, DrawerHeader } from "./drawer";
import { useThemeScope } from "./theme-scope";
import { useIsMobile } from "./use-mobile";

/** Raíz del modal. Guarda si está abierto, y admite `open` con `onOpenChange` para controlarlo desde afuera. En el teléfono se abre en un `Drawer`. */
export const Dialog: (
  props: React.ComponentProps<typeof DialogPrimitive.Root>,
) => React.JSX.Element = Drawer;
/** El control que abre el modal. */
export const DialogTrigger: typeof DialogPrimitive.Trigger = DialogPrimitive.Trigger;
/** Monta el modal al final del `body`, fuera del recorte de cualquier ancestro. */
export const DialogPortal: typeof DialogPrimitive.Portal = DialogPrimitive.Portal;
/** Cierra el modal. Envolvé con él cualquier botón del pie. */
export const DialogClose: typeof DialogPrimitive.Close = DialogPrimitive.Close;

/* El marco entero vive en constantes porque `AlertDialog` cuelga de otro
   primitivo de Radix: no puede reutilizar estos componentes, solo sus clases.
   Sin esto los dos se separan a la primera corrección, que es exactamente lo
   que había pasado: este acabó con tres bandas y relleno de 16 y el otro con
   una caja suelta de 24 y otro radio. */

export {
  DIALOG_BODY,
  DIALOG_DESCRIPTION,
  DIALOG_FOOTER,
  DIALOG_HEADER,
  DIALOG_OVERLAY,
  DIALOG_PANEL,
  DIALOG_TITLE,
} from "@/lib/dialog-classes";

/* Tres anchos y no más, para que dos diálogos seguidos no midan cada uno lo
   suyo. `md` es el de por defecto y el que sirve para casi
   todo; `sm` es para confirmar algo de una frase, donde 620px de ancho para dos
   botones se lee como si faltara contenido; `lg` para lo que lleva una tabla o
   un formulario de varias columnas dentro. */
/** Los tres anchos del panel, cada uno acotado al 90% del viewport. */
export const DIALOG_WIDTHS = {
  sm: "w-[min(90vw,380px)]",
  md: "w-[min(90vw,620px)]",
  lg: "w-[min(90vw,980px)]",
} as const;

const DIALOG_ALIGN = {
  center: undefined,
  top: "top-[min(10vh,6rem)] translate-y-0 max-h-[min(85vh,40rem)]",
} as const;

/** El velo que tapa la página detrás del modal. */
export const DialogOverlay: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>> &
    React.RefAttributes<React.ComponentRef<typeof DialogPrimitive.Overlay>>
> = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, style, ...props }, ref) => {
  const theme = useThemeScope();
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      style={{ ...theme.variables, ...style }}
      ref={ref}
      className={cn(theme.classes, DIALOG_OVERLAY, className)}
      {...props}
    />
  );
});
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

/** El panel del modal, con su cabecera, su cuerpo y su pie. `size` elige el ancho, y `align="top"` lo deja a una distancia fija del borde de arriba, para que un contenido que crece o encoge no lo mueva. */
export const DialogContent: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<
    React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
      showCloseButton?: boolean;
      size?: keyof typeof DIALOG_WIDTHS;
      align?: keyof typeof DIALOG_ALIGN;
    }
  > &
    React.RefAttributes<React.ComponentRef<typeof DialogPrimitive.Content>>
> = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    showCloseButton?: boolean;
    size?: keyof typeof DIALOG_WIDTHS;
    align?: keyof typeof DIALOG_ALIGN;
  }
>(
  (
    {
      className,
      style,
      children,
      showCloseButton = true,
      size = "md",
      align = "center",
      onOpenAutoFocus,
      onCloseAutoFocus,
      ...props
    },
    ref,
  ) => {
    const theme = useThemeScope();
    const focusReturn = useFocusReturn(onOpenAutoFocus, onCloseAutoFocus);
    const mobile = useIsMobile();

    const closeLabel = useElLabel("close");
    if (mobile)
      return (
        <DrawerContent
          ref={ref}
          className={className}
          style={style}
          onOpenAutoFocus={
            onOpenAutoFocus ??
            ((event) => {
              event.preventDefault();
              (event.currentTarget as HTMLElement).focus();
            })
          }
          onCloseAutoFocus={onCloseAutoFocus}
          {...props}
        >
          {children}
        </DrawerContent>
      );
    return (
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Content
          data-slot="dialog-content"
          style={{ ...theme.variables, ...style }}
          ref={ref}
          className={cn(
            theme.classes,
            DIALOG_PANEL,
            DIALOG_WIDTHS[size],
            DIALOG_ALIGN[align],
            className,
          )}
          {...props}
          {...focusReturn}
        >
          {showCloseButton ? (
            <DialogClose className="absolute top-2 right-2 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-[background-color,border-color,box-shadow,color] duration-(--duration-fast) ease-out hover:bg-state-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none">
              <X className="size-icon-md" aria-hidden />
              <span className="sr-only">{closeLabel}</span>
            </DialogClose>
          ) : null}
          {children}
        </DialogPrimitive.Content>
      </DialogPortal>
    );
  },
);
DialogContent.displayName = DialogPrimitive.Content.displayName;

/* Cabecera y pie van sobre una banda tenue y el cuerpo en blanco. Es lo que
   separa las tres zonas sin una regla por cada una, y hace que al desplazar un
   cuerpo largo el título y las acciones sigan leyéndose como marco y no como
   contenido que se fue quedando arriba. */
/** La cabecera fija: el título, la descripción y el botón de cerrar. En el teléfono se desplaza con el cuerpo. */
export const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element =>
  React.useContext(InDrawer) ? (
    <DrawerHeader className={className} {...props} />
  ) : (
    /* El `pe-12` es el hueco del aspa, que va posicionada encima. `AlertDialog`
     no lo lleva porque no tiene aspa: hay que responderlo. */
    <div data-slot="dialog-header" className={cn(DIALOG_HEADER, "pe-12", className)} {...props} />
  );

/**
 * El cuerpo del diálogo. Es lo único que se desplaza: la cabecera y el pie se
 * quedan fijos, así que con un formulario largo las acciones no hay que ir a
 * buscarlas al final. En el teléfono la cabecera se desplaza con él.
 */
export const DialogBody = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element => (
  <div
    data-slot="dialog-body"
    className={cn(DIALOG_BODY, React.useContext(InDrawer) && DRAWER_BODY, className)}
    {...props}
  />
);

/** El título del modal. Es lo que anuncia el lector de pantalla al abrirlo. */
export const DialogTitle: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>> &
    React.RefAttributes<React.ComponentRef<typeof DialogPrimitive.Title>>
> = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    data-slot="dialog-title"
    ref={ref}
    className={cn(DIALOG_TITLE, className)}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

/** La bajada del título, enlazada al panel por `aria-describedby`. */
export const DialogDescription: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>> &
    React.RefAttributes<React.ComponentRef<typeof DialogPrimitive.Description>>
> = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    data-slot="dialog-description"
    ref={ref}
    className={cn(DIALOG_DESCRIPTION, className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

/**
 * Pie con las acciones. La primaria va a la derecha del todo y las secundarias a
 * su izquierda, que es el orden en el que se lee una salida: primero las salidas
 * alternativas y al final la que continúa.
 *
 * En pantallas estrechas se apilan y la primaria queda arriba, porque ahí la
 * lectura es de arriba abajo y el final de la fila deja de significar «último».
 * En el teléfono el pie queda fijo abajo y las acciones van en una fila, a partes iguales.
 */
export const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element =>
  React.useContext(InDrawer) ? (
    <DrawerFooter className={className} {...props} />
  ) : (
    <div data-slot="dialog-footer" className={cn(DIALOG_FOOTER, className)} {...props} />
  );
