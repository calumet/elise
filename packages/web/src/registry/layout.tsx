import { formatNumber, useTranslation } from "@calumet/elise-i18n";
import type { TranslateFn } from "@calumet/elise-i18n";
import {
  Bell,
  BookOpen,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  FileText,
  Home,
  Settings,
  Star,
  Users,
} from "@calumet/elise-icons";
import {
  applyTheme,
  darkTheme,
  type Decision,
  DECISIONS,
  type EliseTheme,
  set,
} from "@calumet/elise-themes";
import { toast } from "@calumet/elise-toasts";
import {
  AppShell,
  AppShellHeader,
  AppShellHeaderAction,
  AppShellHeaderActions,
  AppShellHeaderBrand,
  AppShellHeaderNav,
  AppShellHeaderNavItem,
  AppShellHeaderSearch,
  AppShellMain,
  AppShellNav,
  AppShellNavAction,
  AppShellNavFooter,
  AppShellNavGroup,
  AppShellNavItem,
  AppShellNavSection,
  AppShellNavSubItem,
  AppShellNavSubList,
  AppShellNavToggle,
  AppShellSaveBar,
  AppShellUserMenu,
} from "@calumet/elise-ui/app-shell";
import { AspectRatio } from "@calumet/elise-ui/aspect-ratio";
import { Bleed } from "@calumet/elise-ui/bleed";
import { Box } from "@calumet/elise-ui/box";
import { Button } from "@calumet/elise-ui/button";
import { Clickable } from "@calumet/elise-ui/clickable";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@calumet/elise-ui/command";
import { Container } from "@calumet/elise-ui/container";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@calumet/elise-ui/dropdown-menu";
import { Grid } from "@calumet/elise-ui/grid";
import { Heading } from "@calumet/elise-ui/heading";
import { Section } from "@calumet/elise-ui/section";
import { Separator } from "@calumet/elise-ui/separator";
import { BlockStack, InlineStack } from "@calumet/elise-ui/stack";
import { Switch } from "@calumet/elise-ui/switch";
import { Text } from "@calumet/elise-ui/text";
import { ThemeScope } from "@calumet/elise-ui/theme-scope";
import { useLayoutEffect, useRef, useState } from "react";

import type { Entry } from "./entry";

type ShellPage = {
  id: string;
  icon: React.ComponentType;
  section?: string;
  parent?: string;
  count?: number;
  rows: string[][];
};

const SHELL_SECTIONS = ["academic", "management"];

const shellPages = (t: TranslateFn): ShellPage[] => [
  {
    id: "home",
    icon: Home,
    rows: [
      [t("app-shell.home.publish"), t("app-shell.due.today")],
      [t("app-shell.home.meeting"), t("app-shell.home.meeting.time")],
      [t("app-shell.home.reports"), t("app-shell.home.reports.day")],
    ],
  },
  {
    id: "courses",
    icon: BookOpen,
    section: "academic",
    count: 12,
    rows: [
      [t("app-shell.course.math9a"), t("app-shell.course.students", { count: 32 })],
      [t("app-shell.course.math9b"), t("app-shell.course.students", { count: 30 })],
      [t("app-shell.course.geometry8a"), t("app-shell.course.students", { count: 28 })],
    ],
  },
  {
    id: "students",
    icon: Users,
    section: "academic",
    rows: [
      ["Duvan Jamid Vargas", t("app-shell.group.ninthA")],
      ["Juan David Escalante", t("app-shell.group.ninthA")],
      ["Anderson Acuña", t("app-shell.group.eighthA")],
    ],
  },
  {
    id: "grades",
    icon: ClipboardList,
    section: "academic",
    count: 3,
    rows: [
      [t("app-shell.course.math9a"), t("app-shell.due.today")],
      [t("app-shell.course.math9b"), t("app-shell.due.thursday")],
      [t("app-shell.course.geometry8a"), t("app-shell.due.friday")],
    ],
  },
  {
    id: "schedules",
    icon: CalendarDays,
    section: "management",
    rows: [
      [t("app-shell.course.math9a"), t("app-shell.schedules.slot", { from: "7:00", to: "9:00" })],
      [
        t("app-shell.course.geometry8a"),
        t("app-shell.schedules.slot", { from: "9:30", to: "11:00" }),
      ],
      [t("app-shell.course.math9b"), t("app-shell.schedules.slot", { from: "1:00", to: "3:00" })],
    ],
  },
  {
    id: "enrollment",
    icon: FileText,
    section: "management",
    rows: [
      ["Luis Andres Gonzalez", t("app-shell.enrollment.sixth")],
      ["Karen Tatiana Pimiento", t("app-shell.enrollment.seventh")],
      ["Marco Pinzón", t("app-shell.enrollment.tenth")],
    ],
  },
  {
    id: "math9a",
    icon: BookOpen,
    parent: "courses",
    rows: [
      ["Duvan Jamid Vargas", t("app-shell.group.ninthA")],
      ["Juan David Escalante", t("app-shell.group.ninthA")],
    ],
  },
  {
    id: "geometry8a",
    icon: BookOpen,
    parent: "courses",
    rows: [["Anderson Acuña", t("app-shell.group.eighthA")]],
  },
  { id: "settings", icon: Settings, rows: [] },
];

