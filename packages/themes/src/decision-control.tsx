/**
 * El control de una decisión de apariencia: su rótulo, su línea de ayuda y la
 * muestra con la que se elige.
 *
 * Las opciones se dibujan solas con lo que ellas mismas escriben: la miniatura
 * de «esquinas redondas» sale redonda porque su valor es el radio, no porque
 * alguien la haya dibujado aparte. Por eso el control no sabe de tokens y aun
 * así enseña lo que hace cada opción.
 *
 * @module
 */

import { ColorPicker } from "@calumet/elise-ui/color-picker";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@calumet/elise-ui/combobox";
import { Popover, PopoverContent, PopoverTrigger } from "@calumet/elise-ui/popover";
import * as React from "react";

import { format, parse, toHex } from "./color";
import { set, type ChoiceDecision, type ColorDecision, type Decision } from "./decisions";
import { useLabel } from "./i18n";
import { sheetOf } from "./sheet";
import type { EliseTheme } from "./theme";
import { lightTheme, type EliseVar } from "./tokens.generated";

/** Props de {@link DecisionControl}. */
export type DecisionControlProps = {
  decision: Decision;
  /** El tema en curso, del que sale lo que está elegido. */
  value: EliseTheme;
  onChange: (theme: EliseTheme) => void;
};

const LABEL = "text-sm font-semibold text-foreground";
const HELP = "text-xs leading-snug text-muted-foreground";

const REFERENCE = /^var\((--[a-z0-9-]+)\)$/;

/* Las referencias se resuelven en el tema que la opción deja, no en el que hay. */
const varOf = (theme: EliseTheme, name: EliseVar): string => {
  const value = theme[name] ?? lightTheme[name];
  const reference = REFERENCE.exec(value);
  return reference ? (theme[reference[1] as EliseVar] ?? value) : value;
};

const Shape = ({ shape, theme }: { shape: string; theme: EliseTheme }): React.JSX.Element => {
  const of = (name: EliseVar) => varOf(theme, name);

  if (shape === "corner") {
    return (
      <span className="flex h-11 items-center justify-center rounded-md bg-muted">
        <span
          className="h-6 w-10 border border-border-strong bg-card"
          style={{ borderRadius: of("--radius") }}
        />
      </span>
    );
  }

  if (shape === "rows") {
    return (
      <span
        className="flex h-11 flex-col justify-center rounded-md bg-muted px-2"
        style={{ gap: `calc(${of("--spacing")} * 2)` }}
      >
        <span className="h-1 rounded-xs bg-border-strong" />
        <span className="h-1 w-3/4 rounded-xs bg-border-strong" />
        <span className="h-1 w-3/5 rounded-xs bg-border-strong" />
      </span>
    );
  }

  if (shape === "lines") {
    return (
      <span className="flex h-11 flex-col justify-center gap-1.5 rounded-md bg-muted px-2">
        <span className="h-3.5 rounded-xs border bg-card" style={{ borderColor: of("--border") }} />
        <span className="h-3.5 rounded-xs border bg-card" style={{ borderColor: of("--input") }} />
      </span>
    );
  }

  if (shape === "card") {
    return (
      <span className="flex h-11 items-center justify-center rounded-md bg-muted px-2">
        <span
          className="h-7 w-full rounded-md border border-border bg-card"
          style={{ boxShadow: of("--shadow-sm") }}
        />
      </span>
    );
  }

  if (shape === "page") {
    return (
      <span
        className="flex h-13 flex-col gap-1 rounded-md p-1.5"
        style={{ background: of("--canvas") }}
      >
        <span
          className="flex h-3.5 items-center gap-1 rounded-xs border px-1"
          style={{ background: of("--card"), borderColor: of("--border") }}
        >
          <span className="h-1 w-1/3 rounded-xs" style={{ background: of("--foreground") }} />
        </span>
        <span
          className="flex flex-1 flex-col justify-center gap-1 rounded-xs border px-1"
          style={{ background: of("--card"), borderColor: of("--border") }}
        >
          <span className="h-1 w-3/4 rounded-xs" style={{ background: of("--muted-foreground") }} />
          <span className="h-1 w-1/2 rounded-xs" style={{ background: of("--muted-foreground") }} />
        </span>
      </span>
    );
  }

  if (shape === "rail") {
    return (
      <span className="flex h-13 gap-1 rounded-md p-1.5" style={{ background: of("--canvas") }}>
        <span
          className="flex w-9 flex-col gap-1 rounded-xs p-1"
          style={{ background: of("--sidebar") }}
        >
          <span className="h-1 rounded-xs" style={{ background: of("--sidebar-foreground") }} />
          <span
            className="h-1 w-3/4 rounded-xs"
            style={{ background: of("--sidebar-muted-foreground") }}
          />
          <span
            className="h-1 w-4/5 rounded-xs"
            style={{ background: of("--sidebar-muted-foreground") }}
          />
        </span>
        <span
          className="flex-1 rounded-xs border"
          style={{ background: of("--card"), borderColor: of("--border") }}
        />
      </span>
    );
  }

  const family = of("--font-display");
  return (
    <span className="flex h-11 items-center justify-center rounded-md bg-muted">
      <span className="text-xl font-semibold text-foreground" style={{ fontFamily: family }}>
        Aa
      </span>
    </span>
  );
};

