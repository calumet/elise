import { ChecklistDialog } from "@calumet/elise-blocks/checklist-dialog";
import { ChecklistField } from "@calumet/elise-blocks/checklist-field";
import {
  ChecklistPicker,
  type ChecklistPickerOption,
} from "@calumet/elise-blocks/checklist-picker";
import { ChecklistTable } from "@calumet/elise-blocks/checklist-table";
import { SortableTree, type SortableTreeNode } from "@calumet/elise-blocks/sortable-tree";
import { formatDate, formatNumber, formatPercent, useTranslation } from "@calumet/elise-i18n";
import { FolderOpen } from "@calumet/elise-icons";
import { DataTable, type ColumnDef } from "@calumet/elise-tables";
import { Alert, AlertDescription, AlertTitle } from "@calumet/elise-ui/alert";
import { Avatar, AvatarFallback, initialsOf } from "@calumet/elise-ui/avatar";
import { AvatarGroup } from "@calumet/elise-ui/avatar-group";
import { Badge } from "@calumet/elise-ui/badge";
import { Box } from "@calumet/elise-ui/box";
import { Button } from "@calumet/elise-ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@calumet/elise-ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@calumet/elise-ui/carousel";
import { Chip } from "@calumet/elise-ui/chip";
import { Code } from "@calumet/elise-ui/code";
import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListTerm,
} from "@calumet/elise-ui/description-list";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@calumet/elise-ui/dropdown-menu";
import { EmptyState, EmptyStateMedia, EmptyStateTitle } from "@calumet/elise-ui/empty-state";
import { FilterTrigger } from "@calumet/elise-ui/filter-trigger";
import { Image } from "@calumet/elise-ui/image";
import { Kbd } from "@calumet/elise-ui/kbd";
import { List, ListItem } from "@calumet/elise-ui/list";
import { Progress } from "@calumet/elise-ui/progress";
import { Skeleton } from "@calumet/elise-ui/skeleton";
import { SortableHandle, SortableItem, SortableList } from "@calumet/elise-ui/sortable";
import { Spinner } from "@calumet/elise-ui/spinner";
import { BlockStack, InlineStack } from "@calumet/elise-ui/stack";
import { Stat } from "@calumet/elise-ui/stat";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@calumet/elise-ui/table";
import { Text } from "@calumet/elise-ui/text";
import { Timeline, TimelineItem } from "@calumet/elise-ui/timeline";
import { Tree, TreeItem } from "@calumet/elise-ui/tree";
import * as React from "react";

import type { Entry } from "./entry";

type Student = { name: string; grade: string; average: number; enrolled: string };

const students: Student[] = [
  { name: "Karen Tatiana Pimiento", grade: "7B", average: 4.6, enrolled: "2026-01-19" },
  { name: "Juan David Escalante", grade: "7B", average: 3.9, enrolled: "2026-01-20" },
  { name: "Duvan Jamid Vargas", grade: "8A", average: 4.2, enrolled: "2026-01-19" },
  { name: "Danna Prada", grade: "8A", average: 3.4, enrolled: "2026-02-02" },
  { name: "Andrés Felipe Olivar", grade: "9C", average: 4.8, enrolled: "2026-01-21" },
  { name: "Daniel Pérez", grade: "9C", average: 3.1, enrolled: "2026-02-10" },
  { name: "Romel Pérez", grade: "7B", average: 4.4, enrolled: "2026-01-19" },
  { name: "Luis Ignacio Gonzalez", grade: "8A", average: 4.7, enrolled: "2026-01-22" },
  { name: "Juan Lipez", grade: "9C", average: 4.1, enrolled: "2026-01-26" },
  { name: "Anderson Acuña", grade: "8A", average: 3.7, enrolled: "2026-02-16" },
  { name: "Nestor Clavijo", grade: "7B", average: 2.9, enrolled: "2026-03-02" },
  { name: "Marco Pinzón", grade: "9C", average: 3.6, enrolled: "2026-01-27" },
  { name: "Luis Andres Gonzalez", grade: "7B", average: 4.0, enrolled: "2026-02-04" },
];

