import { Plus } from "@calumet/elise-icons";
import { Badge } from "@calumet/elise-ui/badge";
import { Button } from "@calumet/elise-ui/button";
import { ButtonGroup } from "@calumet/elise-ui/button-group";
import { Clickable } from "@calumet/elise-ui/clickable";
import { Container } from "@calumet/elise-ui/container";
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateMedia,
  EmptyStateTitle,
} from "@calumet/elise-ui/empty-state";
import { Image } from "@calumet/elise-ui/image";
import { Link } from "@calumet/elise-ui/link";
import { SearchField, fold } from "@calumet/elise-ui/search-field";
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
  TableEmpty,
  TableHead,
  TableHeader,
  TableRow,
} from "@calumet/elise-ui/table";
import { Text } from "@calumet/elise-ui/text";
import { useState } from "react";

import { SinResultados } from "../../components/SinResultados";
import { muestra } from "./muestra";

const PRODUCTOS = [
  {
    id: "andes",
    nombre: "Café Andes",
    stock: 16,
    creado: "Hoy",
    estado: "Publicado",
    color: "#7c2d12",
  },
  {
    id: "cumbre",
    nombre: "Café Cumbre",
    stock: 9,
    creado: "Ayer",
    estado: "Publicado",
    color: "#0f766e",
  },
  {
    id: "niebla",
    nombre: "Café Niebla",
    stock: 25,
    creado: "La semana pasada",
    estado: "Borrador",
    color: "#334155",
  },
];

const PantallaListado = () => {
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("todos");
  const [vacio, setVacio] = useState(false);

  const filtrado = busqueda.trim().length > 0 || estado !== "todos";
  const filas = vacio
    ? []
    : PRODUCTOS.filter(
        (p) =>
          fold(p.nombre).includes(fold(busqueda.trim())) &&
          (estado === "todos" || p.estado === estado),
      );

  return (
    <Container size="lg" gutter={false} className="flex flex-col gap-5">
      <InlineStack as="header" align="start" justify="between" gapX={4} gapY={2}>
        {/* En una pantalla de verdad este título es el `h1`. Acá baja a `h2`
            porque la vitrina ya tiene el suyo. */}
        <Text as="h2" size="xl" weight="semibold">
          Productos
        </Text>
        <ButtonGroup>
          {/* El primero es del demo, para poder ver el catálogo vacío. */}
          <Button size="sm" variant="ghost" onClick={() => setVacio((v) => !v)}>
            {vacio ? "Devolver los productos" : "Vaciar el catálogo"}
          </Button>
          <Button size="sm" variant="outline">
            Exportar
          </Button>
          <Button size="sm" variant="outline">
            Importar
          </Button>
          <Button size="sm">Crear producto</Button>
        </ButtonGroup>
      </InlineStack>

      {vacio ? (
        <Section accessibilityLabel="Sin productos">
          <EmptyState>
            <EmptyStateMedia>
              <Plus className="size-icon-xl" aria-hidden />
            </EmptyStateMedia>
            <EmptyStateTitle>Empezá a cargar productos</EmptyStateTitle>
            <EmptyStateDescription>
              Creá y administrá el catálogo que van a ver tus clientes.
            </EmptyStateDescription>
            <EmptyStateActions>
              <Button size="sm" variant="outline">
                Cómo cargar un producto
              </Button>
              <Button size="sm">Crear producto</Button>
            </EmptyStateActions>
          </EmptyState>
        </Section>
      ) : (
        <Section accessibilityLabel="Tabla de productos" padding="none">
          <Table
            bare
            paginate
            hasNextPage
            paginationLabel={`1-${filas.length} de ${filas.length}`}
            filters={
              <div className="flex flex-wrap items-end gap-2">
                <SearchField
                  label="Buscar productos"
                  labelHidden
                  value={busqueda}
                  onValueChange={setBusqueda}
                  placeholder="Buscar productos"
                  className="max-w-72 flex-1 basis-48"
                />
                <Select value={estado} onValueChange={setEstado}>
                  <SelectTrigger width="auto" aria-label="Estado">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos los estados</SelectItem>
                    <SelectItem value="Publicado">Publicado</SelectItem>
                    <SelectItem value="Borrador">Borrador</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            }
            empty={filtrado && filas.length === 0}
          >
            <TableHeader>
              <TableRow>
                <TableHead listSlot="primary">Producto</TableHead>
                <TableHead format="numeric">Stock</TableHead>
                <TableHead>Creado</TableHead>
                <TableHead listSlot="secondary">Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filas.map((producto) => (
                <TableRow key={producto.id} clickDelegate={`producto-${producto.id}`}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Clickable
                        href="#pantallas"
                        border
                        radius="md"
                        overflowHidden
                        accessibilityLabel={`Foto de ${producto.nombre}`}
                        className="size-10 shrink-0"
                      >
                        <Image
                          fill
                          aspectRatio="1"
                          src={muestra("", producto.color, 80, 80)}
                          alt=""
                        />
                      </Clickable>
                      {/* La fila ya es el destino: el nombre no se subraya hasta apuntarlo. */}
                      <Link
                        id={`producto-${producto.id}`}
                        href="#pantallas"
                        tone="neutral"
                        underline="hover"
                        weight="medium"
                      >
                        {producto.nombre}
                      </Link>
                    </div>
                  </TableCell>
                  <TableCell>{producto.stock}</TableCell>
                  <TableCell>{producto.creado}</TableCell>
                  <TableCell>
                    <Badge tone={producto.estado === "Publicado" ? "success" : "neutral"}>
                      {producto.estado}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableEmpty>
              <SinResultados
                cosas="productos"
                busqueda={busqueda}
                onQuitar={() => setBusqueda("")}
              />
            </TableEmpty>
          </Table>
        </Section>
      )}
    </Container>
  );
};

export default PantallaListado;
