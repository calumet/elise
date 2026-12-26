/**
 * Marco de aplicación: cabecera fija arriba, navegación a un lado y el área
 * donde entra cada pantalla.
 *
 * El cajón y su velo cuelgan de la fila de contenido y no de la ventana, de modo
 * que la cabecera sigue a la vista y alcanzable mientras la navegación está
 * abierta. Por eso el cajón no es un `Sheet`, que es de posición fija.
 *
 * ```tsx
 * <AppShell>
 *   <AppShellHeader>…</AppShellHeader>
 *   <AppShellNav>
 *     <AppShellNavSection title="Gestión">
 *       <AppShellNavItem href="/alumnos" active>Alumnos</AppShellNavItem>
 *     </AppShellNavSection>
 *   </AppShellNav>
 *   <AppShellMain>{children}</AppShellMain>
 * </AppShell>
 * ```
 *
 * @module
 */

import * as React from "react";

import { cn } from "@/lib/cn";
import { useIsMobile } from "@/lib/hooks/use-mobile";
import { useElLabel } from "@/lib/i18n";
import { SIDEBAR_SURFACE } from "@/lib/surface";

import { Badge } from "./badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { Kbd } from "./kbd";
import { SaveBarFrame, type SaveBarProps } from "./save-bar-frame";
import { UserMenu, type UserMenuProps } from "./user-menu";

/* Los iconos propios de la barra se dibujan aquí y no se toman del catálogo,
   igual que el de plegar y el caret de sección: son parte del chasis, no
   contenido que quien la use elija, y así el marco no arrastra una dependencia
   de iconos para tres trazos. */
const Magnifier = () => (
  <svg viewBox="0 0 16 16" className="size-icon-md shrink-0" aria-hidden="true" focusable="false">
    <circle cx="7" cy="7" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10.2 10.2L13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/* ------------------------------------------------------------------ *
 * Marco
 * ------------------------------------------------------------------ */

type AppShellContextValue = {
  drawerOpen: boolean;
  setDrawerOpen: (isOpen: boolean) => void;

  /** Por debajo del breakpoint, que es donde el cajón existe. */
  isMobile: boolean;

  /** Hay una `AppShellNav` montada. Un marco de un solo registro puede no tenerla. */
  hasNav: boolean;
  registerNav: () => () => void;
};

const AppShellContext = React.createContext<AppShellContextValue | null>(null);

/* La barra de guardado la declara la pantalla y la pinta la cabecera. El
   setter va en su propio contexto: si compartiera el del valor, quien registra
   la barra se volvería a pintar con cada registro y no pararía nunca. */
const SaveBarContext = React.createContext<AppShellSaveBarProps | null>(null);
const SetSaveBarContext = React.createContext<((bar: AppShellSaveBarProps | null) => void) | null>(
  null,
);
const HasSearchContext = React.createContext<{
  hasSearch: boolean;
  registerSearch: () => () => void;
} | null>(null);

const useAppShell = (part: string) => {
  const ctx = React.useContext(AppShellContext);
  if (!ctx) throw new Error(`<${part}> debe usarse dentro de <AppShell>`);
  return ctx;
};

/** Props de {@link AppShell}. */
export type AppShellProps = React.ComponentProps<"div"> & {
  /** Cajón de navegación abierto, en el ancho donde la barra se oculta. */
  navOpen?: boolean;
  defaultNavOpen?: boolean;
  onNavOpenChange?: (open: boolean) => void;
};

/**
 * Marco de aplicación: cabecera fija arriba, navegación a un lado y el área
 * donde entra cada pantalla.
 *
 * El cajón y su velo cuelgan de la fila de contenido y no de la ventana, de modo
 * que la cabecera sigue a la vista y alcanzable mientras la navegación está
 * abierta. Por eso el cajón no es un `Sheet`, que es de posición fija.
 *
 * ```tsx
 * <AppShell>
 *   <AppShellHeader>…</AppShellHeader>
 *   <AppShellNav>
 *     <AppShellNavSection title="Gestión">
 *       <AppShellNavItem href="/alumnos" active>Alumnos</AppShellNavItem>
 *     </AppShellNavSection>
 *   </AppShellNav>
 *   <AppShellMain>{children}</AppShellMain>
 * </AppShell>
 * ```
 */
function AppShell({
  className,
  navOpen,
  defaultNavOpen = false,
  onNavOpenChange,
  children,
  ...props
}: AppShellProps): React.JSX.Element {
  const [internal, setInternal] = React.useState(defaultNavOpen);
  const controlled = navOpen !== undefined;
  const isMobile = useIsMobile();

  /* El cajón solo existe por debajo del breakpoint. Por encima se cierra en el
     propio render, que es donde React admite ajustar el estado de uno mismo, y
     además se deriva del ancho: así el overlay no existe en escritorio ni
     siquiera montando ya ancho, que antes dejaba el contenido tapado e inerte. */
  if (!isMobile && internal) setInternal(false);
  const isOpen = (controlled ? navOpen : internal) === true && isMobile;

  const setDrawerOpen = React.useCallback(
    (next: boolean) => {
      if (!controlled) setInternal(next);
      onNavOpenChange?.(next);
    },
    [controlled, onNavOpenChange],
  );

  React.useEffect(() => {
    if (!isOpen) return;
    const onType = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onType);
    return () => document.removeEventListener("keydown", onType);
  }, [isOpen, setDrawerOpen]);

  const [mountedNavs, setMountedNavs] = React.useState(0);
  const registerNav = React.useCallback(() => {
    setMountedNavs((n) => n + 1);
    return () => setMountedNavs((n) => n - 1);
  }, []);

  const [saveBar, setSaveBar] = React.useState<AppShellSaveBarProps | null>(null);
  const [mountedSearches, setMountedSearches] = React.useState(0);
  const registerSearch = React.useCallback(() => {
    setMountedSearches((n) => n + 1);
    return () => setMountedSearches((n) => n - 1);
  }, []);
  const search = React.useMemo(
    () => ({ hasSearch: mountedSearches > 0, registerSearch }),
    [mountedSearches, registerSearch],
  );

  const ctx = React.useMemo(
    () => ({
      drawerOpen: isOpen,
      setDrawerOpen,
      isMobile,
      hasNav: mountedNavs > 0,
      registerNav,
    }),
    [isOpen, setDrawerOpen, isMobile, mountedNavs, registerNav],
  );

  return (
    <AppShellContext.Provider value={ctx}>
      <SetSaveBarContext.Provider value={setSaveBar}>
        <SaveBarContext.Provider value={saveBar}>
          <HasSearchContext.Provider value={search}>
            <div
              data-slot="app-shell"
              /* Rejilla, y cada parte dice en qué celda cae. Con una fila de contenido
           como nodo, el marco tenía que reconocer a la cabecera para dejarla
           fuera de ella, y envuelta en un componente propio caía dentro.

           Por debajo del breakpoint la pista de la navegación mide cero, de modo
           que el cajón se monta encima del contenido en vez de correrlo. */
              className={cn(
                "group/shell grid h-svh grid-rows-[auto_minmax(0,1fr)] overflow-hidden bg-background text-foreground",
                "grid-cols-[0_minmax(0,1fr)] md:grid-cols-[auto_minmax(0,1fr)]",
                className,
              )}
              {...props}
            >
              {children}
            </div>
          </HasSearchContext.Provider>
        </SaveBarContext.Provider>
      </SetSaveBarContext.Provider>
    </AppShellContext.Provider>
  );
}