/* La rejilla y el radio de la miniatura no siguen a la opción: la densidad la dejaría en medios píxeles. */
const Preview = ({ shape, theme }: { shape: string; theme: EliseTheme }): React.JSX.Element => {
  const { "--spacing": _spacing, "--radius": _radius, ...scope } = theme;
  return (
    <span className="contents" style={scope as React.CSSProperties}>
      <Shape shape={shape} theme={theme} />
    </span>
  );
};

const Head = ({ decision }: { decision: Decision }) => {
  const label = useLabel(`${decision.id}.label`, decision.label);
  const help = useLabel(`${decision.id}.description`, decision.description);
  return (
    <span className="flex flex-col gap-0.5">
      <span className={LABEL}>{label}</span>
      {decision.description ? <span className={HELP}>{help}</span> : null}
    </span>
  );
};

const OptionLabel = ({
  decision,
  option,
  selected,
}: {
  decision: Decision;
  option: { id: string; label: string };
  selected: boolean;
}) => (
  <span
    className={`text-2xs ${selected ? "font-medium text-foreground" : "text-muted-foreground"}`}
  >
    {useLabel(`${decision.id}.${option.id}`, option.label)}
  </span>
);

/* Columnas según el ancho del contenedor. Cada escalón entra cuando caben tarjetas de 5.75rem, o sea
   n·5.75rem más n−1 huecos de `gap-2` con la densidad por defecto. Cuatro opciones quedan en 2 y 2,
   nunca en 3 y 1; tres o cinco sí dejan una fila incompleta. Fuera de esta tabla, `columns` va tal
   cual. */
const COLUMNS_BY_WIDTH: Record<number, string> = {
  2: "grid-cols-1 @min-[12rem]:grid-cols-2",
  3: "grid-cols-1 @min-[12rem]:grid-cols-2 @min-[18.25rem]:grid-cols-3",
  4: "grid-cols-1 @min-[12rem]:grid-cols-2 @min-[24.5rem]:grid-cols-4",
  5: "grid-cols-1 @min-[12rem]:grid-cols-2 @min-[18.25rem]:grid-cols-3 @min-[30.75rem]:grid-cols-5",
  6: "grid-cols-1 @min-[12rem]:grid-cols-2 @min-[18.25rem]:grid-cols-3 @min-[37rem]:grid-cols-6",
};

/* Diez fichas no caben en un sidebar, y el nombre ya se lee en su propia letra. */
const MANY = 6;

