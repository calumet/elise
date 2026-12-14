import { ChevronRight, CreditCard, Package, Truck } from "@calumet/elise-icons";
import { toast } from "@calumet/elise-toasts";
import { Button } from "@calumet/elise-ui/button";
import { Checkbox } from "@calumet/elise-ui/checkbox";
import { CheckboxGroup } from "@calumet/elise-ui/checkbox-group";
import { Clickable } from "@calumet/elise-ui/clickable";
import { Container } from "@calumet/elise-ui/container";
import { Field } from "@calumet/elise-ui/field";
import { FileField, type StoredFile } from "@calumet/elise-ui/file-field";
import { Heading } from "@calumet/elise-ui/heading";
import { Input } from "@calumet/elise-ui/input";
import { RadioGroup, RadioGroupItem } from "@calumet/elise-ui/radio-group";
import { SaveBar } from "@calumet/elise-ui/save-bar";
import { Section } from "@calumet/elise-ui/section";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@calumet/elise-ui/select";
import { Separator } from "@calumet/elise-ui/separator";
import { Switch } from "@calumet/elise-ui/switch";
import { Text } from "@calumet/elise-ui/text";
import { ValueField } from "@calumet/elise-ui/value-field";
import * as React from "react";

const SUBPANTALLAS = [
  {
    href: "#pantallas",
    icono: Truck,
    titulo: "Envíos y entregas",
    detalle: "Métodos, tarifas, zonas y preparación de pedidos",
  },
  {
    href: "#pantallas",
    icono: Package,
    titulo: "Productos y catálogo",
    detalle: "Valores por defecto y cómo se muestran en la tienda",
  },
  {
    href: "#pantallas",
    icono: CreditCard,
    titulo: "Cobros",
    detalle: "Medios de pago, cuotas y comprobantes",
  },
];

const HERRAMIENTAS = [
  {
    titulo: "Restablecer los ajustes",
    detalle: "Devuelve todos los ajustes a su valor original. No se puede deshacer.",
    accion: "Restablecer",
    destructiva: true,
  },
  {
    titulo: "Exportar los ajustes",
    detalle: "Descargue una copia de la configuración actual",
    accion: "Exportar",
    destructiva: false,
  },
];

type Direccion = { nombre: string; calle: string; ciudad: string; pais: string };

type Valores = {
  nombre: string;
  direccion: Direccion | null;
  telefono: string;
  logo: File | StoredFile | null;
  moneda: string;
  frecuencia: string;
  avisos: Record<"pedidos" | "stock" | "reseñas" | "envios", boolean>;
};

const INICIALES: Valores = {
  nombre: "Calumet Café",
  direccion: null,
  telefono: "+54 11 5555 1234",
  logo: null,
  moneda: "ars",
  frecuencia: "inmediato",
  avisos: { pedidos: true, stock: false, reseñas: false, envios: false },
};

