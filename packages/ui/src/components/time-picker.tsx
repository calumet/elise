/**
 * Selector de hora: un campo que se escribe y un panel con las horas y los minutos.
 *
 * En 24 horas y `HH:MM`, el mismo criterio que `DateField` con las fechas: un
 * formato que se ordena solo y no cambia con el idioma del navegador. Con
 * `hh:mm a.m.` una hora escrita en una máquina y leída en otra podía significar
 * dos cosas.
 *
 * El campo se puede escribir además de elegir. El panel es cómodo para «las
 * nueve y media», y a `step` de quince minutos «las 14:07» no está en él.
 *
 * Se valida al salir del campo y no mientras se escribe: quien va por «09:» no
 * ha escrito nada malo todavía, solo no ha terminado.
 *
 * @module
 */

import { Clock } from "@calumet/elise-icons";
import * as React from "react";

import { cn } from "@/lib/cn";
import { useIsMobile } from "@/lib/hooks/use-mobile";
import { useElLabel } from "@/lib/i18n";

import { Button } from "./button";
import { Field } from "./field";
import { FIELD_BOX_COMPOSITE, BARE_FIELD, INVALID_FIELD } from "./input";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

const PATTERN = /^(\d{1,2}):(\d{2})$/;

/** Minutos desde medianoche, o `null` si no es una hora. */
const toMinutes = (text: string): number | null => {
  const parts = PATTERN.exec(text.trim());
  if (!parts) return null;
  const hour = Number(parts[1]);
  const minute = Number(parts[2]);
  if (hour > 23 || minute > 59) return null;
  return hour * 60 + minute;
};

/** Escribe minutos desde medianoche en `HH:MM`. */
export const toTimeText = (minutes: number): string =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

const hourOf = (minutes: number) => Math.floor(minutes / 60);

const partsOf = (options: number[], current: number) => {
  const inHour = options.filter((m) => hourOf(m) === hourOf(current));
  return {
    hours: [...new Set([...options, current].map(hourOf))].sort((a, b) => a - b),
    minutes: [...new Set([...inHour, current].map((m) => m % 60))].sort((a, b) => a - b),
  };
};

const nearest = (options: number[], target: number) =>
  options.reduce(
    (best, m) => (Math.abs(m - target) < Math.abs(best - target) ? m : best),
    options[0] ?? target,
  );

const withHour = (options: number[], current: number, hour: number) =>
  nearest(
    options.filter((m) => hourOf(m) === hour),
    hour * 60 + (current % 60),
  );

const nearestToNow = (options: number[]) =>
  nearest(options, new Date().getHours() * 60 + new Date().getMinutes());

const WHEEL_FOCUS =
  "relative flex-1 after:pointer-events-none after:absolute after:inset-x-1 after:top-1/2 after:h-11 after:-translate-y-1/2 after:rounded-md has-focus-visible:after:ring-2 has-focus-visible:after:ring-ring";

