import { Alert, AlertDescription, AlertTitle } from "@calumet/elise-ui/alert";
import { Button } from "@calumet/elise-ui/button";
import { MultiComboboxField, type ComboboxOption } from "@calumet/elise-ui/combobox";
import type { StoredFile } from "@calumet/elise-ui/file-field";
import {
  FileUpload,
  FileUploadItem,
  FileUploadList,
  ImageUpload,
  type RejectedFile,
} from "@calumet/elise-ui/file-upload";
import { Label } from "@calumet/elise-ui/label";
import { BlockStack, InlineStack } from "@calumet/elise-ui/stack";
import {
  Stepper,
  StepperDescription,
  StepperItem,
  StepperTitle,
  type StepStatus,
} from "@calumet/elise-ui/stepper";
import { Text } from "@calumet/elise-ui/text";
import { useState } from "react";

const tecnologias: ComboboxOption[] = [
  { value: "react", label: "React", group: "Frontend" },
  { value: "vue", label: "Vue", group: "Frontend" },
  { value: "svelte", label: "Svelte", group: "Frontend" },
  { value: "node", label: "Node.js", group: "Backend" },
  { value: "go", label: "Go", group: "Backend" },
  { value: "rust", label: "Rust", group: "Backend" },
  { value: "postgres", label: "PostgreSQL", group: "Datos" },
];

const PASOS = [
  { titulo: "Cuenta", descripcion: "Datos de acceso" },
  { titulo: "Organización", descripcion: "Nombre y dominio" },
  { titulo: "Equipo", descripcion: "Invite a su gente" },
  { titulo: "Listo", descripcion: "Revise y confirme" },
];

