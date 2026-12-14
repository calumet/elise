import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@calumet/elise-ui/accordion";
import { Button } from "@calumet/elise-ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@calumet/elise-ui/collapsible";
import { Separator } from "@calumet/elise-ui/separator";
import { BlockStack } from "@calumet/elise-ui/stack";
import { Text } from "@calumet/elise-ui/text";
import { useState } from "react";

const AccordionCollapsibleDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <h3 className="text-base font-semibold text-muted-foreground">Accordion</h3>
        <Accordion
          type="single"
          collapsible
          className="w-full rounded-sm border border-border bg-card"
        >
          <AccordionItem value="item-1">
            <AccordionTrigger>¿Qué incluye Elise UI?</AccordionTrigger>
            <AccordionContent>
              Wrappers de Radix + Tailwind preset + tokens de diseño y utilidades
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>¿Puedo personalizarlo?</AccordionTrigger>
            <AccordionContent>Claro, ajuste los tokens y el preset según su marca</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <div className="space-y-3">
        <h3 className="text-base font-semibold text-muted-foreground">
          Accordion flush: la barra de sección en móvil
        </h3>
        <Accordion type="single" collapsible variant="flush">
          <AccordionItem value="seccion">
            <AccordionTrigger>
              <Text as="span" size="xs" tone="muted">
                Programas
              </Text>
              <Text as="span">Ingeniería de Sistemas</Text>
            </AccordionTrigger>
            <AccordionContent>
              <BlockStack gap={2}>
                <Text>Ingeniería de Sistemas</Text>
                <Text tone="muted">Maestría en Informática</Text>
                <Text tone="muted">Doctorado en Ingeniería</Text>
              </BlockStack>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <div className="space-y-3">
        <h3 className="text-base font-semibold text-muted-foreground">Collapsible</h3>
        <Collapsible
          open={open}
          onOpenChange={setOpen}
          className="rounded-sm border border-border bg-card p-3"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-base font-semibold">Notas rápidas</p>
              <p className="text-base text-muted-foreground">Expandible con texto auxiliar</p>
            </div>
            <CollapsibleTrigger asChild>
              <Button size="sm" variant="outline">
                {open ? "Ocultar" : "Mostrar"}
              </Button>
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent className="pt-3 text-base text-muted-foreground">
            <Separator className="mb-3" />
            Este bloque muestra cómo el Collapsible guarda el espacio y agrega contenido dinámico
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
};

export default AccordionCollapsibleDemo;