/** Props de {@link AppShellHeader}. */
export type AppShellHeaderProps = React.ComponentProps<"header">;

/**
 * Barra superior. Queda fuera del área que el cajón cubre, a propósito.
 *
 * Va en oscuro, y no pintada de negro: `data-theme="dark"` redefine los tokens
 * sobre el propio elemento, así que dentro de la cabecera `bg-background` es el
 * fondo oscuro, `text-foreground` el texto claro y `bg-card` las superficies que
 * se levantan de él. Es una isla con su tema, no un color suelto, y por eso
 * sigue funcionando cuando la aplicación entera se pone en oscuro: allí la
 * cabecera ya estaba en oscuro y no cambia nada.
 *
 * Sin filete inferior: con este contraste la línea sobra, y en oscuro sobre
 * oscuro solo ensucia el borde.
 *
 * Es una rejilla de tres columnas y cada banda dice en cuál cae, así que el
 * orden en que se escriban da igual y cada una puede salir envuelta en un
 * componente propio. Antes era una fila vacía y cada pantalla se inventaba la
 * rejilla, el buscador y la ficha de usuario; a la segunda pantalla ya no se
 * parecían.
 *
 * Las dos bandas de los lados valen `1fr`, de modo que miden lo mismo y el
 * buscador queda centrado en la ventana aunque el nombre crezca. Con el
 * buscador simplemente estirado, su centro se movería con lo que haya a los
 * costados.
 *
 * El botón del cajón va suelto y no dentro de la marca: la marca se esconde por
 * debajo del breakpoint, que es justo donde el cajón existe.
 *
 * ```tsx
 * <AppShellHeader>
 *   <AppShellNavToggle />
 *   <AppShellHeaderBrand>
 *     <Text size="lg" weight="bold">Calumet</Text>
 *   </AppShellHeaderBrand>
 *   <AppShellHeaderSearch shortcut={["Ctrl", "K"]} onClick={abrirBuscador}>
 *     Buscar
 *   </AppShellHeaderSearch>
 *   <AppShellHeaderActions>
 *     <AppShellHeaderAction label="Notificaciones" icon={<Campana />} onClick={…} />
 *     <AppShellUserMenu name="Juan Lipez">…</AppShellUserMenu>
 *   </AppShellHeaderActions>
 * </AppShellHeader>
 * ```
 */
function AppShellHeader({ className, children, ...props }: AppShellHeaderProps): React.JSX.Element {
  const saveBar = React.useContext(SaveBarContext);
  const search = React.useContext(HasSearchContext);
  return (
    <header
      data-slot="app-shell-header"
      data-theme="dark"
      /* Los lados van en `1fr`, que es `minmax(auto,1fr)`, y no en
         `minmax(0,1fr)`. Con mínimo cero el centro gana: es una pista de tamaño
         fijo y se reparte antes que las `fr`, así que se llevaba el ancho entero
         y las dos bandas colapsaban a cero con su contenido desbordando fuera.
         Con `auto` ninguna baja de su contenido, el centro se queda con lo que
         sobra, y como los dos lados piden lo mismo el buscador cae en el medio
         de la ventana. */
      /* Por debajo del breakpoint no hay tres bandas sino una fila con un solo
         hueco. Centrar el buscador en la ventana solo tiene sentido cuando
         sobra ancho; en estrecho lo que se nota es el ritmo, y con la rejilla el
         hueco entre bandas y el de dentro del grupo de acciones no eran el
         mismo, así que la barra se leía a saltos. */
      /* Las columnas existen por la plantilla, no por que haya alguien en cada
         una, así que una cabecera sin buscador no corre las otras dos de sitio.
         Cada banda dice en cuál cae; la cabecera no mira a sus hijos. */
      /* La sombra es la cabecera repetida un radio más abajo: es lo que asoma
         por las esquinas redondeadas del lienzo, en el color de su propio tema. */
      /* Con `AppShellHeaderNav` suma una segunda fila, y la primera no se mueve. */
      className={cn(
        "col-start-1 col-end-3 row-start-1 flex h-14 items-center gap-2 bg-background px-4 text-foreground shadow-[0_var(--radius-xl)_0_0_var(--background)]",
        "max-md:group-has-[[data-slot=app-shell-nav]]/shell:has-[[data-slot=app-shell-nav-toggle]]:ps-2.5",
        "md:grid md:grid-cols-[1fr_minmax(0,640px)_1fr] md:gap-4",
        "has-[[data-slot=app-shell-header-nav]]:h-auto has-[[data-slot=app-shell-header-nav]]:flex-wrap max-md:has-[[data-slot=app-shell-header-nav]]:gap-y-2 max-md:has-[[data-slot=app-shell-header-nav]]:pt-3 md:has-[[data-slot=app-shell-header-nav]]:grid-rows-[3.5rem_auto] md:has-[[data-slot=app-shell-header-nav]]:gap-y-0",
        className,
      )}
      {...props}
    >
      {children}
      {/* Sin buscador, la barra no tiene sitio que tomar y va al final. */}
      {saveBar && !search?.hasSearch ? <HeaderSaveBar {...saveBar} /> : null}
    </header>
  );
}

/** Props de {@link AppShellSaveBar}. Las mismas de `SaveBar`, que flota fuera del marco. */
export type AppShellSaveBarProps = SaveBarProps;

/**
 * La barra de cambios sin guardar, en la fila de la cabecera.
 *
 * Se escribe en la pantalla, junto al formulario que sabe si hay cambios, y la
 * pinta la cabecera, como el `ContextualSaveBar` de Polaris dentro de `Frame`.
 * Mientras `dirty`, toma el sitio del buscador, y el botón del cajón y las
 * acciones siguen a los lados, porque hacen falta mientras se edita.
 *
 * ```tsx
 * <AppShellMain>
 *   <form>…</form>
 *   <AppShellSaveBar dirty={sucio} onSave={guardar} onDiscard={descartar} />
 * </AppShellMain>
 * ```
 */
function AppShellSaveBar(props: AppShellSaveBarProps): null {
  const setSaveBar = React.useContext(SetSaveBarContext);
  if (!setSaveBar) throw new Error("<AppShellSaveBar> debe usarse dentro de <AppShell>");
  // Sin dependencias: las props son de la pantalla, y cada render trae las últimas.
  React.useEffect(() => setSaveBar(props));
  React.useEffect(() => () => setSaveBar(null), [setSaveBar]);
  return null;
}

/* La banda que pinta la cabecera, con la caja y la colocación del buscador. */
function HeaderSaveBar({ className, ...props }: AppShellSaveBarProps): React.JSX.Element {
  return (
    <SaveBarFrame
      data-slot="app-shell-save-bar"
      // La caja y la colocación del buscador, que es la banda cuyo sitio toma.
      className={cn(
        "w-full min-w-0 flex-1 bg-fill-tertiary shadow-surface-bevel md:col-start-2 md:flex-none",
        className,
      )}
      {...props}
    />
  );
}

/** Props de {@link AppShellHeaderBrand}. */
export type AppShellHeaderBrandProps = React.ComponentProps<"div">;