const ShellPageView = ({ page, children }: { page: ShellPage; children?: React.ReactNode }) => {
  const { t } = useTranslation("layout");
  return (
    <Container size="sm" align="start">
      <BlockStack gap={4}>
        <BlockStack gap={1}>
          <Heading level={2}>{t(`app-shell.${page.id}.label`)}</Heading>
          <Text size="sm" tone="muted">
            {t(`app-shell.${page.id}.summary`)}
          </Text>
        </BlockStack>
        <Section heading={t(`app-shell.${page.id}.heading`)}>
          <BlockStack gap={3}>
            {children}
            {page.rows.map(([title, detail]) => (
              <InlineStack key={title} justify="between" gap={3}>
                <Text size="sm" weight="medium">
                  {title}
                </Text>
                <Text size="sm" tone="muted">
                  {detail}
                </Text>
              </InlineStack>
            ))}
          </BlockStack>
        </Section>
      </BlockStack>
    </Container>
  );
};

const HEADER_PAGES = ["home", "courses", "students", "grades"];

const AppShellDetail = () => {
  const { t } = useTranslation("layout");
  const [currentId, setCurrentId] = useState("home");
  const pages = shellPages(t).filter((page) => HEADER_PAGES.includes(page.id));
  const current = pages.find((page) => page.id === currentId) ?? pages[0];
  return (
    <BlockStack gap={3}>
      <Text size="sm" tone="muted">
        {t("app-shell.headerNav.note")}
      </Text>
      <div className="h-96 overflow-hidden rounded-xl border border-border">
        <AppShell className="h-full">
          <AppShellHeader>
            <AppShellHeaderBrand>
              <Text size="lg" weight="bold" truncate>
                Colegio San José
              </Text>
            </AppShellHeaderBrand>
            <AppShellHeaderActions>
              <AppShellUserMenu name="Juan Lipez" detail={t("app-shell.user.detail")}>
                <DropdownMenuItem>{t("app-shell.user.profile")}</DropdownMenuItem>
                <DropdownMenuItem>{t("app-shell.user.signOut")}</DropdownMenuItem>
              </AppShellUserMenu>
            </AppShellHeaderActions>
            <AppShellHeaderNav>
              {pages.map((page) => (
                <AppShellHeaderNavItem
                  key={page.id}
                  href="#"
                  icon={<page.icon />}
                  count={page.count}
                  active={page.id === currentId}
                  onClick={(event) => {
                    event.preventDefault();
                    setCurrentId(page.id);
                  }}
                >
                  {t(`app-shell.${page.id}.label`)}
                </AppShellHeaderNavItem>
              ))}
            </AppShellHeaderNav>
          </AppShellHeader>
          <AppShellMain>
            <ShellPageView page={current} />
          </AppShellMain>
        </AppShell>
      </div>
    </BlockStack>
  );
};