const BANNER_GUARDADO: StoredFile = {
  name: "admisiones-2027.svg",
  url: `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200"><rect width="400" height="200" fill="#0f766e"/><text x="200" y="110" font-family="sans-serif" font-size="28" fill="white" text-anchor="middle">Admisiones 2027</text></svg>`,
  )}`,
};

const CatalogoDemo = () => {
  const [stack, setStack] = useState<string[]>(["react", "node"]);
  const [archivos, setArchivos] = useState<{ id: string; file: File }[]>([]);
  const [rechazados, setRechazados] = useState<RejectedFile[]>([]);
  const [banner, setBanner] = useState<File | StoredFile>(BANNER_GUARDADO);
  const [portada, setPortada] = useState<File | null>(null);
  const [imagenRechazada, setImagenRechazada] = useState<RejectedFile>();
  const [paso, setPaso] = useState(1);

  const estado = (i: number): StepStatus =>
    i < paso ? "complete" : i === paso ? "current" : "upcoming";

  const motivo = (r: RejectedFile) =>
    r.reason === "size" ? "supera 1 MB" : r.reason === "type" ? "formato no admitido" : "rechazado";

  return (
    <BlockStack gap={8} className="w-full">
      <BlockStack gap={3} className="max-w-sm">
        <Text size="sm" weight="semibold">
          MultiComboboxField
        </Text>
        <BlockStack gap={2}>
          <Label htmlFor="mc-stack">Stack del proyecto</Label>
          <MultiComboboxField
            id="mc-stack"
            options={tecnologias}
            value={stack}
            onValueChange={setStack}
            placeholder="Elegir tecnologías"
            searchPlaceholder="Buscar…"
          />
          <Text size="xs" tone="muted">
            El panel se queda abierto al elegir. Los chips que no entran en el ancho se resumen con
            «+N».
          </Text>
        </BlockStack>
      </BlockStack>

      <BlockStack gap={3} className="max-w-md">
        <Text size="sm" weight="semibold">
          FileUpload
        </Text>
        <FileUpload
          multiple
          accept="image/*,.pdf"
          maxSize={1024 * 1024}
          hint="Imágenes o PDF, hasta 1 MB por archivo"
          onFiles={(aceptados, noAceptados) => {
            setArchivos((previos) => [
              ...previos,
              ...aceptados.map((file) => ({ id: crypto.randomUUID(), file })),
            ]);
            setRechazados(noAceptados);
          }}
        />
        {rechazados.length > 0 ? (
          <Alert tone="danger" onDismiss={() => setRechazados([])}>
            <AlertTitle>
              {rechazados.length === 1
                ? "No se pudo agregar 1 archivo"
                : `No se pudieron agregar ${rechazados.length} archivos`}
            </AlertTitle>
            <AlertDescription>
              {rechazados.length === 1
                ? `${rechazados[0].file.name} (${motivo(rechazados[0])})`
                : rechazados.map((r) => `${r.file.name} (${motivo(r)}).`).join(" ")}
            </AlertDescription>
          </Alert>
        ) : null}
        {archivos.length > 0 ? (
          <FileUploadList>
            {archivos.map(({ id, file }) => (
              <FileUploadItem
                key={id}
                name={file.name}
                size={file.size}
                onRemove={() => setArchivos((p) => p.filter((a) => a.id !== id))}
              />
            ))}
          </FileUploadList>
        ) : null}
      </BlockStack>

      <BlockStack gap={3} className="max-w-md">
        <Text size="sm" weight="semibold">
          ImageUpload
        </Text>
        <Text size="xs" tone="muted">
          El banner es obligatorio: solo se reemplaza. La portada se puede quitar.
        </Text>
        <ImageUpload
          aspectRatio={2}
          maxSize={1024 * 1024}
          hint="JPG, PNG o SVG, hasta 1 MB"
          value={banner}
          invalid={imagenRechazada !== undefined}
          onFiles={([elegida], [rechazada]) => {
            if (elegida) setBanner(elegida);
            setImagenRechazada(rechazada);
          }}
        />
        {imagenRechazada ? (
          <Alert tone="danger" onDismiss={() => setImagenRechazada(undefined)}>
            <AlertTitle>No se pudo usar esa imagen</AlertTitle>
            <AlertDescription>
              {imagenRechazada.file.name} ({motivo(imagenRechazada)})
            </AlertDescription>
          </Alert>
        ) : null}
        <ImageUpload
          aspectRatio="16 / 9"
          hint="Opcional"
          value={portada}
          onFiles={([elegida]) => {
            if (elegida) setPortada(elegida);
          }}
          onRemove={() => setPortada(null)}
        />
      </BlockStack>

      <BlockStack gap={4}>
        <Text size="sm" weight="semibold">
          Stepper
        </Text>
        <Stepper>
          {PASOS.map((p, i) => (
            <StepperItem
              key={p.titulo}
              status={estado(i)}
              indicator={estado(i) === "complete" ? undefined : i + 1}
              last={i === PASOS.length - 1}
            >
              <StepperTitle>{p.titulo}</StepperTitle>
              <StepperDescription>{p.descripcion}</StepperDescription>
            </StepperItem>
          ))}
        </Stepper>
        <InlineStack gap={2}>
          <Button
            size="sm"
            variant="outline"
            disabled={paso === 0}
            onClick={() => setPaso(paso - 1)}
          >
            Anterior
          </Button>
          <Button size="sm" disabled={paso === PASOS.length - 1} onClick={() => setPaso(paso + 1)}>
            Siguiente
          </Button>
        </InlineStack>

        <Stepper orientation="vertical" className="max-w-sm">
          {PASOS.slice(0, 3).map((p, i) => (
            <StepperItem
              key={p.titulo}
              status={estado(i)}
              indicator={estado(i) === "complete" ? undefined : i + 1}
              last={i === 2}
            >
              <StepperTitle>{p.titulo}</StepperTitle>
              <StepperDescription>{p.descripcion}</StepperDescription>
            </StepperItem>
          ))}
        </Stepper>
      </BlockStack>
    </BlockStack>
  );
};

export default CatalogoDemo;
