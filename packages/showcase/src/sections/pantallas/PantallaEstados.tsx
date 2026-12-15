import { Lock, RotateCw, SearchX } from "@calumet/elise-icons";
import { toast } from "@calumet/elise-toasts";
import { Button } from "@calumet/elise-ui/button";
import { Container } from "@calumet/elise-ui/container";
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateMedia,
  EmptyStateTitle,
} from "@calumet/elise-ui/empty-state";
import { ErrorSummary } from "@calumet/elise-ui/error-summary";
import { Field } from "@calumet/elise-ui/field";
import { Heading } from "@calumet/elise-ui/heading";
import { Input } from "@calumet/elise-ui/input";
import { SaveBar, SaveBarDiscardDialog } from "@calumet/elise-ui/save-bar";
import { Section } from "@calumet/elise-ui/section";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@calumet/elise-ui/select";
import { Skeleton } from "@calumet/elise-ui/skeleton";
import { BlockStack, InlineStack } from "@calumet/elise-ui/stack";
import { Text } from "@calumet/elise-ui/text";
import * as React from "react";

type Estado = "carga" | "fallo" | "no-existe" | "sin-acceso" | "formulario" | "crear";

const PEDIDOS = ["Pedido 1042, Ana Gómez", "Pedido 1041, Luis Pérez", "Pedido 1040, Sara Díaz"];

/** Lo que dice la pantalla cuando no puede mostrar el contenido. Sin códigos de error. */
const SIN_CONTENIDO = {
  fallo: {
    icono: RotateCw,
    titulo: "No se pudieron cargar los pedidos",
    texto: "Puede ser la conexión. Vuelva a intentarlo en un momento.",
    salida: "Reintentar",
  },
  "no-existe": {
    icono: SearchX,
    titulo: "No se encontró el pedido",
    texto: "Puede que lo hayan borrado o que el enlace esté mal escrito",
    salida: "Volver al listado",
  },
  "sin-acceso": {
    icono: Lock,
    titulo: "No tiene acceso a esta vista",
    texto: "Pídale acceso a quien administra la tienda",
    salida: "Volver al inicio",
  },
} as const;

/** El título fijo va con su texto; lo que llega con los datos, en `Skeleton` pasado un segundo. */
const Carga = () => {
  const [cargando, setCargando] = React.useState(true);
  const [esperaLarga, setEsperaLarga] = React.useState(false);

  React.useEffect(() => {
    if (!cargando) return;
    const largo = window.setTimeout(() => setEsperaLarga(true), 1000);
    const fin = window.setTimeout(() => {
      setCargando(false);
      setEsperaLarga(false);
    }, 2500);
    return () => {
      window.clearTimeout(largo);
      window.clearTimeout(fin);
    };
  }, [cargando]);

  return (
    <BlockStack gap={5}>
      {/* Montado desde el principio: solo cambia su texto, y así se anuncia. */}
      <span role="status" className="sr-only">
        {esperaLarga ? "Cargando pedidos" : cargando ? "" : "Pedidos cargados"}
      </span>
      <InlineStack align="start" justify="between" gapX={4} gapY={2}>
        <Heading level={2} size="xl">
          Pedidos
        </Heading>
        {cargando ? (
          esperaLarga && <Skeleton className="h-8 w-32 rounded-md" />
        ) : (
          <Button size="sm" variant="outline" onClick={() => setCargando(true)}>
            Volver a cargar
          </Button>
        )}
      </InlineStack>
      {/* El primer segundo, solo el marco: una carga corta no parpadea. */}
      {cargando && !esperaLarga ? null : (
        <Section heading="Últimos pedidos">
          <BlockStack gap={3}>
            {cargando
              ? PEDIDOS.map((p) => <Skeleton key={p} className="h-5 w-3/4 rounded-sm" />)
              : PEDIDOS.map((p) => <Text key={p}>{p}</Text>)}
          </BlockStack>
        </Section>
      )}
    </BlockStack>
  );
};

type Errores = Partial<Record<"nombre" | "correo", string>>;

const validar = (nombre: string, correo: string): Errores => ({
  ...(nombre.trim() ? {} : { nombre: "Escriba el nombre del cliente" }),
  ...(/^\S+@\S+\.\S+$/.test(correo) ? {} : { correo: "Escriba un correo como ana@tienda.co" }),
});