function TimeColumn({
  label,
  options,
  value,
  wheel,
  onPick,
  onClick,
  onEnter,
}: {
  label: string;
  options: number[];
  value: number | null;
  wheel?: boolean;
  onPick: (value: number) => void;
  onClick?: () => void;
  onEnter: () => void;
}): React.JSX.Element {
  const id = React.useId();
  const list = React.useRef<HTMLDivElement>(null);
  const index = value === null ? -1 : options.indexOf(value);

  React.useLayoutEffect(() => {
    const element = list.current;
    const row = element?.children[Math.max(0, index)];
    if (!element || !(row instanceof HTMLElement)) return;
    if (wheel) {
      const height = row.offsetHeight;
      if (Math.round(element.scrollTop / height) !== index) element.scrollTop = index * height;
      return;
    }
    const centered = row.offsetTop - (element.clientHeight - row.offsetHeight) / 2;
    const seen =
      row.offsetTop >= element.scrollTop &&
      row.offsetTop + row.offsetHeight <= element.scrollTop + element.clientHeight;
    if (!seen) element.scrollTop = centered;
  }, [index, options.length, wheel]);

  const move = (to: number) => {
    const next = options[Math.min(options.length - 1, Math.max(0, to))];
    if (next !== value) onPick(next);
  };

  return (
    <div
      ref={list}
      role="listbox"
      tabIndex={0}
      aria-label={label}
      aria-activedescendant={index < 0 ? undefined : `${id}-${index}`}
      onKeyDown={(event) => {
        const to = {
          ArrowDown: index + 1,
          ArrowUp: index - 1,
          Home: 0,
          End: options.length - 1,
        }[event.key];
        if (to === undefined && event.key !== "Enter") return;
        event.preventDefault();
        if (to === undefined) onEnter();
        else move(to);
      }}
      onScroll={(event) => {
        if (!wheel) return;
        const { scrollTop, firstElementChild } = event.currentTarget;
        move(Math.round(scrollTop / (firstElementChild as HTMLElement).offsetHeight));
      }}
      className={cn(
        "relative flex-1 overflow-y-auto overscroll-contain outline-none",
        wheel
          ? "h-55 snap-y snap-mandatory [scrollbar-width:none] mask-[linear-gradient(transparent,black_40%,black_60%,transparent)] py-22 [&::-webkit-scrollbar]:hidden"
          : "max-h-56 rounded-sm p-1 focus-visible:ring-2 focus-visible:ring-ring",
      )}
    >
      {options.map((option, at) => (
        <div
          key={option}
          id={`${id}-${at}`}
          role="option"
          tabIndex={-1}
          aria-selected={at === index}
          onClick={() => {
            if (wheel) {
              const height = list.current?.firstElementChild?.clientHeight ?? 0;
              list.current?.scrollTo({ top: at * height, behavior: "smooth" });
            } else {
              onPick(option);
              onClick?.();
            }
          }}
          className={cn(
            "flex cursor-pointer items-center justify-center tabular-nums outline-none",
            wheel
              ? "h-11 snap-center text-xl text-muted-foreground aria-selected:font-medium aria-selected:text-foreground"
              : "h-8 rounded-sm text-sm transition-[background-color] duration-(--duration-fast) ease-out hover:bg-state-hover aria-selected:bg-accent aria-selected:text-accent-foreground pointer-coarse:h-touch",
          )}
        >
          {String(option).padStart(2, "0")}
        </div>
      ))}
    </div>
  );
}

function TimeWheels({
  title,
  options,
  initial,
  onDone,
}: {
  title: React.ReactNode;
  options: number[];
  initial: number | null;
  onDone: (value: number) => void;
}): React.JSX.Element {
  const hoursLabel = useElLabel("timeList");
  const minutesLabel = useElLabel("timeMinutes");
  const doneLabel = useElLabel("valueFieldDone");
  const [current, setCurrent] = React.useState(() => initial ?? nearestToNow(options));
  const { hours, minutes } = partsOf(options, current);
  const done = () => onDone(current);

  return (
    <div className="flex flex-col gap-4">
      <span className="text-center text-lg font-semibold text-foreground">{title}</span>
      <div className="relative mx-auto flex w-full max-w-60 items-center">
        <div
          aria-hidden
          className="absolute inset-x-0 top-1/2 h-11 -translate-y-1/2 rounded-md bg-muted"
        />
        <div className={WHEEL_FOCUS}>
          <TimeColumn
            wheel
            label={hoursLabel}
            options={hours}
            value={hourOf(current)}
            onPick={(hour) => setCurrent(withHour(options, current, hour))}
            onEnter={done}
          />
        </div>
        <span aria-hidden className="relative text-xl font-medium text-foreground">
          :
        </span>
        <div className={WHEEL_FOCUS}>
          <TimeColumn
            wheel
            label={minutesLabel}
            options={minutes}
            value={current % 60}
            onPick={(minute) => setCurrent(hourOf(current) * 60 + minute)}
            onEnter={done}
          />
        </div>
      </div>
      <Button size="lg" className="w-full" onClick={done}>
        {doneLabel}
      </Button>
    </div>
  );
}

function TimeColumns({
  options,
  value,
  onPick,
  onDone,
}: {
  options: number[];
  value: number | null;
  onPick: (value: number) => void;
  onDone: () => void;
}): React.JSX.Element {
  const hoursLabel = useElLabel("timeList");
  const minutesLabel = useElLabel("timeMinutes");
  const base = value ?? nearestToNow(options);
  const { hours, minutes } = partsOf(options, base);
  const onTheHour = options.every((m) => m % 60 === 0);

  return (
    <div className="flex divide-x divide-border">
      <TimeColumn
        label={hoursLabel}
        options={hours}
        value={value === null ? null : hourOf(value)}
        onPick={(hour) => onPick(withHour(options, base, hour))}
        onClick={onTheHour ? onDone : undefined}
        onEnter={onDone}
      />
      {onTheHour ? null : (
        <TimeColumn
          label={minutesLabel}
          options={minutes}
          value={value === null ? null : value % 60}
          onPick={(minute) => onPick(hourOf(base) * 60 + minute)}
          onClick={onDone}
          onEnter={onDone}
        />
      )}
    </div>
  );
}