/**
 * El logo y el nombre.
 *
 * Se va donde no cabe, y por eso el botón del cajón no vive aquí sino suelto en
 * la cabecera: ese se queda siempre. En una pantalla estrecha la marca es lo que
 * menos falta hace, quien abrió la aplicación ya sabe en cuál está, y ese sitio
 * es la diferencia entre un buscador que se usa y uno de sesenta píxeles.
 */
function AppShellHeaderBrand({ className, ...props }: AppShellHeaderBrandProps): React.JSX.Element {
  return (
    <div
      data-slot="app-shell-header-brand"
      className={cn("hidden items-center gap-3 md:col-start-1 md:flex", className)}
      {...props}
    />
  );
}

/** Props de {@link AppShellHeaderSearch}. */
export type AppShellHeaderSearchProps = Omit<React.ComponentProps<"button">, "onClick"> & {
  /** El atajo que lo abre, tecla por tecla. Solo se dibuja donde hay sitio. */
  shortcut?: string[];

  /** Obligatorio: un buscador que no abre nada es un adorno con forma de campo. */
  onClick: React.MouseEventHandler<HTMLButtonElement>;
};

/**
 * El disparador de la búsqueda.
 *
 * Es un botón y no un campo, aunque lo parezca. Lo que abre es una paleta de
 * comandos con su propio campo dentro, así que escribir aquí no llevaría a
 * ninguna parte, y por eso lleva el atajo dibujado: dice que hay otra manera de
 * llegar. Para un campo de búsqueda de verdad está `SearchField`.
 *
 * Mide 36px, igual que `AppShellSaveBar`, que toma su sitio sin cambiar de alto.
 *
 * Donde no cabe se queda en la lupa sola, del ancho de una acción. Estirado a lo
 * que sobre acababa en veintipocos píxeles, que no es un buscador estrecho sino
 * un icono recortado. El rótulo no se va del árbol de accesibilidad, solo deja
 * de verse.
 */
function AppShellHeaderSearch({
  className,
  children,
  shortcut,
  ...props
}: AppShellHeaderSearchProps): React.JSX.Element {
  const saveBar = React.useContext(SaveBarContext);
  const registerSearch = React.useContext(HasSearchContext)?.registerSearch;
  React.useLayoutEffect(() => registerSearch?.(), [registerSearch]);

  if (saveBar?.dirty) return <HeaderSaveBar {...saveBar} />;
  return (
    <button
      type="button"
      data-slot="app-shell-header-search"
      /* Relleno y bisel, sin borde: con `bg-card` la caja quedaba a 0.044 del
         fondo y solo la dibujaba el contorno. */
      className={cn(
        "flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-fill-tertiary text-muted-foreground shadow-surface-bevel transition-[background-color] duration-(--duration-fast) ease-out hover:bg-fill-tertiary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
        "w-full min-w-0 flex-1 px-3 md:col-start-2 md:flex-none",
        className,
      )}
      {...props}
    >
      <Magnifier />
      <span className="min-w-0 flex-1 truncate text-start text-sm">{children}</span>
      {shortcut?.length ? (
        <span className="hidden items-center gap-1 md:inline-flex">
          {shortcut.map((key) => (
            <Kbd key={key}>{key}</Kbd>
          ))}
        </span>
      ) : null}
    </button>
  );
}

/** Props de {@link AppShellHeaderActions}. */
export type AppShellHeaderActionsProps = React.ComponentProps<"div">;

/**
 * Banda del final: las acciones sueltas y, al final de todas, el menú de la
 * cuenta.
 *
 * Ese orden importa. El menú de la cuenta es el ancla de la esquina y no se
 * mueve de pantalla a pantalla; las acciones cambian según dónde estés, así que
 * si fueran las últimas, el menú bailaría de sitio cada vez.
 */
function AppShellHeaderActions({
  className,
  ...props
}: AppShellHeaderActionsProps): React.JSX.Element {
  return (
    <div
      data-slot="app-shell-header-actions"
      /* El mismo hueco que separa las bandas, para que la barra lleve un solo
         ritmo: con las acciones a 4px y todo lo demás a 16, el grupo del final
         se leía apretado contra el resto. Se encoge donde no hay sitio, que es
         donde esos píxeles se los quita al buscador. */
      className={cn("flex items-center justify-end gap-2 md:col-start-3 md:gap-4", className)}
      {...props}
    />
  );
}

/** Props de {@link AppShellHeaderAction}. */
export type AppShellHeaderActionProps = Omit<React.ComponentProps<"button">, "children"> & {
  /** Nombre del control. Obligatorio: solo se ve el icono. */
  label: string;

  icon: React.ReactNode;
};

/**
 * Una acción de la cabecera: notificaciones, ayuda, lo que acompañe.
 *
 * Solo icono, así que el nombre va en `label` y no es opcional: sin él un lector
 * de pantalla anuncia «botón» y nada más.
 *
 * La caja la pone el componente, de 32px con el icono en 20, para que varias
 * seguidas queden a la misma altura que el buscador y que el menú de la cuenta.
 */
function AppShellHeaderAction({
  className,
  label,
  icon,
  ...props
}: AppShellHeaderActionProps): React.JSX.Element {
  return (
    <button
      type="button"
      data-slot="app-shell-header-action"
      aria-label={label}
      className={cn(
        "inline-flex size-8 flex-none cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-[background-color,color] duration-(--duration-fast) ease-out hover:bg-card hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none [&_svg]:size-icon-lg",
        className,
      )}
      {...props}
    >
      {icon}
    </button>
  );
}

/** Props de {@link AppShellHeaderNav}. */
export type AppShellHeaderNavProps = React.ComponentProps<"nav"> & {
  /** Nombre del landmark. Por defecto, «Navegación». */
  label?: string;
};

/**
 * Los destinos de una aplicación de pocos, en una segunda fila de la cabecera.
 *
 * Es la alternativa a `AppShellNav` cuando una barra lateral quedaría casi vacía:
 * hasta cinco destinos. Desde seis, la barra lateral. Va dentro de
 * `AppShellHeader`, que crece a dos filas al verla sin mover la de arriba.
 *
 * Lo que no cabe pasa a «Más», pegado al final de la fila. En estrecho los
 * iconos se van y queda el rótulo.
 *
 * ```tsx
 * <AppShellHeader>
 *   <AppShellHeaderBrand>…</AppShellHeaderBrand>
 *   <AppShellHeaderSearch onClick={abrirBuscador}>Buscar</AppShellHeaderSearch>
 *   <AppShellHeaderActions>…</AppShellHeaderActions>
 *   <AppShellHeaderNav>
 *     <AppShellHeaderNavItem href="/" icon={<Birrete />} active>Mi trabajo</AppShellHeaderNavItem>
 *     <AppShellHeaderNavItem href="/solicitudes" icon={<Bandeja />} count={1}>Solicitudes</AppShellHeaderNavItem>
 *   </AppShellHeaderNav>
 * </AppShellHeader>
 * ```
 */