const AppShellPreview = () => {
  const { t } = useTranslation("layout");
  const [currentId, setCurrentId] = useState("math9a");
  const [searching, setSearching] = useState(false);

  const [pinned, setPinned] = useState(false);
  const [notify, setNotify] = useState(true);
  const [draft, setDraft] = useState(notify);

  const pages = shellPages(t);
  const current = pages.find((page) => page.id === currentId) ?? pages[0];

  const go = (page: ShellPage) => (event: React.MouseEvent) => {
    event.preventDefault();
    setCurrentId(page.id);
  };

  const navItem = (page: ShellPage) => {
    const children = pages.filter((child) => child.parent === page.id);
    const item = (
      <AppShellNavItem
        key={page.id}
        href="#"
        icon={<page.icon />}
        count={page.count}
        active={page.id === currentId}
        childActive={children.some((child) => child.id === currentId)}
        actions={
          page.id === "students" ? (
            <AppShellNavAction
              aria-label={t(pinned ? "app-shell.unpin" : "app-shell.pin")}
              aria-pressed={pinned}
              onClick={() => setPinned(!pinned)}
            >
              <Star aria-hidden fill={pinned ? "currentColor" : "none"} />
            </AppShellNavAction>
          ) : undefined
        }
        onClick={go(page)}
      >
        {t(`app-shell.${page.id}.label`)}
      </AppShellNavItem>
    );
    if (children.length === 0) return item;
    return (
      <AppShellNavGroup key={page.id} defaultOpen>
        {item}
        <AppShellNavSubList>
          {children.map((child) => (
            <AppShellNavSubItem
              key={child.id}
              href="#"
              active={child.id === currentId}
              onClick={go(child)}
            >
              {t(`app-shell.${child.id}.label`)}
            </AppShellNavSubItem>
          ))}
        </AppShellNavSubList>
      </AppShellNavGroup>
    );
  };

  return (
    <div className="size-full overflow-hidden rounded-xl border border-border">
      <AppShell className="h-full">
        <AppShellHeader>
          <AppShellNavToggle />
          <AppShellHeaderBrand>
            <Text size="lg" weight="bold" truncate>
              Colegio San José
            </Text>
          </AppShellHeaderBrand>
          <AppShellHeaderSearch onClick={() => setSearching(true)}>
            {t("app-shell.search")}
          </AppShellHeaderSearch>
          <AppShellHeaderActions>
            <AppShellHeaderAction
              label={t("app-shell.notifications")}
              icon={<Bell />}
              onClick={() =>
                toast({
                  title: t("app-shell.notifications"),
                  description: t("app-shell.notifications.none"),
                })
              }
            />
            <AppShellUserMenu name="Juan Lipez" detail={t("app-shell.user.detail")}>
              <DropdownMenuItem>{t("app-shell.user.profile")}</DropdownMenuItem>
              <DropdownMenuItem>{t("app-shell.user.signOut")}</DropdownMenuItem>
            </AppShellUserMenu>
          </AppShellHeaderActions>
        </AppShellHeader>
        <AppShellNav>
          <ul className="list-none p-0">
            {navItem(pages[0])}
            {SHELL_SECTIONS.map((section) => (
              <AppShellNavSection key={section} title={t(`app-shell.section.${section}`)}>
                {pages.filter((page) => page.section === section).map(navItem)}
              </AppShellNavSection>
            ))}
          </ul>
          <AppShellNavFooter>{navItem(pages[pages.length - 1])}</AppShellNavFooter>
        </AppShellNav>
        <AppShellMain>
          <AppShellSaveBar
            dirty={draft !== notify}
            onSave={() => setNotify(draft)}
            onDiscard={() => setDraft(notify)}
          />
          <ShellPageView page={current}>
            {current.id === "settings" ? (
              <Switch
                label={t("app-shell.settings.notify")}
                description={t("app-shell.settings.notify.description")}
                checked={draft}
                onCheckedChange={setDraft}
              />
            ) : null}
          </ShellPageView>
        </AppShellMain>
        <CommandDialog
          open={searching}
          onOpenChange={setSearching}
          title={t("app-shell.search")}
          description={t("app-shell.search.description")}
        >
          <CommandInput placeholder={t("app-shell.search")} />
          <CommandList label={t("app-shell.search.results")}>
            <CommandEmpty>{t("app-shell.search.empty")}</CommandEmpty>
            <CommandGroup heading={t("app-shell.search.goTo")}>
              {pages.map((page) => (
                <CommandItem
                  key={page.id}
                  onSelect={() => {
                    setCurrentId(page.id);
                    setSearching(false);
                  }}
                >
                  {t(`app-shell.${page.id}.label`)}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </CommandDialog>
      </AppShell>
    </div>
  );
};

const COURSE_ROWS = [
  { id: "course", icon: BookOpen },
  { id: "grades", icon: ClipboardList },
];

const GRADE_ROWS = [
  { subject: "math", grade: 4.5 },
  { subject: "science", grade: 3.8 },
  { subject: "language", grade: 4.2 },
];

const GRADE_LEVELS = [6, 7, 8, 9, 10, 11];

const BRAND = DECISIONS.find((decision) => decision.id === "brand") as Decision;
const PAPER = DECISIONS.find((decision) => decision.id === "paper") as Decision;
const HOUSE = set(BRAND, {}, "#0f766e");

const CAMPUSES = [
  { id: "north", theme: HOUSE },
  { id: "south", theme: set(BRAND, {}, "#b45309") },
  { id: "night", theme: set(PAPER, set(BRAND, {}, "#7c3aed"), darkTheme["--background"]) },
];

const Scoped = ({ theme, children }: { theme: EliseTheme; children: React.ReactNode }) => {
  const scope = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (scope.current) applyTheme(theme, scope.current);
  }, [theme]);
  return <ThemeScope ref={scope}>{children}</ThemeScope>;
};

const ThemeScopeDetail = () => {
  const { t } = useTranslation("layout");
  return (
    <BlockStack gap={3}>
      <Text size="sm" tone="muted">
        {t("theme-scope.detail.note")}
      </Text>
      <Grid columns={1} mdColumns={3} gap={4}>
        {CAMPUSES.map(({ id, theme }) => (
          <Scoped key={id} theme={theme}>
            <Box background="card" border radius="xl" padding={5}>
              <BlockStack gap={4}>
                <Heading level={3}>{t(`theme-scope.${id}`)}</Heading>
                <Switch label={t("app-shell.settings.notify")} defaultChecked />
                <InlineStack gap={2} wrap>
                  <Button>{t("theme-scope.enroll")}</Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline">{t("theme-scope.house")}</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {CAMPUSES.map((campus) => (
                        <DropdownMenuCheckboxItem key={campus.id} checked={campus.id === id}>
                          {t(`theme-scope.${campus.id}`)}
                        </DropdownMenuCheckboxItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </InlineStack>
              </BlockStack>
            </Box>
          </Scoped>
        ))}
      </Grid>
    </BlockStack>
  );
};

const ThemeScopePreview = () => {
  const { t } = useTranslation("layout");
  return (
    <Scoped theme={HOUSE}>
      <BlockStack gap={3} align="center">
        <Text size="sm" tone="muted">
          {t("theme-scope.note")}
        </Text>
        <InlineStack gap={3} align="center">
          <Button>{t("theme-scope.enroll")}</Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">{t("theme-scope.house")}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuCheckboxItem checked>{t("theme-scope.north")}</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>{t("theme-scope.south")}</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </InlineStack>
      </BlockStack>
    </Scoped>
  );
};

export const layout: Entry[] = [
  {
    slug: "app-shell",
    name: "AppShell",
    category: "layout",
    source: "@calumet/elise-ui/app-shell",
    span: "full",
    Preview: AppShellPreview,
    Detail: AppShellDetail,
  },
  {
    slug: "stack",
    name: "Stack",
    category: "layout",
    source: "@calumet/elise-ui/stack",
    Preview: () => {
      const { t, locale } = useTranslation("layout");
      return (
        <div className="w-full max-w-60">
          <BlockStack gap={2}>
            {GRADE_ROWS.map((row) => (
              <InlineStack key={row.subject} justify="between" gap={2}>
                <Text size="sm">{t(`stack.${row.subject}`)}</Text>
                <Text size="sm" tone="muted" tabular>
                  {formatNumber(row.grade, { locale, minimumFractionDigits: 1 })}
                </Text>
              </InlineStack>
            ))}
          </BlockStack>
        </div>
      );
    },
  },
  {
    slug: "box",
    name: "Box",
    category: "layout",
    source: "@calumet/elise-ui/box",
    Preview: () => {
      const { t } = useTranslation("layout");
      return (
        <InlineStack gap={3} justify="center">
          <Box padding={4} background="card" border radius="xl" shadow="sm">
            <Text size="sm">{t("box.groupA")}</Text>
          </Box>
          <Box padding={4} background="primary-subtle" radius="xl">
            <Text size="sm">{t("box.groupB")}</Text>
          </Box>
        </InlineStack>
      );
    },
  },
  {
    slug: "section",
    name: "Section",
    category: "layout",
    source: "@calumet/elise-ui/section",
    Preview: () => {
      const { t } = useTranslation("layout");
      return (
        <div className="w-full max-w-60">
          <Section
            heading={t("section.heading")}
            actions={
              <Button size="sm" variant="outline">
                {t("section.edit")}
              </Button>
            }
          >
            <Text size="sm">Juan Lipez</Text>
            <Text size="sm" tone="muted">
              {t("section.relation")}
            </Text>
          </Section>
        </div>
      );
    },
  },
  {
    slug: "clickable",
    name: "Clickable",
    category: "layout",
    source: "@calumet/elise-ui/clickable",
    Preview: () => {
      const { t } = useTranslation("layout");
      return (
        <div className="w-full max-w-60 overflow-hidden rounded-lg border border-border">
          {COURSE_ROWS.map((row, index) => (
            <div key={row.id}>
              {index > 0 ? <Separator /> : null}
              <Clickable padding={3}>
                <InlineStack gap={3} wrap={false}>
                  <row.icon className="size-icon-lg shrink-0 text-muted-foreground" aria-hidden />
                  <BlockStack className="min-w-0 flex-1">
                    <Text size="sm" weight="semibold" truncate>
                      {t(`clickable.${row.id}.title`)}
                    </Text>
                    <Text size="sm" tone="muted" truncate>
                      {t(`clickable.${row.id}.detail`)}
                    </Text>
                  </BlockStack>
                  <ChevronRight
                    className="size-icon-md shrink-0 text-muted-foreground"
                    aria-hidden
                  />
                </InlineStack>
              </Clickable>
            </div>
          ))}
        </div>
      );
    },
  },
  {
    slug: "grid",
    name: "Grid",
    category: "layout",
    source: "@calumet/elise-ui/grid",
    Preview: () => {
      const { t } = useTranslation("layout");
      return (
        <div className="w-full max-w-60">
          <Grid columns={3} gap={2}>
            {GRADE_LEVELS.map((number) => (
              <Box key={number} padding={3} background="muted" radius="lg">
                <Text size="sm" align="center">
                  {t("grid.grade", { number })}
                </Text>
              </Box>
            ))}
          </Grid>
        </div>
      );
    },
  },
  {
    slug: "heading",
    name: "Heading",
    category: "layout",
    source: "@calumet/elise-ui/heading",
    Preview: () => {
      const { t } = useTranslation("layout");
      return (
        <div className="w-full max-w-60">
          <BlockStack gap={1}>
            <Heading level={2}>{t("heading.page")}</Heading>
            <Heading level={3}>{t("heading.group")}</Heading>
            <Heading level={4}>{t("heading.subject")}</Heading>
          </BlockStack>
        </div>
      );
    },
  },
  {
    slug: "text",
    name: "Text",
    category: "layout",
    source: "@calumet/elise-ui/text",
    Preview: () => {
      const { t } = useTranslation("layout");
      return (
        <div className="w-full max-w-60">
          <BlockStack gap={1}>
            <Text size="lg" weight="semibold">
              Karen Tatiana Pimiento
            </Text>
            <Text>{t("text.role")}</Text>
            <Text size="sm" tone="muted">
              {t("text.since")}
            </Text>
            <Text size="xs" tone="success">
              {t("text.status")}
            </Text>
          </BlockStack>
        </div>
      );
    },
  },
  {
    slug: "aspect-ratio",
    name: "AspectRatio",
    category: "layout",
    source: "@calumet/elise-ui/aspect-ratio",
    Preview: () => (
      <div className="w-full max-w-48">
        <AspectRatio ratio={16 / 9}>
          <Box
            background="muted"
            radius="md"
            className="flex size-full items-center justify-center"
          >
            <Text size="sm" tone="muted">
              16:9
            </Text>
          </Box>
        </AspectRatio>
      </div>
    ),
  },
  {
    slug: "separator",
    name: "Separator",
    category: "layout",
    source: "@calumet/elise-ui/separator",
    Preview: () => {
      const { t } = useTranslation("layout");
      return (
        <div className="w-full max-w-60">
          <Text size="sm" weight="semibold">
            {t("separator.group")}
          </Text>
          <Text size="sm" tone="muted">
            {t("separator.students")}
          </Text>
          <Separator className="my-3" />
          <InlineStack gap={3} align="stretch">
            <Text size="sm">{t("separator.grades")}</Text>
            <Separator orientation="vertical" className="h-auto" />
            <Text size="sm">{t("separator.attendance")}</Text>
            <Separator orientation="vertical" className="h-auto" />
            <Text size="sm">{t("separator.schedule")}</Text>
          </InlineStack>
        </div>
      );
    },
  },
  {
    slug: "container",
    name: "Container",
    category: "layout",
    source: "@calumet/elise-ui/container",
    Preview: () => {
      const { t } = useTranslation("layout");
      return (
        <div className="w-full max-w-60 rounded-md border border-dashed border-border py-3">
          <Container size="xs">
            <Box padding={3} background="muted" radius="md">
              <Text size="sm" align="center">
                {t("container.card")}
              </Text>
            </Box>
          </Container>
        </div>
      );
    },
  },
  {
    slug: "bleed",
    name: "Bleed",
    category: "layout",
    source: "@calumet/elise-ui/bleed",
    Preview: () => {
      const { t } = useTranslation("layout");
      return (
        <div className="w-full max-w-60">
          <Box padding={4} background="card" border radius="xl">
            <BlockStack gap={3}>
              <Text size="sm" weight="semibold">
                {t("bleed.title")}
              </Text>
              <Bleed x={4}>
                <Separator />
              </Bleed>
              <Text size="sm" tone="muted">
                {t("bleed.body")}
              </Text>
            </BlockStack>
          </Box>
        </div>
      );
    },
  },
  {
    slug: "theme-scope",
    name: "ThemeScope",
    category: "layout",
    source: "@calumet/elise-ui/theme-scope",
    Preview: ThemeScopePreview,
    Detail: ThemeScopeDetail,
  },
];