/** Guardar solo por la barra, el resumen de errores con foco y confirmar al salir. */
const Formulario = () => {
  const [guardado, setGuardado] = React.useState({ nombre: "Ana Gómez", correo: "ana@tienda" });
  const [nombre, setNombre] = React.useState(guardado.nombre);
  const [correo, setCorreo] = React.useState(guardado.correo);
  const [errores, setErrores] = React.useState<Errores>({});
  const [saliendo, setSaliendo] = React.useState(false);
  const [intento, setIntento] = React.useState(0);
  const sucio = nombre !== guardado.nombre || correo !== guardado.correo;
  const lista = Object.entries(errores) as [keyof Errores, string][];

  const descartar = () => {
    setNombre(guardado.nombre);
    setCorreo(guardado.correo);
    setErrores({});
  };

  return (
    <BlockStack gap={5}>
      <SaveBar
        retain
        dirty={sucio}
        onSave={() => {
          const nuevos = validar(nombre, correo);
          setErrores(nuevos);
          if (Object.keys(nuevos).length > 0) {
            setIntento((n) => n + 1);
            return;
          }
          setGuardado({ nombre, correo });
          toast({ title: "Cliente guardado", description: "Ya se ve en sus pedidos" });
        }}
        onDiscard={descartar}
      />
      <SaveBarDiscardDialog
        open={saliendo}
        onCancel={() => setSaliendo(false)}
        onDiscard={() => {
          setSaliendo(false);
          descartar();
        }}
      />

      <InlineStack align="start" justify="between" gapX={4} gapY={2}>
        <Heading level={2} size="xl">
          Ana Gómez
        </Heading>
        {/* Hace de enlace del menú: con cambios, el enrutador pregunta antes de salir. */}
        <Button size="sm" variant="outline" onClick={() => (sucio ? setSaliendo(true) : null)}>
          Ir a pedidos
        </Button>
      </InlineStack>

      <ErrorSummary
        title={`Para guardar, haga ${lista.length} ${lista.length === 1 ? "cambio" : "cambios"}`}
        errors={lista.map(([campo, mensaje]) => ({ id: `estados-${campo}`, message: mensaje }))}
        submitCount={intento}
      />

      <Section heading="Datos del cliente">
        <BlockStack gap={3}>
          <Field id="estados-nombre" label="Nombre" error={errores.nombre}>
            {(props) => (
              <Input {...props} value={nombre} onChange={(e) => setNombre(e.target.value)} />
            )}
          </Field>
          <Field id="estados-correo" label="Correo" error={errores.correo}>
            {(props) => (
              <Input {...props} value={correo} onChange={(e) => setCorreo(e.target.value)} />
            )}
          </Field>
        </BlockStack>
      </Section>
    </BlockStack>
  );
};

/* Al crear no hay cambios sobre nada: la barra y la confirmación nombran lo nuevo. */
const TEXTOS_AL_CREAR = {
  message: "Cliente sin guardar",
  confirmTitle: "¿Descartar el cliente?",
  confirmDescription: "Lo que escribió se pierde y no se puede recuperar",
};

const Crear = () => {
  const [nombre, setNombre] = React.useState("");
  const [saliendo, setSaliendo] = React.useState(false);
  const sucio = nombre !== "";

  return (
    <BlockStack gap={5}>
      <SaveBar
        retain
        dirty={sucio}
        {...TEXTOS_AL_CREAR}
        onSave={() => {
          setNombre("");
          toast({ title: "Cliente creado", description: "Ya se ve en la lista de clientes" });
        }}
        onDiscard={() => setNombre("")}
      />
      <SaveBarDiscardDialog
        open={saliendo}
        confirmTitle={TEXTOS_AL_CREAR.confirmTitle}
        confirmDescription={TEXTOS_AL_CREAR.confirmDescription}
        onCancel={() => setSaliendo(false)}
        onDiscard={() => {
          setSaliendo(false);
          setNombre("");
        }}
      />

      <InlineStack align="start" justify="between" gapX={4} gapY={2}>
        <Heading level={2} size="xl">
          Cliente nuevo
        </Heading>
        <Button size="sm" variant="outline" onClick={() => (sucio ? setSaliendo(true) : null)}>
          Ir a clientes
        </Button>
      </InlineStack>

      <Section heading="Datos del cliente">
        <Field id="crear-nombre" label="Nombre">
          {(props) => (
            <Input {...props} value={nombre} onChange={(e) => setNombre(e.target.value)} />
          )}
        </Field>
      </Section>
    </BlockStack>
  );
};

const PantallaEstados = () => {
  const [estado, setEstado] = React.useState<Estado>("carga");
  const vacio =
    estado === "carga" || estado === "formulario" || estado === "crear"
      ? null
      : SIN_CONTENIDO[estado];

  return (
    <Container size="sm" gutter={false} className="flex flex-col gap-5">
      <Field id="estados-elegido" label="Estado que se muestra">
        {(props) => (
          <Select value={estado} onValueChange={(v) => setEstado(v as Estado)}>
            <SelectTrigger {...props} className="w-56">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="carga">Carga</SelectItem>
              <SelectItem value="fallo">No se pudo cargar</SelectItem>
              <SelectItem value="no-existe">No existe</SelectItem>
              <SelectItem value="sin-acceso">Sin acceso</SelectItem>
              <SelectItem value="formulario">Formulario con errores</SelectItem>
              <SelectItem value="crear">Crear</SelectItem>
            </SelectContent>
          </Select>
        )}
      </Field>

      {estado === "carga" ? <Carga /> : null}
      {estado === "formulario" ? <Formulario /> : null}
      {estado === "crear" ? <Crear /> : null}
      {vacio ? (
        <BlockStack gap={5}>
          {/* El marco se queda: título y navegación siguen; el hueco del contenido explica. */}
          <Heading level={2} size="xl">
            Pedidos
          </Heading>
          <Section accessibilityLabel={vacio.titulo}>
            <EmptyState>
              <EmptyStateMedia>
                {React.createElement(vacio.icono, {
                  className: "size-icon-xl",
                  "aria-hidden": true,
                })}
              </EmptyStateMedia>
              <EmptyStateTitle>{vacio.titulo}</EmptyStateTitle>
              <EmptyStateDescription>{vacio.texto}</EmptyStateDescription>
              <EmptyStateActions>
                <Button size="sm">{vacio.salida}</Button>
              </EmptyStateActions>
            </EmptyState>
          </Section>
        </BlockStack>
      ) : null}
    </Container>
  );
};

export default PantallaEstados;
