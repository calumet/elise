import { Button } from "@calumet/elise-ui/button";
import { Progress } from "@calumet/elise-ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@calumet/elise-ui/tabs";
import { Toggle, ToggleGroup } from "@calumet/elise-ui/toggle-group";
import { useState } from "react";

const FACULTADES = [
  "Todas",
  "Ingeniería",
  "Ciencias de la Salud",
  "Derecho",
  "Economía",
  "Educación",
  "Artes",
  "Ciencias Agrarias",
  "Ciencias Sociales",
  "Facultades y otras",
];

const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

const ComponentsSampler = () => {
  const [progress, setProgress] = useState(35);
  return (
    <div className="flex w-full max-w-2xl flex-col gap-8">
      <Tabs defaultValue="Todas">
        <TabsList variant="capsule" aria-label="Facultad">
          {FACULTADES.map((facultad) => (
            <TabsTrigger key={facultad} value={facultad}>
              {facultad}
            </TabsTrigger>
          ))}
        </TabsList>
        {FACULTADES.map((facultad) => (
          <TabsContent key={facultad} value={facultad} padding="none">
            <p className="text-sm text-muted-foreground">Escuelas de {facultad.toLowerCase()}.</p>
          </TabsContent>
        ))}
      </Tabs>
      <div className="flex max-w-sm flex-col gap-2">
        <h3 className="text-lg font-semibold">Horario</h3>
        <Tabs defaultValue="Lun">
          <TabsList variant="capsule" fill aria-label="Día">
            {DIAS.map((dia) => (
              <TabsTrigger key={dia} value={dia}>
                {dia}
              </TabsTrigger>
            ))}
          </TabsList>
          {DIAS.map((dia) => (
            <TabsContent key={dia} value={dia} padding="none">
              <p className="text-sm text-muted-foreground">Clases del {dia.toLowerCase()}.</p>
            </TabsContent>
          ))}
        </Tabs>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold">Profesores</h3>
        <Tabs defaultValue="todos">
          <TabsList flush aria-label="Vínculo">
            <TabsTrigger value="todos">Todos</TabsTrigger>
            <TabsTrigger value="planta">Planta</TabsTrigger>
            <TabsTrigger value="catedra">Cátedra</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <Tabs defaultValue="overview">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <p className="text-sm text-muted-foreground">
            Este sampler muestra Tabs, Progress y toggles usando los wrappers del design system.
          </p>
        </TabsContent>
        <TabsContent value="details">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-24 text-base text-muted-foreground">Progreso</span>
              <Progress value={progress} className="flex-1" />
              <Button
                size="sm"
                variant="outline"
                onClick={() => setProgress((p) => Math.min(100, p + 15))}
              >
                +15%
              </Button>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-base text-muted-foreground">Toggles</span>
              <ToggleGroup type="multiple">
                <Toggle value="bold">B</Toggle>
                <Toggle value="italic">I</Toggle>
                <Toggle value="underline">U</Toggle>
              </ToggleGroup>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ComponentsSampler;
