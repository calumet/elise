import { ChevronLeft, X } from "@calumet/elise-icons";
import { toast } from "@calumet/elise-toasts";
import { Badge } from "@calumet/elise-ui/badge";
import { Button } from "@calumet/elise-ui/button";
import { Checkbox } from "@calumet/elise-ui/checkbox";
import { Container } from "@calumet/elise-ui/container";
import { Field } from "@calumet/elise-ui/field";
import { Image } from "@calumet/elise-ui/image";
import { Input } from "@calumet/elise-ui/input";
import { Link } from "@calumet/elise-ui/link";
import { List, ListItem } from "@calumet/elise-ui/list";
import { NumberField } from "@calumet/elise-ui/number-field";
import { SaveBar } from "@calumet/elise-ui/save-bar";
import { SearchField } from "@calumet/elise-ui/search-field";
import { Section } from "@calumet/elise-ui/section";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@calumet/elise-ui/select";
import { InlineStack } from "@calumet/elise-ui/stack";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@calumet/elise-ui/table";
import { Text } from "@calumet/elise-ui/text";
import { Textarea } from "@calumet/elise-ui/textarea";
import * as React from "react";

import { AccionesDeCabecera } from "./AccionesDeCabecera";
import { muestra } from "./muestra";

const VARIANTES = [
  { id: "250", nombre: "Bolsa de 250 g", color: "#7c2d12" },
  { id: "1000", nombre: "Bolsa de 1 kg", color: "#0f766e" },
];

const PantallaFicha = () => {
  /* Un campo que cambia marca la ficha; descartar la vuelve a montar. */
  const [sucio, setSucio] = React.useState(false);
  const [version, setVersion] = React.useState(0);
  const marcar = () => setSucio(true);

  return (
    <Container size="lg" gutter={false} className="flex flex-col gap-5">
      <SaveBar
        retain
        dirty={sucio}
        onSave={() => {
          setSucio(false);
          toast({ title: "Producto guardado", description: "Ya se ve en la tienda" });
        }}
        onDiscard={() => {
          setSucio(false);
          setVersion((v) => v + 1);
        }}
      />
      <header className="flex flex-col gap-1">
        <div>
          <Link href="#pantallas" tone="neutral" className="inline-flex items-center gap-1 text-sm">
            <ChevronLeft className="size-icon-md" aria-hidden />
            Productos
          </Link>
        </div>
        <InlineStack align="start" justify="between" gapX={4} gapY={2}>
          <InlineStack gap={2} className="min-w-0">
            <Text as="h2" size="xl" weight="semibold">
              Café Andes
            </Text>
            <Badge tone="success">Publicado</Badge>
          </InlineStack>
          <AccionesDeCabecera
            secundarias={[{ rotulo: "Duplicar" }, { rotulo: "Eliminar", peligro: true }]}
          />
        </InlineStack>
      </header>

      <div
        key={version}
        className="ficha-con-apoyo"
        onChange={(e) => {
          /* Buscar entre las variantes no es un cambio de la ficha. */
          if ((e.target as HTMLInputElement).type !== "search") marcar();
        }}
      >
        <div className="flex min-w-0 flex-col gap-5">
          <Section heading="Información del producto">
            <div className="flex flex-col gap-3">
              <Field label="Nombre" description="Es el nombre que ven tus clientes al navegar.">
                {(props) => <Input {...props} defaultValue="Café Andes" />}
              </Field>
              <Field label="Descripción" description="Contá de dónde viene y a qué sabe.">
                {(props) => (
                  <Textarea {...props} defaultValue="Tostado medio, de finca, con notas a cacao." />
                )}
              </Field>
              <NumberField
                onValueChange={marcar}
                label="Precio"
                description="Se muestra con impuestos incluidos."
                prefix="$"
                defaultValue="9990"
                min={0}
              />
            </div>
          </Section>

          <Section heading="Variantes">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <SearchField
                  label="Buscar variantes"
                  labelHidden
                  placeholder="Buscar variantes"
                  className="min-w-0 flex-1"
                />
                <Button variant="outline">Agregar</Button>
              </div>

              <Table bare frameClassName="overflow-hidden rounded-lg border border-border">
                <TableHeader>
                  <TableRow>
                    <TableHead listSlot="primary">Variante</TableHead>
                    <TableHead>Acciones</TableHead>
                    <TableHead listSlot="secondary">
                      <span className="sr-only">Quitar</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {VARIANTES.map((variante) => (
                    <TableRow key={variante.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Image
                            src={muestra("", variante.color, 80, 80)}
                            alt=""
                            border
                            radius="md"
                            className="size-10 shrink-0"
                          />
                          {variante.nombre}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end">
                          <Link href="#pantallas">Vista previa</Link>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end">
                          <Button
                            size="icon-sm"
                            variant="ghost"
                            aria-label={`Quitar ${variante.nombre}`}
                          >
                            <X className="size-icon-md" aria-hidden />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Section>

          <Section heading="Ajustes del producto">
            <div className="flex flex-col gap-3">
              <Field label="Molienda">
                {(props) => (
                  <Select defaultValue="grano" onValueChange={marcar}>
                    <SelectTrigger {...props}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="grano">En grano</SelectItem>
                      <SelectItem value="filtro">Molido para filtro</SelectItem>
                      <SelectItem value="espresso">Molido para espresso</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </Field>
              <Field label="Depósito">
                {(props) => (
                  <Select defaultValue="central" onValueChange={marcar}>
                    <SelectTrigger {...props}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="central">Depósito central</SelectItem>
                      <SelectItem value="local">Local de la calle</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </Field>
              <NumberField
                onValueChange={marcar}
                label="Stock disponible"
                description="Se descuenta con cada pedido pagado."
                defaultValue="50"
                min={0}
                suffix="bolsas"
              />
              <Checkbox
                onCheckedChange={marcar}
                label="Vender sin stock"
                description="Permite comprar aunque el stock esté en cero."
              />
            </div>
          </Section>
        </div>

        <aside aria-label="Resumen del producto" className="flex min-w-0 flex-col gap-5">
          <Section heading="Resumen">
            <div className="flex flex-col gap-2">
              <Text size="base" weight="semibold">
                Café Andes
              </Text>
              <List>
                <ListItem>Tostado medio, de finca</ListItem>
                <ListItem>Dos variantes, de 250 g y de 1 kg</ListItem>
                <ListItem>Envío a todo el país</ListItem>
                <ListItem>
                  <span className="inline-flex items-center gap-2">
                    Estado actual:
                    <Badge tone="success">Publicado</Badge>
                  </span>
                </ListItem>
              </List>
            </div>
          </Section>
        </aside>
      </div>
    </Container>
  );
};

export default PantallaFicha;