function AppShellHeaderNav({
  className,
  label,
  children,
  ...props
}: AppShellHeaderNavProps): React.JSX.Element {
  const defaultLabel = useElLabel("navigation");
  const moreLabel = useElLabel("more");
  const items = React.Children.toArray(children).filter(
    React.isValidElement,
  ) as React.ReactElement<AppShellHeaderNavItemProps>[];

  const row = React.useRef<HTMLUListElement>(null);
  const assign = React.useRef<() => void>(undefined);
  const [visible, setVisible] = React.useState(items.length);

  /* El mismo reparto que `NavigationMenuList`: se mide todo y se baja hasta que
     entra, contando «Más» solo si queda alguno fuera. */
  React.useLayoutEffect(() => {
    const list = row.current;
    if (!list) return;
    assign.current = () => {
      const entries = [...list.children] as HTMLElement[];
      const more = entries.pop();
      if (!more) return;
      const covered = [...entries, more].filter((el) => el.hidden);
      for (const el of covered) el.hidden = false;
      const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
      const widths = entries.map((el) => el.getBoundingClientRect().width + gap);
      const moreWidth = more.getBoundingClientRect().width;
      for (const el of covered) el.hidden = true;
      const taken = (n: number) =>
        widths.slice(0, n).reduce((a, b) => a + b, 0) + (n < entries.length ? moreWidth : 0);
      let fit = entries.length;
      while (fit > 0 && taken(fit) > list.clientWidth) fit -= 1;
      setVisible(fit);
    };
    const ro = new ResizeObserver(() => assign.current?.());
    ro.observe(list);
    assign.current();
    void document.fonts?.ready.then(() => assign.current?.());
    return () => {
      ro.disconnect();
      assign.current = undefined;
    };
  }, []);

  /* Un cambio de rótulo no lo ve el observer. */
  React.useLayoutEffect(() => assign.current?.(), [children]);

  const rest = items.slice(visible);

  return (
    <nav
      data-slot="app-shell-header-nav"
      aria-label={label ?? defaultLabel}
      className={cn("col-span-full row-start-2 min-w-0 basis-full", className)}
      {...props}
    >
      <ul ref={row} className="flex list-none items-center gap-2 overflow-hidden">
        {items.map((item, i) => (
          <li key={item.key} hidden={i >= visible} className="shrink-0">
            {item}
          </li>
        ))}
        <li hidden={rest.length === 0} className="ms-auto flex shrink-0 items-center">
          <span aria-hidden="true" className="me-2 h-5 border-s border-border" />
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger className="relative flex h-8 cursor-pointer items-center gap-1 rounded-md px-2 text-sm text-foreground transition-[background-color] duration-(--duration-fast) ease-out hover:bg-fill-tertiary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
              {moreLabel}
              {/* La elegida puede haber quedado dentro: «Más» lleva su raya. */}
              {rest.some((item) => item.props.active) ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-foreground"
                />
              ) : null}
              <svg
                viewBox="0 0 16 16"
                className="size-icon-md"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M4 6l4 4 4-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {rest.map((item) => {
                const {
                  icon: _icon,
                  count,
                  active,
                  className: _cls,
                  children: text,
                  ...anchor
                } = item.props;
                return (
                  <DropdownMenuItem key={item.key} asChild>
                    <a aria-current={active ? "page" : undefined} {...anchor}>
                      <span className="flex-1">{text}</span>
                      {count !== undefined && count !== null ? <Badge>{count}</Badge> : null}
                    </a>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        </li>
      </ul>
    </nav>
  );
}

/** Props de {@link AppShellHeaderNavItem}. */
export type AppShellHeaderNavItemProps = React.ComponentProps<"a"> & {
  /** Obligatorio: un `<a>` sin destino no se enfoca ni se activa con teclado. */
  href: string;
  active?: boolean;
  /** Se va en estrecho, donde la fila necesita el sitio para los rótulos. */
  icon?: React.ReactNode;
  /** Número al lado del rótulo: sin leer, pendientes, lo que haya. */
  count?: React.ReactNode;
};

/**
 * Un destino de {@link AppShellHeaderNav}. `active` lo marca con
 * `aria-current="page"`, seminegrita y una raya de 2px contra el borde de abajo.
 *
 * Los demás no se apagan: siguen siendo destinos, no opciones deshabilitadas. El
 * fondo al apuntar va solo detrás del rótulo.
 */
function AppShellHeaderNavItem({
  className,
  active,
  icon,
  count,
  children,
  ...props
}: AppShellHeaderNavItemProps): React.JSX.Element {
  return (
    <a
      data-slot="app-shell-header-nav-item"
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative flex h-10 items-center text-sm text-foreground focus-visible:outline-none",
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          "flex items-center gap-2 rounded-md px-2 py-1 whitespace-nowrap transition-[background-color] duration-(--duration-fast) ease-out group-hover:bg-fill-tertiary group-focus-visible:ring-2 group-focus-visible:ring-ring",
          active ? "font-semibold" : "font-normal",
        )}
      >
        {icon ? (
          <span
            aria-hidden="true"
            className="flex text-muted-foreground max-md:hidden [&_svg]:size-icon-md"
          >
            {icon}
          </span>
        ) : null}
        {children}
        {count !== undefined && count !== null ? <Badge>{count}</Badge> : null}
      </span>
      {active ? (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-foreground"
        />
      ) : null}
    </a>
  );
}

/** Props de {@link AppShellUserMenu}. Las de {@link UserMenu}. */
export type AppShellUserMenuProps = UserMenuProps;

/**
 * La cuenta, al final de la cabecera. Es {@link UserMenu} con otro nombre.
 *
 * El menú no depende del shell, así que vive en su propio módulo y una cabecera
 * que no monta un `AppShell` lo importa de ahí.
 */
const AppShellUserMenu: typeof UserMenu = UserMenu;

/** Props de {@link AppShellNavToggle}. */
export type AppShellNavToggleProps = React.ComponentProps<"button">;

/** Abre y cierra el cajón. Solo se ve donde la navegación está plegada, y se esconde si no hay ninguna. */
function AppShellNavToggle({
  className,
  children,
  ...props
}: AppShellNavToggleProps): React.JSX.Element {
  const { drawerOpen, setDrawerOpen } = useAppShell("AppShellNavToggle");
  const defaultLabel = useElLabel("toggleNavigation");

  return (
    <button
      type="button"
      data-slot="app-shell-nav-toggle"
      aria-label={defaultLabel}
      aria-expanded={drawerOpen}
      onClick={() => setDrawerOpen(!drawerOpen)}
      /* Sin fondo propio: es un icono en la barra, como los demás, y el fondo
         solo aparece al apuntarlo. Con `bg-card` fijo se dibujaba un cuadrado
         alrededor que no lleva ningún otro control de la cabecera.
         Vive dentro de la cabecera, que tiene su propio tema, así que usa los
         tokens generales y no los de la barra lateral: ahí `--sidebar` resolvería
         en oscuro y quedaría casi negro sobre casi negro. */
      className={cn(
        "hidden size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-foreground transition-[background-color,color] duration-(--duration-fast) ease-out hover:bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none max-md:group-has-[[data-slot=app-shell-nav]]/shell:inline-flex",
        className,
      )}
      {...props}
    >
      {children ?? (
        <svg viewBox="0 0 16 16" className="size-icon-lg" aria-hidden="true" focusable="false">
          <path
            d="M2 4h12M2 8h12M2 12h12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
}

/** Props de {@link AppShellNav}. */
export type AppShellNavProps = React.ComponentProps<"nav"> & {
  /**
   * Nombre del landmark. Una página puede tener varios `<nav>` (el lateral, uno
   * de migas, otro al pie) y sin nombre un lector de pantalla los lista todos
   * como «navegación» sin poder distinguirlos.
   */
  label?: string;
};

/**
 * Navegación lateral. Por encima del breakpoint vive en el flujo; por debajo se
 * convierte en un cajón que entra desde el borde.
 *
 * Es un solo `<nav>` y no uno por cada forma. Antes se montaba el mismo dos
 * veces, uno para escritorio y otro dentro del cajón, así que cualquier `id`
 * que se le pasara salía duplicado en el documento y había dos landmarks de
 * navegación donde solo hay una. Lo que cambia entre las dos formas es
 * posicionamiento, y para eso basta el breakpoint.
 *
 * Queda montado aunque esté cerrado, ya que desmontarlo se lleva por delante la
 * animación de salida. `inert` lo saca del tabulador mientras no se ve, y solo
 * donde el cajón existe: por encima del breakpoint está siempre a la vista.
 *
 * El pie, si lo hay, se queda fijo abajo y solo se desplaza lo de en medio.
 */
function AppShellNav({
  className,
  children,
  label,
  ...props
}: AppShellNavProps): React.JSX.Element {
  const { drawerOpen, setDrawerOpen, isMobile, registerNav } = useAppShell("AppShellNav");
  const close = useElLabel("closeNavigation");
  const defaultLabel = useElLabel("navigation");

  /* Antes de pintar y no después: el botón del cajón se dibuja según esto, y con
     un efecto normal aparecería un cuadro más tarde. */
  React.useLayoutEffect(() => registerNav(), [registerNav]);

  return (
    <>
      {/* El velo solo existe donde hay cajón. Va antes del `<nav>` en el
          documento para que quede por debajo sin tener que apilarlos. */}
      <button
        type="button"
        data-slot="app-shell-nav-overlay"
        aria-label={close}
        tabIndex={drawerOpen ? undefined : -1}
        aria-hidden={drawerOpen ? undefined : true}
        onClick={() => setDrawerOpen(false)}
        className={cn(
          /* Las dos columnas por sus extremos y no con `col-span-2`: sin decir
             dónde empieza, la rejilla busca sitio, y en esta fila las dos pistas
             ya las tienen la navegación y el contenido, así que se inventaba una
             tercera y el velo salía de ancho cero al costado. */
          "z-overlay col-start-1 col-end-3 row-start-2 cursor-default bg-black/50 transition-opacity duration-(--duration-base) ease-out md:hidden",
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* Delegación: el clic llega burbujeando de un <a>, que ya responde al teclado. */}
      {/* react-doctor-disable-next-line no-noninteractive-element-interactions */}
      <nav
        data-slot="app-shell-nav"
        aria-label={label ?? defaultLabel}
        inert={isMobile && !drawerOpen}
        onClick={(e) => {
          /* Un clic en un enlace cierra el cajón; plegar un grupo, no. Solo
             donde hay cajón: en escritorio no hay nada que cerrar. */
          if (isMobile && (e.target as HTMLElement).closest("a")) setDrawerOpen(false);
        }}
        /* Lo del cajón va acotado a `max-md` y no compensado con `md:` encima.
           Escrito al revés, el `rtl:` de la posición cerrada le ganaba al
           `md:translate-x-0` que debía anularlo (los dos pesan igual y decide el
           orden del fichero), y en escritorio RTL la barra se iba entera fuera
           del marco. Por debajo del breakpoint no hay nada que anular. */
        className={cn(
          SIDEBAR_SURFACE,
          "col-start-1 row-start-2 flex w-60 flex-col overflow-y-auto rounded-ss-xl py-3 max-md:rounded-se-xl",
          "max-md:z-overlay max-md:transition-transform max-md:duration-(--duration-slow) max-md:ease-out",
          drawerOpen
            ? "max-md:translate-x-0"
            : "max-md:-translate-x-full max-md:rtl:translate-x-full",
          className,
        )}
        {...props}
      >
        {children}
      </nav>
    </>
  );
}

/** Props de {@link AppShellNavFooter}. */
export type AppShellNavFooterProps = React.ComponentProps<"div">;

/**
 * Zona fija al pie de la navegación, donde va lo que no es una pantalla más:
 * ajustes, la cuenta, cambiar de organización.
 *
 * Se queda abajo aunque la lista de arriba se desplace, que es la razón de que
 * exista: metido en la lista, con veinte entradas por encima, habría que bajar
 * a buscarlo. Se ancla solo, con `sticky`, de modo que la navegación no tiene
 * que sacarlo de la zona que se desplaza y puede salir envuelto en un
 * componente propio.
 */
function AppShellNavFooter({
  className,
  children,
  ...props
}: AppShellNavFooterProps): React.JSX.Element {
  return (
    <div
      data-slot="app-shell-nav-footer"
      className={cn("sticky bottom-0 mt-auto shrink-0 bg-sidebar pt-2", className)}
      {...props}
    >
      <ul className="list-none">{children}</ul>
    </div>
  );
}

/** Props de {@link AppShellNavSection}. */
export type AppShellNavSectionProps = Omit<React.ComponentProps<"li">, "title"> & {
  title: React.ReactNode;

  /**
   * Convierte el rótulo en acción y le pone un caret al final. El caret no gira:
   * no despliega nada, lleva a otro sitio. Sin esto el rótulo es solo un
   * encabezado.
   */
  onAction?: () => void;
};

/**
 * Grupo de entradas con su rótulo.
 *
 * El rótulo no pliega el grupo: en un marco de aplicación las secciones se ven
 * enteras. El caret que puede llevar al lado es un acceso a otra pantalla y no
 * un disclosure, y por eso apunta siempre en la misma dirección.
 */
function AppShellNavSection({
  className,
  title,
  onAction,
  children,
  ...props
}: AppShellNavSectionProps): React.JSX.Element {
  /* Un punto por debajo del resto de la barra y en tono tenue: el rótulo
     ordena, no compite con las entradas que agrupa. El margen sube a 6px para
     que la fila siga midiendo 28px con un interlineado de 16. */
  const renderLabel = (extraClass?: string) => (
    <span className={cn("my-1.5 min-w-0 truncate text-start", extraClass)}>{title}</span>
  );

  const LABEL = "ps-2 text-xs font-medium text-muted-foreground";

  return (
    <li data-slot="app-shell-nav-section" className={cn("list-none pt-3", className)} {...props}>
      {onAction ? (
        <div className="px-3">
          <button
            type="button"
            data-slot="app-shell-nav-section-action"
            onClick={onAction}
            className={cn(
              ROW,
              LABEL,
              "cursor-pointer hover:bg-sidebar-hover hover:text-sidebar-foreground",
            )}
          >
            {renderLabel()}
            {/* El caret va pegado al rótulo, no al borde: es parte de la
                etiqueta, no un control alineado a la derecha. Se dibuja aquí en
                vez de tomar un icono del catálogo porque los del catálogo son
                cuadrados y este mide 5x8: encogerlo a 8 de alto lo deja en 8 de
                ancho y el trazo se vuelve un ángulo achatado. */}
            <span className="mx-1.5 flex h-7 flex-none items-center justify-center">
              <svg width="5" height="8" viewBox="0 0 5 8" fill="none" aria-hidden="true">
                <path
                  d="M1 1L4 4L1 7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      ) : (
        <p
          data-slot="app-shell-nav-section-title"
          className="flex w-full items-start ps-5 pe-4 text-xs font-medium text-muted-foreground"
        >
          {renderLabel("flex-1")}
        </p>
      )}
      <ul className="list-none">{children}</ul>
    </li>
  );
}

/**
 * Tramo de guía que le toca a una hija según dónde cae respecto de la activa.
 *
 * - `line`: queda por encima de la activa, así que la vertical la atraviesa.
 * - `pointer`: es la activa. La vertical llega hasta el codo y ahí termina.
 * - `none`: queda por debajo de la activa. La rama ya acabó.
 */
type Guide = "line" | "pointer" | "none";

/* La fila mide 28px exactos y la guía también, así que una encaja sobre la otra
   sin cuadrar nada a mano. La altura sale del margen del texto, no de un padding
   en la fila: con padding, el fondo del estado activo crecería con ella. */
const ROW =
  "relative flex w-full items-start rounded-md pe-1 text-sm transition-[background-color,color] duration-(--duration-fast) ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-offset-1 focus-visible:ring-offset-sidebar";

const VERTICAL = "M9 0H10.5V28H9V0Z";
const ELBOW = "M10.5 10.2A4.05 4.05 0 0 0 14.55 14.25H19V15.75H14.55A5.55 5.55 0 0 1 9 10.2Z";
const DESCENT_AND_ELBOW =
  "M9 0H10.5V10.2A4.05 4.05 0 0 0 14.55 14.25H19V15.75H14.55A5.55 5.55 0 0 1 9 10.2Z";
const PEEK_AND_ELBOW =
  "M9 7H10.5V10.2A4.05 4.05 0 0 0 14.55 14.25H19V15.75H14.55A5.55 5.55 0 0 1 9 10.2Z";
const TIP = "M17 12L20 15L17 18";
const STUB = "M9 24.75C9 24.3358 9.33579 24 9.75 24C10.1642 24 10.5 24.3358 10.5 24.75V28H9V24.75Z";

/**
 * Guía de continuidad entre una entrada y sus hijas.
 *
 * Baja desde el icono del padre y dobla en codo sobre la hija activa. Un borde
 * izquierdo plano diría "estas van juntas"; el codo además dice cuál se está
 * viendo, y por eso la vertical no lo pasa de largo: donde dobla, se acaba.
 *
 * Al apuntar una hija que no es la activa se dibuja el codo que tendría si lo
 * fuera, en un tono más claro. Sobre las que sostienen la vertical el codo se
 * suma, porque quitarla cortaría la rama que sigue hacia abajo; sobre las de más
 * abajo, que no tienen ninguna, sale un asomo corto en su lugar.
 *
 * La caja mide 21x28, la misma altura que una fila, y se ancla a 8px del borde
 * para que su vertical caiga sobre el centro del icono del padre.
 *
 * En RTL se refleja entera. La posición ya iba con propiedades lógicas, pero el
 * dibujo no: el codo salía del centro hacia la derecha y la punta apuntaba
 * hacia allá, de modo que en árabe o hebreo la rama nacía del lado equivocado y
 * señalaba fuera de la barra. Reflejar la caja sobre su propio eje deja la
 * vertical donde estaba, a 8px del inicio, porque está a la misma distancia de
 * los dos costados.
 */
function NavGuide({ variant }: { variant: Guide | "stub" }) {
  const onHover = "opacity-0 transition-opacity duration-(--duration-fast) ease-out";

  return (
    <svg
      width="21"
      height="28"
      viewBox="0 0 21 28"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute start-2 top-0 rtl:-scale-x-100"
    >
      {variant === "line" ? <path d={VERTICAL} className="fill-sidebar-guide" /> : null}
      {variant === "pointer" ? (
        <>
          <path d={DESCENT_AND_ELBOW} className="fill-sidebar-guide" />
          <path
            d={TIP}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-sidebar-guide"
          />
        </>
      ) : null}

      {variant === "line" || variant === "none" ? (
        <g className={cn(onHover, "group-hover:opacity-100 group-focus-visible:opacity-100")}>
          <path
            d={variant === "line" ? ELBOW : PEEK_AND_ELBOW}
            className="fill-sidebar-guide-hover"
          />
          <path
            d={TIP}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-sidebar-guide-hover"
          />
        </g>
      ) : null}

      {/* Muñón: el arranque de la vertical, en la fila del padre. Sin él, la
          línea de las hijas nace despegada del icono del que cuelga. */}
      {variant === "stub" ? <path d={STUB} className="fill-sidebar-guide" /> : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Grupo: una entrada con hijas
 * ------------------------------------------------------------------ */

type GroupContextValue = {
  listId: string;
  isOpen: boolean;
  toggle: (childActive?: boolean) => void;
  /** Lo que la fila del padre anuncia: con una hija activa no pliega, así que no dice que pliega. */
  disclosure: (childActive?: boolean) => { "aria-expanded"?: boolean; "aria-controls"?: string };
};

const GroupContext = React.createContext<GroupContextValue | null>(null);

/** Props de {@link AppShellNavGroup}. */
export type AppShellNavGroupProps = Omit<React.ComponentProps<"li">, "onToggle"> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/**
 * Una entrada de navegación con sus hijas.
 *
 * Existe por el marcado: dentro de un `<ul>` solo pueden ir `<li>`, así que la
 * lista de hijas tiene que colgar del `<li>` del padre y no ser su hermana.
 * Escritas sueltas, la entrada emitía su `<li>` y la lista quedaba al lado,
 * dejando un `<ul>` colgando directamente de otro `<ul>`. El grupo es el dueño
 * del `<li>` y recibe las dos cosas.
 *
 * De paso es quien puede plegar: le pone `aria-expanded` y `aria-controls` a la
 * fila del padre, que es lo que dice que esa fila manda sobre esa lista. Con una
 * hija activa y el grupo abierto no pliega, así que la fila no los lleva.
 *
 * ```tsx
 * <AppShellNavGroup defaultOpen>
 *   <AppShellNavItem icon={<Caja />} href="/pedidos" childActive>Pedidos</AppShellNavItem>
 *   <AppShellNavSubList>
 *     <AppShellNavSubItem href="/pedidos/abiertos" active>Abiertos</AppShellNavSubItem>
 *   </AppShellNavSubList>
 * </AppShellNavGroup>
 * ```
 */
function AppShellNavGroup({
  className,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  ...props
}: AppShellNavGroupProps): React.JSX.Element {
  const listId = React.useId();
  const [internal, setInternal] = React.useState(defaultOpen);
  const controlled = open !== undefined;
  const isOpen = controlled ? open : internal;

  /* Con una hija activa el padre suele llevar a una de ellas: plegar escondería
     justo la página a la que se va y dejaría la guía sin rama. */
  const toggle = React.useCallback(
    (childActive?: boolean) => {
      if (childActive && isOpen) return;
      const next = !isOpen;
      if (!controlled) setInternal(next);
      onOpenChange?.(next);
    },
    [isOpen, controlled, onOpenChange],
  );

  const disclosure = React.useCallback(
    (childActive?: boolean) =>
      childActive && isOpen ? {} : { "aria-expanded": isOpen, "aria-controls": listId },
    [isOpen, listId],
  );

  const ctx = React.useMemo(
    () => ({ listId, isOpen, toggle, disclosure }),
    [listId, isOpen, toggle, disclosure],
  );

  return (
    <GroupContext.Provider value={ctx}>
      <li data-slot="app-shell-nav-group" className={cn("list-none", className)} {...props}>
        {children}
      </li>
    </GroupContext.Provider>
  );
}

/** Props de {@link AppShellNavSubItem}. */
export type AppShellNavSubItemProps = React.ComponentProps<"a"> & {
  active?: boolean;
};

/**
 * Hija de una entrada. La sangria de 36px alinea su texto con el del padre, que
 * arranca despues del icono. La guia la reparte `AppShellNavSubList`.
 */
function AppShellNavSubItem({
  className,
  active,
  children,
  ...props
}: AppShellNavSubItemProps): React.JSX.Element {
  const { "data-guide": guide = "none", ...rest } = props as AppShellNavSubItemProps & {
    "data-guide"?: Guide;
  };

  return (
    <li className="list-none px-3">
      <a
        data-slot="app-shell-nav-sub-item"
        aria-current={active ? "page" : undefined}
        className={cn(
          ROW,
          "group ps-9",
          active
            ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
            : "font-normal text-muted-foreground hover:bg-sidebar-hover hover:text-sidebar-foreground active:bg-sidebar-accent",
          className,
        )}
        {...rest}
      >
        <NavGuide variant={guide} />
        <span className="my-1 min-w-0 flex-1 truncate">{children}</span>
      </a>
    </li>
  );
}

/** Props de {@link AppShellNavSubList}. */
export type AppShellNavSubListProps = React.ComponentProps<"ul">;

/**
 * Lista de hijas. Reparte la guía según dónde cae cada una respecto de la
 * activa: la vertical baja del padre, atraviesa las de encima y dobla en codo
 * sobre la activa. Las de debajo no llevan nada, porque la rama ya terminó.
 *
 * Sin hija activa no hay a dónde llegar, así que no se dibuja ninguna vertical.
 *
 * Dentro de un `AppShellNavGroup` se pliega, y ahí toma el `id` al que apunta
 * el `aria-controls` de la fila del padre. El plegado va con `grid-template-rows`
 * y no con una altura fija, que es lo único que anima sin tener que medir antes
 * cuántas hijas hay.
 */
function AppShellNavSubList({
  className,
  children,
  ...props
}: AppShellNavSubListProps): React.JSX.Element {
  const group = React.useContext(GroupContext);
  const childNodes = React.Children.toArray(children).filter(React.isValidElement);
  const active = childNodes.findIndex((h) => (h.props as AppShellNavSubItemProps).active === true);

  const list = (
    <ul
      data-slot="app-shell-nav-sub-list"
      id={group?.listId}
      className={cn(group ? "list-none" : "mb-2 list-none", className)}
      {...props}
    >
      {childNodes.map((h, i) => {
        const guide: Guide =
          active === -1 || i > active ? "none" : i === active ? "pointer" : "line";
        return React.cloneElement(h as React.ReactElement<{ "data-guide"?: Guide }>, {
          key: h.key ?? i,
          "data-guide": guide,
        });
      })}
    </ul>
  );

  if (!group) return list;

  return (
    <div
      /* Recortar no basta: plegada, la lista seguía en el tabulador y en el
         árbol de accesibilidad, así que se llegaba a enlaces invisibles y
         `aria-expanded="false"` prometía algo que no era. `inert` la saca de
         los dos sin desmontarla, que es lo que deja que la salida se anime. */
      inert={!group.isOpen}
      className={cn(
        "mb-2 grid transition-[grid-template-rows] duration-(--duration-fast) ease-out motion-reduce:transition-none",
        group.isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
      )}
    >
      {/* El `overflow-hidden` es lo que hace que la fila de 0fr recorte en vez
          de desbordar, y va aquí y no en la rejilla para que las hijas sigan
          pudiendo dibujar su guía fuera de su propia caja. */}
      <div className="overflow-hidden">{list}</div>
    </div>
  );
}

/** Props de {@link AppShellNavItem}. */
export type AppShellNavItemProps = React.ComponentProps<"a"> & {
  /** Obligatorio: un `<a>` sin destino no se enfoca ni se activa con teclado. */
  href: string;

  active?: boolean;
  icon?: React.ReactNode;

  /**
   * El icono de cuando está elegida: el mismo, con más peso.
   *
   * La misma silueta más marcada dice «esta» sin agregar nada nuevo que leer.
   * Cómo se consigue ese peso depende del juego de iconos: con uno que traiga
   * pareja de trazo y relleno, la versión rellena; con uno de solo trazo, un
   * trazo más grueso. Rellenar un icono dibujado para trazo no sirve, porque
   * sus partes interiores se funden con el contorno en una mancha.
   *
   * Sin esto, `icon` sirve para los dos estados.
   */
  activeIcon?: React.ReactNode;

  /** Número al final de la fila: sin leer, pendientes, lo que haya. */
  count?: React.ReactNode;

  /**
   * Acciones que aparecen al apuntar la fila o al llegar a ellas con el
   * teclado. Van fuera del enlace, porque un control dentro de otro no es
   * marcado válido y el teclado no sabría cuál está activando.
   *
   * Se esperan `AppShellNavAction`. La caja la pone el componente y no quien lo
   * usa, porque el contador ocupa este mismo sitio y los dos tienen que acabar
   * en la misma vertical: con una caja libre, un botón de 20px con un icono de
   * 14 dejaba el icono 3px por dentro del número.
   *
   * Con acciones y contador a la vez, el contador se esconde mientras se
   * apunta: los dos a la vez no caben en 240px sin empujar el texto.
   */
  actions?: React.ReactNode;

  /**
   * De esta entrada cuelga una lista con una hija activa.
   *
   * Dibuja el arranque de la guía y, dentro de un grupo abierto, impide que la
   * fila lo pliegue, porque escondería la hija a la que se va. No marca al
   * padre: lo elegido es la hija, y marcar
   * también al padre pone dos filas con el mismo aspecto de seleccionado. Quien
   * dice de dónde cuelga es la guía. Se pide que la hija esté activa, y no solo
   * que haya lista, porque sin hija activa no hay guía debajo y el arranque
   * quedaría colgando de nada.
   */
  childActive?: boolean;
};

/**
 * Entrada de navegacion. `active` la marca con `aria-current="page"`.
 *
 * Dentro de un `AppShellNavGroup` no emite su propio `<li>`, porque el dueño es
 * el grupo, y toma el `aria-expanded` y el `aria-controls` de la lista que
 * cuelga de ella. Pulsarla despliega además de llevar a su sitio: es lo mismo
 * que hace falta las dos veces, ver lo que hay dentro. Con una hija activa no
 * pliega ni se anuncia como desplegable: es solo el enlace al padre.
 */
function AppShellNavItem({
  className,
  active,
  href,
  icon,
  activeIcon,
  count,
  actions,
  childActive,
  children,
  onClick,
  ...props
}: AppShellNavItemProps): React.JSX.Element {
  const group = React.useContext(GroupContext);
  const glyph = active ? (activeIcon ?? icon) : icon;

  const row = (
    <div className="group/fila relative px-3">
      <a
        data-slot="app-shell-nav-item"
        href={href}
        aria-current={active ? "page" : undefined}
        {...group?.disclosure(childActive)}
        onClick={(e) => {
          group?.toggle(childActive);
          onClick?.(e);
        }}
        className={cn(
          ROW,
          /* El peso no cambia al elegirla: la de primer nivel se marca solo con
             el fondo. Solo las hijas suben de peso, porque ahí el fondo tiene
             que competir con la guía y no basta por sí solo. */
          "ps-2 font-medium",
          active
            ? "bg-sidebar-accent text-sidebar-accent-foreground"
            : "text-sidebar-foreground hover:bg-sidebar-hover active:bg-sidebar-accent",
          className,
        )}
        {...props}
      >
        {childActive && group?.isOpen !== false ? <NavGuide variant="stub" /> : null}
        {glyph ? (
          <span
            aria-hidden="true"
            className="my-1 me-2 flex size-icon-lg flex-none items-center justify-center [&_svg]:size-icon-md"
          >
            {glyph}
          </span>
        ) : null}
        <span className="my-1 min-w-0 flex-1 truncate">{children}</span>
        {count !== undefined && count !== null ? (
          /* El `pe-0.5` son los 2px que la acción deja entre su caja de 20 y su
             icono de 16. Sin ellos las dos cajas acaban en la misma vertical
             pero lo que se ve, el número y el icono, no: el número sobresalía. */
          <span
            data-slot="app-shell-nav-item-count"
            className={cn(
              "my-1 ms-2 flex h-5 flex-none items-center pe-0.5 text-xs text-muted-foreground tabular-nums",
              actions &&
                "group-focus-within/fila:invisible group-hover/fila:invisible group-has-[[aria-pressed=true]]/fila:invisible",
            )}
          >
            {count}
          </span>
        ) : null}
      </a>

      {actions ? (
        /* Va en `opacity` y no en `display`, porque lo que no se pinta tampoco
           se tabula: escondidas con `hidden` no habría forma de llegar a ellas
           sin ratón. Así siguen en el orden del teclado y se muestran solas al
           recibir el foco.
           Una acción que quedó activada se queda a la vista aunque se retire el
           ratón. Si no, fijar algo lo escondería justo al soltarlo y no habría
           manera de ver qué está fijado sin ir fila por fila. */
        <span
          data-slot="app-shell-nav-item-actions"
          className="pointer-events-none absolute inset-y-0 end-4 flex items-center gap-0.5 opacity-0 transition-opacity duration-(--duration-fast) ease-out group-focus-within/fila:pointer-events-auto group-focus-within/fila:opacity-100 group-hover/fila:pointer-events-auto group-hover/fila:opacity-100 has-[[aria-pressed=true]]:pointer-events-auto has-[[aria-pressed=true]]:opacity-100"
        >
          {actions}
        </span>
      ) : null}
    </div>
  );

  /* Dentro de un grupo el `<li>` ya lo puso el grupo. Fuera, lo pone aquí: una
     entrada suelta sigue siendo un elemento de la lista. */
  return group ? row : <li className="list-none">{row}</li>;
}

/** Props de {@link AppShellNavAction}. */
export type AppShellNavActionProps = React.ComponentProps<"button">;

/**
 * Una acción de las que aparecen al apuntar una fila: fijar, archivar, un menú.
 *
 * La caja es fija, de 20px con el icono en 16, y no la elige quien la usa. Es lo
 * que hace que el icono acabe en la misma vertical que el contador, que ocupa
 * este mismo sitio cuando la fila no está apuntada. Con la caja libre, cada
 * pantalla ponía la suya y el icono quedaba unos píxeles por dentro del número.
 */
function AppShellNavAction({ className, ...props }: AppShellNavActionProps): React.JSX.Element {
  return (
    <button
      type="button"
      data-slot="app-shell-nav-action"
      className={cn(
        "relative inline-flex size-icon-lg flex-none cursor-pointer items-center justify-center rounded-xs text-muted-foreground transition-[background-color,color] duration-(--duration-fast) ease-out before:absolute before:-inset-0.5 before:content-[''] hover:bg-sidebar-hover hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none [&_svg]:size-icon-md",
        className,
      )}
      {...props}
    />
  );
}

/** Props de {@link AppShellMain}. */
export type AppShellMainProps = React.ComponentProps<"main"> & {
  /**
   * Cede el relleno y el desplazamiento a la pantalla, que pasa a ocupar el
   * área entera. Para la que se organiza a lo alto en vez de fluir hacia abajo:
   * un editor con su panel de resultados, una consola, un maestro-detalle.
   */
  fill?: boolean;
};

/**
 * Área de contenido.
 *
 * Por defecto es quien se desplaza y quien pone el margen de la pantalla. Con
 * `fill` cede las dos cosas, para la pantalla que se organiza a lo alto.
 *
 * Con el cajón abierto queda detrás del velo, así que sale del tabulador y del
 * árbol de accesibilidad. La cabecera se queda alcanzable a propósito, que ahí
 * vive el botón que cierra.
 *
 * Solo se vuelve inerte donde el cajón existe. Por encima del breakpoint no hay
 * velo que lo tape, así que dejarlo inerte lo haría inalcanzable a plena vista.
 */
function AppShellMain({
  className,
  fill,
  children,
  ...props
}: AppShellMainProps): React.JSX.Element {
  const { drawerOpen, isMobile, hasNav } = useAppShell("AppShellMain");

  return (
    <main
      data-slot="app-shell-main"
      data-fill={fill ? "" : undefined}
      /* Sin navegación no hay cajón que lo tape, así que dejarlo inerte lo
         volvía inalcanzable sin nada a la vista que explicara por qué. */
      inert={drawerOpen && isMobile && hasNav}
      /* El lienzo, no el fondo de la página: va un punto por encima de la barra
         de navegación y por debajo de las tarjetas que se apoyan en él. Con el
         fondo general las tres superficies quedaban a menos de un 2% entre sí y
         el marco se leía como una sola plancha. */
      className={cn(
        "relative col-start-2 row-start-2 flex min-w-0 flex-col rounded-ss-xl rounded-se-xl bg-canvas md:group-has-[[data-slot=app-shell-nav]]/shell:rounded-ss-none",
        fill ? "overflow-hidden" : "overflow-y-auto p-5",
        className,
      )}
      {...props}
    >
      {children}
    </main>
  );
}

export {
  AppShell,
  AppShellHeader,
  AppShellSaveBar,
  AppShellHeaderBrand,
  AppShellHeaderSearch,
  AppShellHeaderActions,
  AppShellHeaderAction,
  AppShellHeaderNav,
  AppShellHeaderNavItem,
  AppShellUserMenu,
  AppShellNav,
  AppShellNavFooter,
  AppShellNavToggle,
  AppShellNavSection,
  AppShellNavGroup,
  AppShellNavAction,
  AppShellNavItem,
  AppShellNavSubList,
  AppShellNavSubItem,
  AppShellMain,
};
