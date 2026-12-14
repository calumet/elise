import { AtSign, Share2 } from "@calumet/elise-icons";
import { Button } from "@calumet/elise-ui/button";
import { DropdownMenuItem, DropdownMenuSeparator } from "@calumet/elise-ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuArea,
  NavigationMenuContent,
  NavigationMenuDrawerFooter,
  NavigationMenuDrawerHeader,
  NavigationMenuGroup,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuToggle,
  NavigationMenuTrigger,
} from "@calumet/elise-ui/navigation-menu";
import { Text } from "@calumet/elise-ui/text";
import { UserMenu } from "@calumet/elise-ui/user-menu";
import { useState } from "react";

type Entrada = string | { rotulo: string; detalle: string };

const rotuloDe = (entrada: Entrada) => (typeof entrada === "string" ? entrada : entrada.rotulo);

type Seccion = {
  nombre: string;
  columnas: { titulo?: string; entradas: Entrada[] }[];
  ancha?: boolean;
};

const SECCIONES: Seccion[] = [
  {
    nombre: "Nuestra Escuela",
    ancha: true,
    columnas: [
      { titulo: "La escuela", entradas: ["Reseña histórica", "Misión y visión", "Organigrama"] },
      { titulo: "Programas", entradas: ["Ingeniería de Sistemas", "Maestría", "Doctorado"] },
      { titulo: "Trámites", entradas: ["Certificados", "Homologaciones", "Calendario"] },
    ],
  },
  {
    /* Con detalle, que es lo que pide un cajón de móvil con sitio de sobra. */
    nombre: "Nuestra Gente",
    columnas: [
      {
        entradas: [
          { rotulo: "Profesores", detalle: "Planta docente y áreas de trabajo" },
          { rotulo: "Administrativos", detalle: "Quién resuelve cada trámite" },
          { rotulo: "Egresados", detalle: "Red de egresados y bolsa de empleo" },
        ],
      },
    ],
  },
  {
    /* Dos columnas, para que el rótulo caiga a media lista. */
    nombre: "Pregrado",
    columnas: [
      { entradas: ["Ingeniería Biomédica", "Ingeniería de Sistemas", "Planes de estudio"] },
      {
        titulo: "Reglamentos de pregrado",
        entradas: ["Reglamento Académico Estudiantil", "Reglamento de Trabajos de Grado"],
      },
    ],
  },
  { nombre: "Posgrados", columnas: [{ entradas: ["Maestría", "Doctorado", "Especializaciones"] }] },
  {
    nombre: "Trabajos de Grado",
    ancha: true,
    columnas: [
      { titulo: "Para estudiantes", entradas: ["Cómo inscribir", "Formatos", "Plazos"] },
      { titulo: "Para directores", entradas: ["Dirigir un trabajo", "Evaluar", "Actas"] },
    ],
  },
  { nombre: "Investigación", columnas: [{ entradas: ["Grupos", "Semilleros", "Publicaciones"] }] },
  { nombre: "Extensión", columnas: [{ entradas: ["Educación continua", "Convenios"] }] },
  {
    nombre: "Calidad",
    columnas: [{ entradas: ["Proceso de Autoevaluación ABET", "Acreditación"] }],
  },
  { nombre: "Comunicación", columnas: [{ entradas: ["Noticias", "Eventos", "Contacto"] }] },
];

const secciones = SECCIONES.map((seccion) => (
  <NavigationMenuItem key={seccion.nombre}>
    <NavigationMenuTrigger>{seccion.nombre}</NavigationMenuTrigger>
    <NavigationMenuContent align={seccion.ancha ? "full" : "start"}>
      {seccion.columnas.map((columna) => (
        <NavigationMenuGroup
          key={columna.titulo ?? columna.entradas.map(rotuloDe).join("|")}
          label={columna.titulo}
        >
          {columna.entradas.map((entrada) => {
            const suelta = typeof entrada === "string";
            return (
              <NavigationMenuLink
                key={suelta ? entrada : entrada.rotulo}
                href="#portal"
                description={suelta ? undefined : entrada.detalle}
              >
                {suelta ? entrada : entrada.rotulo}
              </NavigationMenuLink>
            );
          })}
        </NavigationMenuGroup>
      ))}
    </NavigationMenuContent>
  </NavigationMenuItem>
));

/**
 * El header del portal de escuelas: nueve secciones, unas con megamenú y otras
 * con un menú corriente, y la marca y la cuenta en la misma línea. Es el caso
 * que obliga a la fila a agrupar, y el que necesita el `UserMenu` sin montar un
 * `AppShell` y sobre una franja clara.
 *
 * Debajo, la misma fila dentro de un riel de la aplicación: el riel se ciñe a lo
 * que cabe y `NavigationMenuArea` es el sitio contra el que se cuenta.
 */
const PortalHeaderDemo = (): React.JSX.Element => (
  <div className="flex w-full flex-col gap-6">
    <PortalHeader />
    <div className="w-full overflow-hidden rounded-xl border border-border bg-muted">
      <NavigationMenu variant="plain">
        <div className="flex flex-wrap items-center gap-3 px-4 py-3">
          <Text weight="bold" size="lg" className="flex-1 basis-0">
            EISI
          </Text>
          <NavigationMenuArea className="grow-4 basis-0 max-md:contents md:flex md:justify-center">
            <div className="max-md:contents md:rounded-full md:bg-card md:p-1 md:shadow-xs md:ring-1 md:ring-border md:has-data-unmeasured:invisible">
              <NavigationMenuList className="md:mx-0">{secciones}</NavigationMenuList>
            </div>
          </NavigationMenuArea>
          <div className="flex flex-1 basis-0 justify-end">
            <NavigationMenuToggle />
          </div>
        </div>
      </NavigationMenu>
      <div className="h-[30rem]" />
    </div>
  </div>
);

const PortalHeader = (): React.JSX.Element => {
  const [abierto, setAbierto] = useState(false);
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card">
      <Text size="xs" tone="muted" className="px-4 pt-2">
        Despliegue de móvil {abierto ? "abierto" : "cerrado"}, leído con onDrawerOpenChange
      </Text>
      <NavigationMenu variant="plain" drawerOpen={abierto} onDrawerOpenChange={setAbierto}>
        <div className="flex flex-wrap items-center gap-3 px-4 py-3">
          <Text weight="bold" size="lg" className="shrink-0">
            EISI
          </Text>
          <NavigationMenuList>
            <NavigationMenuDrawerHeader>
              <Button variant="ghost" size="icon-sm" aria-label="Redes">
                <Share2 />
              </Button>
              <Button variant="ghost" size="icon-sm" aria-label="Escribir a la escuela">
                <AtSign />
              </Button>
              <div className="ms-auto flex items-center gap-2">
                <Button variant="outline" size="sm">
                  Registrarse
                </Button>
                <Button size="sm">Ingresar</Button>
              </div>
            </NavigationMenuDrawerHeader>

            {secciones}

            <NavigationMenuDrawerFooter>
              <Text size="xs" tone="muted">
                Universidad Industrial de Santander
              </Text>
            </NavigationMenuDrawerFooter>
          </NavigationMenuList>
          <UserMenu name="Juan Lipez" detail="Estudiante de pregrado">
            <DropdownMenuItem>Mi perfil</DropdownMenuItem>
            <DropdownMenuItem>Mis trámites</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Cerrar sesión</DropdownMenuItem>
          </UserMenu>
          <NavigationMenuToggle />
        </div>
      </NavigationMenu>
      <div className="h-[30rem] bg-background" />
    </div>
  );
};

export default PortalHeaderDemo;