const firstStudents = students.slice(0, 6);

const useStudentColumns = (full: boolean) => {
  const { t, locale } = useTranslation("data");
  return React.useMemo<ColumnDef<Student>[]>(() => {
    const columns: ColumnDef<Student>[] = [
      {
        accessorKey: "name",
        header: t("data-table.student"),
        meta: { filterVariant: "text" },
      },
      {
        accessorKey: "grade",
        header: t("data-table.grade"),
        meta: { filterVariant: "select" },
      },
      {
        accessorKey: "average",
        header: t("data-table.average"),
        meta: full ? { filterVariant: "range" } : undefined,
        cell: ({ getValue }) =>
          formatNumber(getValue<number>(), { locale, minimumFractionDigits: 1 }),
      },
    ];
    if (!full) return columns;
    return [
      ...columns,
      {
        accessorKey: "enrolled",
        header: t("data-table.enrolled"),
        meta: { filterVariant: "daterange" },
        cell: ({ getValue }) =>
          formatDate(new Date(`${getValue<string>()}T00:00`), { locale, year: undefined }),
      },
    ];
  }, [t, locale, full]);
};

const DataTablePreview = () => {
  const { t } = useTranslation("data");
  const columns = useStudentColumns(false);
  return (
    <div className="max-h-full w-full overflow-auto">
      <DataTable
        accessibilityLabel={t("data-table.label")}
        columns={columns}
        data={firstStudents}
        pageSizeOptions={[4, 8]}
        initialPageSize={4}
      />
    </div>
  );
};

const DataTableDetail = () => {
  const { t } = useTranslation("data");
  const columns = useStudentColumns(true);
  return (
    <DataTable
      name={t("data-table.label")}
      accessibilityLabel={t("data-table.label")}
      columns={columns}
      data={students}
      exportTo
      pageSizeOptions={[5, 10, 20]}
      initialPageSize={5}
    />
  );
};

const BadgePreview = () => {
  const { t } = useTranslation("data");
  return (
    <InlineStack gap={2} justify="center">
      <Badge tone="success">{t("badge.passed")}</Badge>
      <Badge tone="warning">{t("badge.pending")}</Badge>
      <Badge tone="danger">{t("badge.failed")}</Badge>
      <Badge tone="brand" variant="solid">
        {t("badge.new")}
      </Badge>
      <Badge variant="outline">{t("badge.withdrawn")}</Badge>
    </InlineStack>
  );
};

const StatPreview = () => {
  const { t, locale } = useTranslation("data");
  return (
    <Stat
      label={t("stat.label")}
      value={formatNumber(4.2, { locale, minimumFractionDigits: 1 })}
      change={formatNumber(0.3, { locale, minimumFractionDigits: 1, signDisplay: "always" })}
      trend="up"
      description={t("stat.description")}
    />
  );
};

const AlertPreview = () => {
  const { t, locale } = useTranslation("data");
  const date = formatDate(new Date(2026, 10, 30), { locale, month: "long", year: undefined });
  return (
    <div className="w-full max-w-72">
      <Alert tone="info">
        <AlertTitle>{t("alert.title")}</AlertTitle>
        <AlertDescription>{t("alert.description", { date })}</AlertDescription>
      </Alert>
    </div>
  );
};

const courses = [
  { key: "math", teacher: "Romel Pérez", seats: 32 },
  { key: "science", teacher: "Luis Ignacio Gonzalez", seats: 28 },
];

