import { Ellipsis } from "@calumet/elise-icons";
import { Button } from "@calumet/elise-ui/button";
import { ButtonGroup } from "@calumet/elise-ui/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@calumet/elise-ui/dropdown-menu";
import type * as React from "react";

/** `peligro` va siempre en el menú, al final y en `danger`, como Eliminar. */
type Secundaria = { rotulo: string; peligro?: boolean };

/**
 * Las acciones de la cabecera de una pantalla. Por debajo de `sm` queda a la
 * vista la sólida, y las secundarias pasan a un único menú.
 */
export const AccionesDeCabecera = ({
  secundarias,
  solida,
  children,
}: {
  secundarias: Secundaria[];
  solida?: string;
  /** Lo que va antes de las acciones y no es una de ellas, como un control del demo. */
  children?: React.ReactNode;
}) => (
  <ButtonGroup>
    {children}
    {secundarias
      .filter(({ peligro }) => !peligro)
      .map(({ rotulo }) => (
        <Button key={rotulo} size="sm" variant="outline" className="max-sm:hidden">
          {rotulo}
        </Button>
      ))}
    {secundarias.length > 0 ? (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            size="icon-sm"
            variant="outline"
            aria-label="Más acciones"
            className={secundarias.some(({ peligro }) => peligro) ? undefined : "sm:hidden"}
          >
            <Ellipsis className="size-icon-md" aria-hidden />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {secundarias.map(({ rotulo, peligro }) => (
            <DropdownMenuItem
              key={rotulo}
              tone={peligro ? "danger" : undefined}
              className={peligro ? undefined : "sm:hidden"}
            >
              {rotulo}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    ) : null}
    {solida ? <Button size="sm">{solida}</Button> : null}
  </ButtonGroup>
);