/** Props de {@link TimePicker}. */
export type TimePickerProps = {
  label: React.ReactNode;

  /** Esconde el rótulo sin quitarlo del árbol de accesibilidad. */
  labelHidden?: boolean;

  /** Texto de ayuda bajo el campo. Sigue visible aunque haya error. */
  description?: React.ReactNode;

  /** Mensaje de error. Su presencia marca el campo como inválido. */
  error?: React.ReactNode;

  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  name?: string;
  id?: string;
  placeholder?: string;
  className?: string;

  /** Hora en `HH:MM`, 24 horas. Cadena vacía, sin hora. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;

  /** Primera y última hora que ofrece el panel, en `HH:MM`. */
  min?: string;
  max?: string;

  /** Cada cuántos minutos hay una opción en el panel. */
  step?: number;
};

/**
 * Selector de hora: un campo que se escribe y un panel con las horas y los minutos.
 *
 * En 24 horas y `HH:MM`, el mismo criterio que `DateField` con las fechas: un
 * formato que se ordena solo y no cambia con el idioma del navegador. Con
 * `hh:mm a.m.` una hora escrita en una máquina y leída en otra podía significar
 * dos cosas.
 *
 * El campo se puede escribir además de elegir. El panel es cómodo para «las
 * nueve y media», y a `step` de quince minutos «las 14:07» no está en él.
 *
 * Se valida al salir del campo y no mientras se escribe: quien va por «09:» no
 * ha escrito nada malo todavía, solo no ha terminado.
 */
export const TimePicker: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<TimePickerProps> & React.RefAttributes<HTMLInputElement>
> = React.forwardRef<HTMLInputElement, TimePickerProps>(
  (
    {
      label,
      labelHidden,
      description,
      error,
      required,
      disabled,
      readOnly,
      name,
      id,
      placeholder = "HH:MM",
      className,
      value,
      defaultValue = "",
      onValueChange,
      min = "00:00",
      max = "23:59",
      step = 30,
    },
    ref,
  ) => {
    const openLabel = useElLabel("openTimeList");
    const mobile = useIsMobile();

    const [internal, setInternal] = React.useState(defaultValue);
    const [typed, setTyped] = React.useState<string | null>(null);
    const [open, setOpen] = React.useState(false);
    const controlled = value !== undefined;
    const hour = controlled ? value : internal;

    const change = (next: string) => {
      if (!controlled) setInternal(next);
      onValueChange?.(next);
    };

    const from = toMinutes(min) ?? 0;
    const end = toMinutes(max) ?? 1439;
    const options = React.useMemo(() => {
      const output: number[] = [];
      for (let m = from; m <= end; m += Math.max(1, step)) output.push(m);
      return output;
    }, [from, end, step]);

    const selected = toMinutes(hour);
    const pick = (next: number) => {
      change(toTimeText(next));
      setTyped(null);
    };

    return (
      <Field
        label={label}
        labelHidden={labelHidden}
        description={description}
        error={error}
        required={required}
        id={id}
        className={className}
      >
        {(control) => (
          <div
            className={cn(FIELD_BOX_COMPOSITE, INVALID_FIELD)}
            aria-invalid={control["aria-invalid"]}
          >
            <input
              {...control}
              ref={ref}
              type="text"
              inputMode="numeric"
              name={name}
              placeholder={placeholder}
              disabled={disabled}
              readOnly={readOnly}
              value={typed ?? hour}
              onChange={(e) => setTyped(e.target.value)}
              onBlur={() => {
                if (typed === null) return;
                const minutes = toMinutes(typed);
                change(minutes === null ? "" : toTimeText(minutes));
                setTyped(null);
              }}
              className={cn(BARE_FIELD, "tabular-nums")}
            />

            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  aria-label={openLabel}
                  disabled={disabled || readOnly}
                  className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-[background-color] duration-(--duration-fast) ease-out hover:bg-state-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:text-border-strong"
                >
                  <Clock className="size-icon-md" aria-hidden />
                </button>
              </PopoverTrigger>
              {mobile ? (
                <PopoverContent>
                  <TimeWheels
                    title={label}
                    options={options}
                    initial={selected}
                    onDone={(next) => {
                      pick(next);
                      setOpen(false);
                    }}
                  />
                </PopoverContent>
              ) : (
                <PopoverContent align="end" padding="none" className="w-36">
                  <TimeColumns
                    options={options}
                    value={selected}
                    onPick={pick}
                    onDone={() => setOpen(false)}
                  />
                </PopoverContent>
              )}
            </Popover>
          </div>
        )}
      </Field>
    );
  },
);
TimePicker.displayName = "TimePicker";