const TablePreview = () => {
  const { t } = useTranslation("data");
  return (
    <div className="w-full overflow-x-auto">
      <Table variant="table">
        <TableHeader>
          <TableRow>
            <TableHead>{t("table.course")}</TableHead>
            <TableHead>{t("table.teacher")}</TableHead>
            <TableHead format="numeric">{t("table.seats")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {courses.map((course) => (
            <TableRow key={course.key}>
              <TableCell>{t(`table.${course.key}`)}</TableCell>
              <TableCell>{course.teacher}</TableCell>
              <TableCell>{course.seats}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

const AvatarPreview = () => (
  <InlineStack gap={2} wrap={false}>
    {(["xs", "sm", "md", "lg"] as const).map((size) => (
      <Avatar key={size} size={size}>
        <AvatarFallback>{initialsOf(students[0].name)}</AvatarFallback>
      </Avatar>
    ))}
    <Avatar shape="square">
      <AvatarFallback>7B</AvatarFallback>
    </Avatar>
  </InlineStack>
);

const TimelinePreview = () => {
  const { t, locale } = useTranslation("data");
  const at = (day: number, hour: number, minute: number) =>
    formatDate(new Date(2026, 2, day, hour, minute), {
      locale,
      year: undefined,
      hour: "numeric",
      minute: "2-digit",
    });
  const grade = (value: number) => formatNumber(value, { locale, minimumFractionDigits: 1 });
  return (
    <Timeline>
      <TimelineItem time={at(14, 9, 12)} title={t("timeline.published")} tone="success">
        {t("timeline.publishedDetail")}
      </TimelineItem>
      <TimelineItem time={at(13, 16, 40)} title={t("timeline.review")} tone="info" />
      <TimelineItem time={at(12, 11, 2)} title={t("timeline.fixed")} tone="warning">
        {t("timeline.fixedDetail", { from: grade(3.2), to: grade(3.8) })}
      </TimelineItem>
      <TimelineItem time={at(10, 8, 30)} title={t("timeline.opened")} />
    </Timeline>
  );
};

const ProgressPreview = () => {
  const { t, locale } = useTranslation("data");
  return (
    <div className="w-full max-w-60">
      <BlockStack gap={3}>
        <InlineStack justify="between">
          <Text as="span" size="sm">
            {t("progress.label")}
          </Text>
          <Text as="span" size="sm" tone="muted" tabular>
            {formatPercent(0.68, { locale })}
          </Text>
        </InlineStack>
        <Progress value={68} aria-label={t("progress.label")} />
        <Progress value={null} aria-label={t("progress.loading")} />
      </BlockStack>
    </div>
  );
};

const AvatarGroupPreview = () => (
  <AvatarGroup max={4}>
    {students.map((student) => (
      <Avatar key={student.name}>
        <AvatarFallback>{initialsOf(student.name)}</AvatarFallback>
      </Avatar>
    ))}
  </AvatarGroup>
);

const SpinnerPreview = () => {
  const { t } = useTranslation("data");
  return (
    <InlineStack gap={4}>
      <Spinner size="sm" label={t("spinner.label")} />
      <Spinner label={t("spinner.label")} />
      <Spinner size="lg" label={t("spinner.label")} />
    </InlineStack>
  );
};

const EmptyStatePreview = () => {
  const { t } = useTranslation("data");
  return (
    <EmptyState size="sm" gutter={false}>
      <EmptyStateMedia>
        <FolderOpen />
      </EmptyStateMedia>
      <EmptyStateTitle>{t("empty-state.title")}</EmptyStateTitle>
    </EmptyState>
  );
};

const CarouselPreview = () => {
  const { t } = useTranslation("data");
  return (
    <Carousel className="w-full" opts={{ align: "start" }}>
      <CarouselContent>
        {["math", "science", "language", "english", "arts"].map((subject) => (
          <CarouselItem key={subject} className="basis-44">
            <Box background="muted" radius="md" className="flex h-24 items-center justify-center">
              <Text as="span" size="sm" weight="medium">
                {t(`carousel.${subject}`)}
              </Text>
            </Box>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
};

const SkeletonPreview = () => (
  <div className="w-full max-w-60">
    <InlineStack gap={3} wrap={false}>
      <Skeleton className="size-10 shrink-0" />
      <BlockStack gap={2} className="flex-1">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </BlockStack>
    </InlineStack>
  </div>
);

const DescriptionListPreview = () => {
  const { t } = useTranslation("data");
  return (
    <div className="w-full max-w-60">
      <DescriptionList gap="tight">
        <DescriptionListTerm>{t("description-list.student")}</DescriptionListTerm>
        <DescriptionListDescription>{students[0].name}</DescriptionListDescription>
        <DescriptionListTerm>{t("description-list.status")}</DescriptionListTerm>
        <DescriptionListDescription>
          <Badge tone="success">{t("description-list.enrolled")}</Badge>
        </DescriptionListDescription>
      </DescriptionList>
    </div>
  );
};

const electives = [
  { key: "robotics", filter: "technical" },
  { key: "programming", filter: "technical" },
  { key: "music", filter: "arts" },
  { key: "theater", filter: "arts" },
];

const useElectives = () => {
  const { t, locale } = useTranslation("data");
  const options = React.useMemo<ChecklistPickerOption[]>(
    () =>
      electives.map(({ key, filter }) => ({
        id: `preview-${key}`,
        label: t(`checklist-picker.${key}`),
        filter,
      })),
    [t],
  );
  const filters = React.useMemo(
    () => ["technical", "arts"].map((value) => ({ value, label: t(`checklist-picker.${value}`) })),
    [t],
  );
  return { t, locale, options, filters };
};

const useElectivesDialog = (initial: string[]) => {
  const { t, locale, options, filters } = useElectives();
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState<ReadonlySet<string>>(() => new Set(initial));
  return {
    t,
    locale,
    options,
    filters,
    selected,
    edit: () => setOpen(true),
    remove: (id: string) =>
      setSelected((current) => new Set([...current].filter((other) => other !== id))),
    dialog: (
      <ChecklistDialog
        open={open}
        onOpenChange={setOpen}
        title={t("checklist-dialog.title")}
        description={t("checklist-dialog.description")}
        locale={locale}
        options={options}
        filters={filters}
        selected={selected}
        onApply={setSelected}
      />
    ),
  };
};

const ChecklistDialogPreview = () => {
  const { t, edit, dialog } = useElectivesDialog(["preview-robotics"]);
  return (
    <>
      <Button variant="outline" onClick={edit}>
        {t("checklist-dialog.trigger")}
      </Button>
      {dialog}
    </>
  );
};

const ChecklistFieldPreview = () => {
  const { t, options, selected, edit, remove, dialog } = useElectivesDialog([
    "preview-robotics",
    "preview-theater",
  ]);
  return (
    <div className="w-full max-w-72">
      <ChecklistField
        title={t("checklist-field.title")}
        items={options.filter(({ id }) => selected.has(id)).map(({ id, label }) => ({ id, label }))}
        empty={<Text tone="muted">{t("checklist-field.empty")}</Text>}
        editLabel={t("checklist-field.edit")}
        onEdit={edit}
        onRemove={remove}
      />
      {dialog}
    </div>
  );
};

const ChecklistTablePreview = () => {
  const { t, locale, options, filters, selected, edit, remove, dialog } = useElectivesDialog([
    "preview-programming",
  ]);
  return (
    <div className="w-full">
      <ChecklistTable
        locale={locale}
        options={options}
        filters={filters}
        selected={selected}
        title={t("checklist-table.title")}
        editLabel={t("checklist-field.edit")}
        columns={{ option: t("checklist-table.option"), filter: t("checklist-table.filter") }}
        empty={{ title: t("checklist-field.empty") }}
        onEdit={edit}
        onRemove={remove}
      />
      {dialog}
    </div>
  );
};

const SYLLABUS: SortableTreeNode[] = [
  {
    id: "numbers",
    label: "",
    children: [
      { id: "integers", label: "" },
      { id: "fractions", label: "" },
    ],
  },
  {
    id: "geometry",
    label: "",
    children: [
      { id: "angles", label: "" },
      { id: "triangles", label: "" },
    ],
  },
  { id: "exam", label: "", acceptsChildren: false },
];

const SortableTreePreview = () => {
  const { t } = useTranslation("data");
  const [syllabus, setSyllabus] = React.useState(SYLLABUS);
  const named = (nodes: SortableTreeNode[]): SortableTreeNode[] =>
    nodes.map((node) => ({
      ...node,
      label: t(`sortable-tree.${node.id}`),
      children: node.children && named(node.children),
    }));
  return (
    <div className="w-full max-w-72">
      <SortableTree
        aria-label={t("sortable-tree.label")}
        items={named(syllabus)}
        maxDepth={2}
        onMove={(_, items) => setSyllabus(items)}
      />
    </div>
  );
};

const ChecklistPickerPreview = () => {
  const { locale, options, filters } = useElectives();
  const [selected, setSelected] = React.useState<ReadonlySet<string>>(
    new Set(["preview-robotics"]),
  );
  return (
    <div className="h-full w-full max-w-72">
      <Box background="card" border radius="lg" overflowHidden className="flex h-full flex-col">
        <ChecklistPicker
          locale={locale}
          options={options}
          filters={filters}
          selected={selected}
          onToggle={(id, checked) =>
            setSelected((current) => {
              const next = new Set(current);
              if (checked) next.add(id);
              else next.delete(id);
              return next;
            })
          }
        />
      </Box>
    </div>
  );
};

const TreePreview = () => {
  const { t } = useTranslation("data");
  return (
    <div className="w-full max-w-60">
      <Tree defaultExpanded={["preview-secondary"]} defaultValue="preview-7b">
        <TreeItem id="preview-secondary" label={t("tree.secondary")}>
          <TreeItem id="preview-7a" label={t("tree.grade", { grade: "7A" })} />
          <TreeItem id="preview-7b" label={t("tree.grade", { grade: "7B" })} />
        </TreeItem>
        <TreeItem id="preview-high" label={t("tree.high")}>
          <TreeItem id="preview-10a" label={t("tree.grade", { grade: "10A" })} />
        </TreeItem>
      </Tree>
    </div>
  );
};

const CardPreview = () => {
  const { t } = useTranslation("data");
  return (
    <div className="w-full max-w-60">
      <Card>
        <CardHeader>
          <CardTitle>{t("card.title")}</CardTitle>
          <CardDescription>Romel Pérez</CardDescription>
          <CardAction>
            <Badge tone="success">{t("card.status")}</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Text size="sm" tone="muted">
            {t("card.students", { count: 32 })}
          </Text>
        </CardContent>
      </Card>
    </div>
  );
};

const sampleImage = (label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#1e3a8a"/><text x="320" y="194" font-family="sans-serif" font-size="40" fill="#ffffff" text-anchor="middle">${label}</text></svg>`,
  )}`;

const ImagePreview = () => {
  const { t } = useTranslation("data");
  return (
    <div className="w-full max-w-52">
      <Image
        fill
        radius="lg"
        aspectRatio="16/9"
        src={sampleImage(t("image.label"))}
        alt={t("image.alt")}
      />
    </div>
  );
};

const SortablePreview = () => {
  const { t } = useTranslation("data");
  const [order, setOrder] = React.useState(["exam", "workshop", "homework"]);
  return (
    <div className="w-full max-w-60">
      <SortableList
        items={order.map((key) => `preview-${key}`)}
        onReorder={(ids) => setOrder(ids.map((id) => String(id).replace("preview-", "")))}
      >
        {order.map((key) => (
          <SortableItem key={key} id={`preview-${key}`}>
            <Box border paddingX={3} paddingY={2}>
              <InlineStack gap={2} wrap={false}>
                <SortableHandle label={t(`sortable.${key}`)} />
                <Text as="span" size="sm">
                  {t(`sortable.${key}`)}
                </Text>
              </InlineStack>
            </Box>
          </SortableItem>
        ))}
      </SortableList>
    </div>
  );
};

const ListPreview = () => {
  const { t } = useTranslation("data");
  return (
    <List variant="numbered">
      <ListItem>{t("list.pick")}</ListItem>
      <ListItem>{t("list.record")}</ListItem>
      <ListItem>{t("list.publish")}</ListItem>
    </List>
  );
};

const FilterMenu = ({
  label,
  options,
  initial,
}: {
  label: string;
  options: string[];
  initial?: string;
}) => {
  const [value, setValue] = React.useState(initial);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <FilterTrigger label={label} value={value} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuRadioGroup value={value} onValueChange={setValue}>
          {options.map((option) => (
            <DropdownMenuRadioItem key={option} value={option}>
              {option}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const FilterTriggerPreview = () => {
  const { t } = useTranslation("data");
  return (
    <InlineStack gap={2} justify="center">
      <FilterMenu label={t("filter-trigger.grade")} options={["7A", "7B", "8A"]} />
      <FilterMenu
        label={t("filter-trigger.term")}
        options={["2026-1", "2026-2"]}
        initial="2026-1"
      />
    </InlineStack>
  );
};

const ChipPreview = () => {
  const { t } = useTranslation("data");
  const [chosen, setChosen] = React.useState(["math", "science", "language"]);
  return (
    <InlineStack gap={2} justify="center">
      <Chip color="strong">{t("chip.grade", { grade: "7B" })}</Chip>
      {chosen.map((subject) => (
        <Chip
          key={subject}
          onRemove={() => setChosen((current) => current.filter((item) => item !== subject))}
        >
          {t(`chip.${subject}`)}
        </Chip>
      ))}
    </InlineStack>
  );
};

const KbdPreview = () => {
  const { t } = useTranslation("data");
  return (
    <BlockStack gap={2}>
      <InlineStack gap={1} wrap={false}>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
        <Text as="span" size="sm" tone="muted" className="ms-2">
          {t("kbd.search")}
        </Text>
      </InlineStack>
      <InlineStack gap={1} wrap={false}>
        <Kbd>Ctrl</Kbd>
        <Kbd>S</Kbd>
        <Text as="span" size="sm" tone="muted" className="ms-2">
          {t("kbd.save")}
        </Text>
      </InlineStack>
    </BlockStack>
  );
};

const CodePreview = () => {
  const { t } = useTranslation("data");
  return (
    <div className="max-w-60">
      <Text size="sm" tone="muted" align="center">
        {t("code.before")} <Code>MAT-7B</Code> {t("code.after")}
      </Text>
    </div>
  );
};

export const data: Entry[] = [
  {
    slug: "data-table",
    name: "DataTable",
    category: "data",
    source: "@calumet/elise-tables",
    span: "large",
    Preview: DataTablePreview,
    Detail: DataTableDetail,
  },
  {
    slug: "badge",
    name: "Badge",
    category: "data",
    source: "@calumet/elise-ui/badge",
    Preview: BadgePreview,
  },
  {
    slug: "stat",
    name: "Stat",
    category: "data",
    source: "@calumet/elise-ui/stat",
    Preview: StatPreview,
  },
  {
    slug: "alert",
    name: "Alert",
    category: "data",
    source: "@calumet/elise-ui/alert",
    Preview: AlertPreview,
  },
  {
    slug: "table",
    name: "Table",
    category: "data",
    source: "@calumet/elise-ui/table",
    span: "wide",
    Preview: TablePreview,
  },
  {
    slug: "avatar",
    name: "Avatar",
    category: "data",
    source: "@calumet/elise-ui/avatar",
    Preview: AvatarPreview,
  },
  {
    slug: "timeline",
    name: "Timeline",
    category: "data",
    source: "@calumet/elise-ui/timeline",
    span: "tall",
    Preview: TimelinePreview,
  },
  {
    slug: "progress",
    name: "Progress",
    category: "data",
    source: "@calumet/elise-ui/progress",
    Preview: ProgressPreview,
  },
  {
    slug: "avatar-group",
    name: "AvatarGroup",
    category: "data",
    source: "@calumet/elise-ui/avatar-group",
    Preview: AvatarGroupPreview,
  },
  {
    slug: "spinner",
    name: "Spinner",
    category: "data",
    source: "@calumet/elise-ui/spinner",
    Preview: SpinnerPreview,
  },
  {
    slug: "empty-state",
    name: "EmptyState",
    category: "data",
    source: "@calumet/elise-ui/empty-state",
    Preview: EmptyStatePreview,
  },
  {
    slug: "carousel",
    name: "Carousel",
    category: "data",
    source: "@calumet/elise-ui/carousel",
    span: "wide",
    Preview: CarouselPreview,
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    category: "data",
    source: "@calumet/elise-ui/skeleton",
    Preview: SkeletonPreview,
  },
  {
    slug: "description-list",
    name: "DescriptionList",
    category: "data",
    source: "@calumet/elise-ui/description-list",
    Preview: DescriptionListPreview,
  },
  {
    slug: "checklist-picker",
    name: "ChecklistPicker",
    category: "data",
    source: "@calumet/elise-blocks/checklist-picker",
    span: "tall",
    Preview: ChecklistPickerPreview,
  },
  {
    slug: "checklist-table",
    name: "ChecklistTable",
    category: "data",
    source: "@calumet/elise-blocks/checklist-table",
    span: "wide",
    Preview: ChecklistTablePreview,
  },
  {
    slug: "checklist-field",
    name: "ChecklistField",
    category: "forms",
    source: "@calumet/elise-blocks/checklist-field",
    Preview: ChecklistFieldPreview,
  },
  {
    slug: "checklist-dialog",
    name: "ChecklistDialog",
    category: "overlays",
    source: "@calumet/elise-blocks/checklist-dialog",
    Preview: ChecklistDialogPreview,
  },
  {
    slug: "sortable-tree",
    name: "SortableTree",
    category: "data",
    source: "@calumet/elise-blocks/sortable-tree",
    span: "tall",
    Preview: SortableTreePreview,
  },
  {
    slug: "tree",
    name: "Tree",
    category: "data",
    source: "@calumet/elise-ui/tree",
    Preview: TreePreview,
  },
  {
    slug: "card",
    name: "Card",
    category: "data",
    source: "@calumet/elise-ui/card",
    Preview: CardPreview,
  },
  {
    slug: "image",
    name: "Image",
    category: "data",
    source: "@calumet/elise-ui/image",
    Preview: ImagePreview,
  },
  {
    slug: "sortable",
    name: "Sortable",
    category: "data",
    source: "@calumet/elise-ui/sortable",
    Preview: SortablePreview,
  },
  {
    slug: "list",
    name: "List",
    category: "data",
    source: "@calumet/elise-ui/list",
    Preview: ListPreview,
  },
  {
    slug: "filter-trigger",
    name: "FilterTrigger",
    category: "data",
    source: "@calumet/elise-ui/filter-trigger",
    Preview: FilterTriggerPreview,
  },
  {
    slug: "chip",
    name: "Chip",
    category: "data",
    source: "@calumet/elise-ui/chip",
    Preview: ChipPreview,
  },
  {
    slug: "kbd",
    name: "Kbd",
    category: "data",
    source: "@calumet/elise-ui/kbd",
    Preview: KbdPreview,
  },
  {
    slug: "code",
    name: "Code",
    category: "data",
    source: "@calumet/elise-ui/code",
    Preview: CodePreview,
  },
];
