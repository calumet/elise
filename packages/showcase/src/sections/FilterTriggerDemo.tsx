import { Popover, PopoverContent, PopoverTrigger } from "@calumet/elise-ui";
import { Calendar } from "@calumet/elise-ui/calendar";
import { toISOText } from "@calumet/elise-ui/date-field";
import { FilterTrigger } from "@calumet/elise-ui/filter-trigger";
import { Input } from "@calumet/elise-ui/input";
import { BlockStack } from "@calumet/elise-ui/stack";
import { Text } from "@calumet/elise-ui/text";
import { useState } from "react";

type DateRange = { from: Date | undefined; to?: Date };

const summarize = (range?: DateRange) =>
  range?.from
    ? range.to
      ? `${toISOText(range.from)}--${toISOText(range.to)}`
      : toISOText(range.from)
    : undefined;

function DateFilter({ label, initial }: { label: string; initial?: DateRange }) {
  const [range, setRange] = useState<DateRange | undefined>(initial);
  return (
    <Popover>
      <PopoverTrigger asChild>
        <FilterTrigger label={label} value={summarize(range)} />
      </PopoverTrigger>
      <PopoverContent align="start" padding="none" className="w-auto">
        <Calendar mode="range" defaultMonth={range?.from} selected={range} onSelect={setRange} />
      </PopoverContent>
    </Popover>
  );
}

const FilterTriggerDemo = () => (
  <BlockStack gap={2} className="w-full">
    <Text size="xs" tone="muted">
      Vacío, puesto y con un valor que no cabe. Miden 32px, el paso <code>sm</code> de los campos
    </Text>
    <div className="flex flex-wrap items-center gap-2">
      <Input
        size="sm"
        placeholder="Buscar estudiante…"
        aria-label="Buscar estudiante"
        className="w-56"
      />
      <DateFilter label="Matrícula" />
      <DateFilter
        label="Pago"
        initial={{ from: new Date(2026, 1, 1), to: new Date(2026, 1, 18) }}
      />
      <DateFilter
        label="Último ingreso al campus virtual"
        initial={{ from: new Date(2026, 0, 12), to: new Date(2026, 5, 30) }}
      />
    </div>
  </BlockStack>
);

export default FilterTriggerDemo;