const PantallaAjustes = () => {
  /* La barra compara lo que hay con lo último guardado, como `isDirty`. */
  const [guardado, setGuardado] = React.useState(INICIALES);
  const [valores, setValores] = React.useState(INICIALES);
  const [guardando, setGuardando] = React.useState(false);
  /* Se aplica al pulsarlo: no pasa por la barra ni comparte sección con lo que sí. */
  const [abierta, setAbierta] = React.useState(true);
  /* El logo se compara por referencia: un `File` se serializa como `{}`. */
  const sucio =
    valores.logo !== guardado.logo ||
    JSON.stringify({ ...valores, logo: null }) !== JSON.stringify({ ...guardado, logo: null });
  const poner = <K extends keyof Valores>(clave: K, valor: Valores[K]) =>
    setValores((previo) => ({ ...previo, [clave]: valor }));
  const avisar = (clave: keyof Valores["avisos"]) => (marcado: boolean | "indeterminate") =>
    setValores((previo) => ({
      ...previo,
      avisos: { ...previo.avisos, [clave]: marcado === true },
    }));

  const [borrador, setBorrador] = React.useState<Direccion>({
    nombre: "Calumet Café SAS",
    calle: "Av. Rivadavia 1234, piso 3",
    ciudad: "Medellín, ANT",
    pais: "Colombia",
  });
  const campo = (clave: keyof Direccion) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setBorrador((previo) => ({ ...previo, [clave]: e.target.value }));

  const [errorLogo, setErrorLogo] = React.useState<string>();

  return (
    /* El ancho baja a `sm`: una pantalla de ajustes es una columna de
     formularios, y más ancha deja los campos más largos que lo que se escribe
     en ellos. */
    <Container size="sm" gutter={false} className="flex flex-col gap-5">
      <SaveBar
        retain
        dirty={sucio}
        saving={guardando}
        onSave={() => {
          setGuardando(true);
          window.setTimeout(() => {
            setGuardando(false);
            setGuardado(valores);
            toast({ title: "Ajustes guardados", description: "Ya se ven en la tienda" });
          }, 900);
        }}
        onDiscard={() => setValores(guardado)}
      />
      <header>
        <Heading level={2} size="xl">
          Ajustes
        </Heading>
      </header>

      <Section heading="Información de la tienda">
        <div className="flex flex-col gap-3">
          <Field label="Nombre de la tienda">
            {(props) => (
              <Input
                {...props}
                value={valores.nombre}
                onChange={(e) => poner("nombre", e.target.value)}
              />
            )}
          </Field>
          <ValueField
            label="Dirección comercial"
            description="La que sale en las facturas"
            addLabel="Agregar dirección"
            editorDescription="Se guarda con el resto de los ajustes"
            lines={valores.direccion ?? undefined}
            onDone={() => {
              poner("direccion", borrador);
            }}
            onClear={() => {
              poner("direccion", null);
            }}
          >
            <div className="flex flex-col gap-3">
              <Field label="Nombre o razón social">
                {(props) => <Input {...props} value={borrador.nombre} onChange={campo("nombre")} />}
              </Field>
              <Field label="Dirección">
                {(props) => <Input {...props} value={borrador.calle} onChange={campo("calle")} />}
              </Field>
              <Field label="Ciudad">
                {(props) => <Input {...props} value={borrador.ciudad} onChange={campo("ciudad")} />}
              </Field>
              <Field label="País">
                {(props) => <Input {...props} value={borrador.pais} onChange={campo("pais")} />}
              </Field>
            </div>
          </ValueField>
          <Field label="Teléfono">
            {(props) => (
              <Input
                {...props}
                value={valores.telefono}
                onChange={(e) => poner("telefono", e.target.value)}
              />
            )}
          </Field>
          <FileField
            label="Logo de la tienda"
            description="SVG o PNG, hasta 2 MB. Se ve en la cabecera y en las facturas."
            accept="image/*"
            maxSize={2 * 1024 * 1024}
            value={valores.logo}
            error={errorLogo}
            emptyLabel="Todavía no hay logo"
            onChange={(archivo) => {
              poner("logo", archivo);
              setErrorLogo(undefined);
            }}
            onReject={({ file, reason }) =>
              setErrorLogo(
                reason === "size"
                  ? `El archivo pesa ${(file.size / 1024 / 1024).toFixed(1)} MB y el máximo es 2 MB`
                  : "Elija una imagen SVG o PNG",
              )
            }
          />
          <RadioGroup
            label="Moneda principal"
            value={valores.moneda}
            onValueChange={(v) => poner("moneda", v)}
          >
            <RadioGroupItem value="ars" label="Peso argentino ($)" />
            <RadioGroupItem value="usd" label="Dólar estadounidense (US$)" />
            <RadioGroupItem value="eur" label="Euro (€)" />
          </RadioGroup>
        </div>
      </Section>

      <Section heading="Disponibilidad">
        <Switch
          label="Recibir pedidos"
          description="Con la tienda cerrada, los clientes ven el catálogo pero no pueden comprar"
          checked={abierta}
          onCheckedChange={setAbierta}
        />
      </Section>

      <Section heading="Notificaciones">
        <div className="flex flex-col gap-3">
          <Field label="Cada cuánto recibir avisos">
            {(props) => (
              <Select value={valores.frecuencia} onValueChange={(v) => poner("frecuencia", v)}>
                <SelectTrigger {...props}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inmediato">Al momento</SelectItem>
                  <SelectItem value="hora">Un resumen por hora</SelectItem>
                  <SelectItem value="dia">Un resumen por día</SelectItem>
                </SelectContent>
              </Select>
            )}
          </Field>
          <CheckboxGroup label="Qué avisos recibir" description="Los avisos de cobro no se apagan">
            <Checkbox
              name="pedidos"
              label="Pedidos nuevos"
              checked={valores.avisos.pedidos}
              onCheckedChange={avisar("pedidos")}
            />
            <Checkbox
              name="stock"
              checked={valores.avisos.stock}
              label="Stock bajo"
              onCheckedChange={avisar("stock")}
            />
            <Checkbox
              name="reseñas"
              checked={valores.avisos.reseñas}
              label="Reseñas de clientes"
              onCheckedChange={avisar("reseñas")}
            />
            <Checkbox
              name="envios"
              checked={valores.avisos.envios}
              label="Cambios en los envíos"
              onCheckedChange={avisar("envios")}
            />
          </CheckboxGroup>
        </div>
      </Section>

      {/* Las filas van en una caja con borde dentro de la sección, no pegadas a
        su filo: la sección conserva su relleno y el filete entre filas queda
        por dentro del borde. */}
      <Section heading="Preferencias">
        <div className="overflow-hidden rounded-lg border border-border">
          {SUBPANTALLAS.map((destino, n) => (
            <div key={destino.titulo}>
              {n > 0 ? (
                <div className="px-3">
                  <Separator />
                </div>
              ) : null}
              <Clickable
                href={destino.href}
                padding={3}
                accessibilityLabel={`Abrir ${destino.titulo}`}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3"
              >
                <destino.icono className="size-icon-lg text-muted-foreground" aria-hidden />
                <div className="flex min-w-0 flex-col">
                  <Text size="sm" weight="semibold">
                    {destino.titulo}
                  </Text>
                  <Text size="sm" tone="muted">
                    {destino.detalle}
                  </Text>
                </div>
                <ChevronRight className="size-icon-md text-muted-foreground" aria-hidden />
              </Clickable>
            </div>
          ))}
        </div>
      </Section>

      {/* Lo que destruye va al final y en su propia sección. */}
      <Section heading="Herramientas">
        <div className="overflow-hidden rounded-lg border border-border">
          {HERRAMIENTAS.map((herramienta, n) => (
            <div key={herramienta.titulo}>
              {n > 0 ? (
                <div className="px-3">
                  <Separator />
                </div>
              ) : null}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3">
                <div className="flex min-w-0 flex-1 basis-60 flex-col">
                  <Text size="sm" weight="semibold">
                    {herramienta.titulo}
                  </Text>
                  <Text size="sm" tone="muted">
                    {herramienta.detalle}
                  </Text>
                </div>
                <Button
                  size="sm"
                  variant={herramienta.destructiva ? "solid" : "outline"}
                  tone={herramienta.destructiva ? "danger" : undefined}
                >
                  {herramienta.accion}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </Container>
  );
};

export default PantallaAjustes;
