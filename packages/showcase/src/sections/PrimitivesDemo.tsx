import { CircleCheck } from "@calumet/elise-icons";
import { Badge } from "@calumet/elise-ui/badge";
import { Bleed } from "@calumet/elise-ui/bleed";
import { Box } from "@calumet/elise-ui/box";
import { Button } from "@calumet/elise-ui/button";
import { Chip } from "@calumet/elise-ui/chip";
import { Code } from "@calumet/elise-ui/code";
import { Grid } from "@calumet/elise-ui/grid";
import { Heading } from "@calumet/elise-ui/heading";
import { Kbd } from "@calumet/elise-ui/kbd";
import { Link } from "@calumet/elise-ui/link";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@calumet/elise-ui/pagination";
import { Separator } from "@calumet/elise-ui/separator";
import { BlockStack, InlineStack } from "@calumet/elise-ui/stack";
import { Text } from "@calumet/elise-ui/text";

const tamanos = ["3xl", "2xl", "xl", "lg", "base", "sm", "xs", "2xs"] as const;
const niveles = [1, 2, 3, 4, 5, 6] as const;

const PrimitivesDemo = () => (
  <BlockStack gap={8} className="w-full">
    <BlockStack gap={3}>
      <Text size="sm" weight="semibold">
        Text, con interlineado y tracking por tamaño
      </Text>
      <BlockStack gap={2}>
        {tamanos.map((size) => (
          <InlineStack key={size} gap={4} align="baseline">
            <Text size="2xs" tone="muted" family="mono" className="w-10 shrink-0">
              {size}
            </Text>
            <Text size={size} weight={size === "3xl" || size === "2xl" ? "bold" : "normal"}>
              Plataforma frontend de Calumet
            </Text>
          </InlineStack>
        ))}
      </BlockStack>
    </BlockStack>

    <BlockStack gap={3}>
      <Text size="sm" weight="semibold">
        Titular de portada, que crece desde md
      </Text>
      <Heading level={2} size="3xl" mdSize="6xl" data-testid="titular-portada">
        Escuela de Ingeniería de Sistemas
      </Heading>
      <Text size="xs" tone="muted">
        `size="3xl" mdSize="6xl"`: 30px en móvil y 60px desde md, con el espaciado entre letras que
        trae cada tamaño.
      </Text>
    </BlockStack>

    <BlockStack gap={3}>
      <Text size="sm" weight="semibold">
        Cifras del mismo ancho
      </Text>
      <InlineStack gap={8} align="start">
        {[false, true].map((tabular) => (
          <BlockStack
            key={String(tabular)}
            gap={1}
            data-testid={tabular ? "cifras-tabulares" : undefined}
          >
            {["6:00", "10:00", "11:11", "12:00"].map((hora) => (
              <Text key={hora} align="end" tabular={tabular}>
                {hora}
              </Text>
            ))}
          </BlockStack>
        ))}
      </InlineStack>
      <Text size="xs" tone="muted">
        A la derecha, `tabular`: el 1 ocupa lo mismo que el 0 y las horas quedan en columna.
      </Text>
    </BlockStack>

    <BlockStack gap={3}>
      <Text size="sm" weight="semibold">
        Heading, con la etiqueta y el tamaño atados a level
      </Text>
      <BlockStack gap={2}>
        {niveles.map((level) => (
          <InlineStack key={level} gap={4} align="baseline">
            <Text size="2xs" tone="muted" family="mono" className="w-10 shrink-0">
              h{level}
            </Text>
            <Heading level={level}>Plataforma frontend de Calumet</Heading>
          </InlineStack>
        ))}
      </BlockStack>
      <Text size="xs" tone="muted">
        Sale en <code>--font-display</code>, que cae en <code>--font-sans</code> mientras el tema no
        empareje dos familias.
      </Text>
    </BlockStack>

    <BlockStack gap={3}>
      <Text size="sm" weight="semibold">
        Box toma superficie, borde, radio y elevación de los tokens
      </Text>
      <Grid columns={1} smColumns={2} lgColumns={4} gap={4}>
        <Box padding={4} background="card" border radius="xl" shadow="sm">
          <Text size="sm">card + border + shadow</Text>
        </Box>
        <Box padding={4} background="muted" radius="xl">
          <Text size="sm">muted</Text>
        </Box>
        <Box padding={4} background="accent" radius="xl">
          <Text size="sm">accent</Text>
        </Box>
        <Box padding={4} border="strong" radius="xl">
          <Text size="sm">border-strong</Text>
        </Box>
      </Grid>
    </BlockStack>

    <BlockStack gap={3}>
      <Text size="sm" weight="semibold">
        Las superficies con escala propia: el mismo tone resuelve contra ellas
      </Text>
      <Grid columns={1} smColumns={3} gap={4}>
        {(["card", "sidebar", "inverse"] as const).map((superficie) => (
          <Box
            key={superficie}
            padding={4}
            background={superficie}
            border={superficie === "card"}
            radius="xl"
          >
            <BlockStack gap={2}>
              <Text size="sm" weight="semibold">
                {superficie}
              </Text>
              <Text size="sm" tone="muted">
                Texto secundario
              </Text>
              <Separator />
              <InlineStack gap={2} align="center">
                <CircleCheck className="size-icon-md text-success-subtle-foreground" aria-hidden />
                <Text size="sm">Tinta de estado</Text>
              </InlineStack>
            </BlockStack>
          </Box>
        ))}
      </Grid>
    </BlockStack>

    <BlockStack gap={3}>
      <Text size="sm" weight="semibold">
        Grid mobile-first, de 1 a 2 y a 3 columnas
      </Text>
      <Grid columns={1} smColumns={2} mdColumns={3} gap={3}>
        {["Diseño", "Ingeniería", "Producto", "Soporte", "Ventas", "Datos"].map((area) => (
          <Box key={area} padding={3} background="muted" radius="lg">
            <Text size="sm">{area}</Text>
          </Box>
        ))}
      </Grid>
    </BlockStack>

    <BlockStack gap={3}>
      <Text size="sm" weight="semibold">
        Bleed rompe el padding del contenedor
      </Text>
      <Grid columns={1} mdColumns={2} gap={4}>
        <Box background="card" border radius="xl" padding={4} overflowHidden>
          <BlockStack gap={3}>
            <InlineStack justify="between" gap={2}>
              <Text weight="semibold">Sin Bleed</Text>
              <Badge tone="neutral" size="sm">
                padding 4
              </Badge>
            </InlineStack>
            <Separator />
            <Text size="sm" tone="muted">
              El separador respeta el padding y no llega a los bordes.
            </Text>
          </BlockStack>
        </Box>
        <Box background="card" border radius="xl" padding={4} overflowHidden>
          <BlockStack gap={3}>
            <InlineStack justify="between" gap={2}>
              <Text weight="semibold">Con Bleed</Text>
              <Badge tone="brand" size="sm">
                x=4
              </Badge>
            </InlineStack>
            <Bleed x={4}>
              <Separator />
            </Bleed>
            <Text size="sm" tone="muted">
              El separador llega de borde a borde sin sacarle el padding a la Box.
            </Text>
          </BlockStack>
        </Box>
      </Grid>
    </BlockStack>

    <BlockStack gap={3}>
      <Text size="sm" weight="semibold">
        InlineStack, align y justify
      </Text>
      <Box padding={4} background="muted" radius="xl">
        <InlineStack gap={3} justify="between">
          <InlineStack gap={2}>
            <Badge tone="success">Activo</Badge>
            <Text size="sm" tone="muted">
              Actualizado hace 3 minutos
            </Text>
          </InlineStack>
          <InlineStack gap={2}>
            <Button size="sm" variant="ghost">
              Descartar
            </Button>
            <Button size="sm">Aplicar</Button>
          </InlineStack>
        </InlineStack>
      </Box>
    </BlockStack>

    <BlockStack gap={3}>
      <Text size="sm" weight="semibold">
        Badge contra Chip
      </Text>
      <Box padding={4} background="muted" radius="xl">
        <BlockStack gap={3}>
          <InlineStack gap={2} className="flex-wrap items-center">
            <Badge tone="success">Despachado</Badge>
            <Badge tone="warning">Pendiente</Badge>
            <Badge tone="danger">Vencido</Badge>
            <Text size="sm" tone="muted">
              lo afirma el sistema, con tono y sin quitar
            </Text>
          </InlineStack>
          <InlineStack gap={2} className="flex-wrap items-center">
            <Chip>frontend</Chip>
            <Chip onRemove={() => {}}>diseño</Chip>
            <Chip color="subdued" onRemove={() => {}}>
              borrador
            </Chip>
            <Chip color="strong" onRemove={() => {}}>
              urgente
            </Chip>
            <Text size="sm" tone="muted">
              lo puso alguien, sin tono y se quita
            </Text>
          </InlineStack>
        </BlockStack>
      </Box>
    </BlockStack>

    <BlockStack gap={3}>
      <Text size="sm" weight="semibold">
        Link, Code y Kbd
      </Text>
      <Box padding={4} background="muted" radius="xl">
        <BlockStack gap={3}>
          <Text size="base">
            Un <Link href="#primitivas">enlace normal</Link> va subrayado y en el color de marca. El{" "}
            <Link href="#primitivas" tone="neutral">
              neutro
            </Link>{" "}
            hereda el color de lo que lo rodea, para cuando teñirlo rompería el bloque. El{" "}
            <Link href="#primitivas" tone="critical">
              crítico
            </Link>{" "}
            lleva a algo que destruye. Abrir en{" "}
            <Link href="https://developer.mozilla.org/es/docs/Web/HTML/Element/a" target="_blank">
              otra pestaña
            </Link>{" "}
            añade su <Code>rel</Code> solo.
          </Text>
          <Text size="base">
            <Code>Code</Code> marca un identificador dentro de la frase, como{" "}
            <Code>listSlot=&quot;primary&quot;</Code>, y no se confunde con una tecla: para eso está{" "}
            <Kbd>Ctrl</Kbd> <Kbd>K</Kbd>, que va en relieve.
          </Text>
        </BlockStack>
      </Box>
    </BlockStack>

    <BlockStack gap={3}>
      <Text size="sm" weight="semibold">
        Un dato de máquina: con caja dentro de una frase, sin ella suelto
      </Text>
      <Box padding={4} background="card" border radius="xl">
        <BlockStack gap={3}>
          <Text size="base">
            El contenedor <Code>coma_test1</Code> no responde.
          </Text>
          <BlockStack gap={1}>
            <Text size="2xs" tone="muted">
              Ruta del despliegue
            </Text>
            <Text family="mono">/srv/app/coma_test1</Text>
          </BlockStack>
        </BlockStack>
      </Box>
    </BlockStack>

    <BlockStack gap={3}>
      <Text size="sm" weight="semibold">
        Paginación por enlaces: cada página tiene su dirección
      </Text>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#primitivas" />
          </PaginationItem>
          {[1, 2, 3].map((pagina) => (
            <PaginationItem key={pagina}>
              <PaginationLink href="#primitivas" isActive={pagina === 2}>
                {pagina}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext href="#primitivas" disabled />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </BlockStack>
  </BlockStack>
);

export default PrimitivesDemo;