const FromList = ({
  decision,
  value,
  onChange,
}: DecisionControlProps & { decision: ChoiceDecision }) => {
  const chosen = decision.read(value);
  const current = decision.options.find((option) => option.id === chosen);
  const search = useLabel("list.search", "Type to search");
  const empty = useLabel("list.empty", "Nothing matches");

  const familyOf = (id: string) => Object.values(decision.apply(id, value))[0];

  return (
    <div className="flex flex-col gap-3">
      <Head decision={decision} />
      <Combobox value={chosen} onValueChange={(next) => onChange(set(decision, value, next))}>
        <ComboboxTrigger>
          <ComboboxValue>
            <span style={{ fontFamily: current ? familyOf(current.id) : undefined }}>
              {current?.label}
            </span>
          </ComboboxValue>
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput placeholder={search} />
          <ComboboxList>
            <ComboboxEmpty>{empty}</ComboboxEmpty>
            {decision.options.map((option) => (
              /* El valor es el id, así que el nombre entra como término extra. */
              <ComboboxItem key={option.id} value={option.id} keywords={[option.label]}>
                <span style={{ fontFamily: familyOf(option.id) }}>{option.label}</span>
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
};

const Choice = ({
  decision,
  value,
  onChange,
}: DecisionControlProps & { decision: ChoiceDecision }) => {
  const chosen = decision.read(value);

  if (decision.options.length > MANY) {
    return <FromList decision={decision} value={value} onChange={onChange} />;
  }

  const columns = decision.columns ?? decision.options.length;

  return (
    <div className="@container flex flex-col gap-3">
      <Head decision={decision} />
      <div
        className={`grid gap-2 ${COLUMNS_BY_WIDTH[columns] ?? ""}`}
        style={
          COLUMNS_BY_WIDTH[columns]
            ? undefined
            : { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }
        }
      >
        {decision.options.map((option) => {
          const selected = option.id === chosen;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(set(decision, value, option.id))}
              className={`flex cursor-pointer flex-col gap-2 rounded-lg border bg-card p-2 text-left transition-[box-shadow,border-color] duration-(--duration-fast) focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none ${
                selected
                  ? "border-primary-subtle-foreground ring-2 ring-primary-subtle-foreground"
                  : "border-border hover:border-border-strong"
              }`}
            >
              <Preview
                shape={decision.shape ?? "card"}
                theme={{ ...sheetOf(value), ...set(decision, value, option.id) }}
              />
              <OptionLabel decision={decision} option={option} selected={selected} />
            </button>
          );
        })}
      </div>
    </div>
  );
};

const Swatch = ({
  decision,
  value,
  onChange,
  children,
}: DecisionControlProps & { decision: ColorDecision; children: React.ReactNode }) => {
  const current = decision.read(value);

  const hex = React.useMemo(() => {
    const parsed = parse(current);
    return parsed ? toHex(parsed) : "#000000";
  }, [current]);

  const commit = (next: string) => {
    const parsed = parse(next);
    if (parsed) onChange(set(decision, value, format(parsed)));
  };

  return (
    <Popover>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent className="w-auto p-3" align="start">
        <ColorPicker value={hex} onValueCommit={commit} />
      </PopoverContent>
    </Popover>
  );
};

const Color = ({
  decision,
  value,
  onChange,
}: DecisionControlProps & { decision: ColorDecision }) => {
  const [fill, inkVar, accent] = decision.preview;
  const sheet = sheetOf(value);
  const of = (name: keyof EliseTheme) => value[name] ?? sheet[name as EliseVar] ?? `var(${name})`;
  const label = useLabel(`${decision.id}.label`, decision.label);
  const change = useLabel("change", "Change");
  const hex = React.useMemo(() => {
    const parsed = parse(decision.read(value));
    return parsed ? toHex(parsed) : "";
  }, [decision, value]);

  if (decision.compact) {
    return (
      <Swatch decision={decision} value={value} onChange={onChange}>
        <button
          type="button"
          className="flex cursor-pointer items-center gap-2 rounded-full border px-2.5 py-1.5 text-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
          style={{
            ...(sheet as React.CSSProperties),
            ...(value as React.CSSProperties),
            background: `var(${fill})`,
            color: `var(${inkVar})`,
            borderColor: `color-mix(in oklab, var(${inkVar}) 20%, transparent)`,
          }}
        >
          <span
            className="size-2 shrink-0 rounded-full"
            style={{ background: `var(${accent})` }}
            aria-hidden="true"
          />
          {label}
        </button>
      </Swatch>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <Head decision={decision} />
      <Swatch decision={decision} value={value} onChange={onChange}>
        <button
          type="button"
          className="flex w-full cursor-pointer items-center gap-3 rounded-md border border-input bg-card p-2 text-left transition-[border-color] duration-(--duration-fast) hover:border-border-strong focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <span
            className="size-9 shrink-0 rounded-sm border border-border-strong"
            style={{ background: of(decision.ramp[0]) }}
            aria-hidden="true"
          />
          <span className="flex min-w-0 flex-1 flex-col gap-1.5">
            <span className="truncate font-mono text-xs text-muted-foreground uppercase">
              {hex}
            </span>
            <span className="flex gap-1" aria-hidden="true">
              {decision.ramp.slice(1).map((name) => (
                <span
                  key={name}
                  className="size-3 rounded-xs border border-border-subtle"
                  style={{ background: of(name) }}
                />
              ))}
            </span>
          </span>
          <span className="shrink-0 text-xs font-medium text-foreground">{change}</span>
        </button>
      </Swatch>
    </div>
  );
};

/**
 * El control de una sola decisión, sin caja alrededor.
 *
 * Va suelto cuando la aplicación quiere armar su propia pantalla; si no,
 * `ThemeEditor` los acomoda todos.
 */
export const DecisionControl = ({
  decision,
  value,
  onChange,
}: DecisionControlProps): React.JSX.Element =>
  decision.kind === "color" ? (
    <Color decision={decision} value={value} onChange={onChange} />
  ) : (
    <Choice decision={decision} value={value} onChange={onChange} />
  );
