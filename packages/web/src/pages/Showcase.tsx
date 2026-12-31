import { useLocale, useTranslation } from "@calumet/elise-i18n";
import { Palette } from "@calumet/elise-icons";
import { applyTheme, type EliseTheme } from "@calumet/elise-themes";
import { Button } from "@calumet/elise-ui/button";
import { Clickable } from "@calumet/elise-ui/clickable";
import { EmptyState, EmptyStateActions, EmptyStateTitle } from "@calumet/elise-ui/empty-state";
import { Kbd } from "@calumet/elise-ui/kbd";
import { fold, SearchField } from "@calumet/elise-ui/search-field";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@calumet/elise-ui/sidebar";
import { InlineStack } from "@calumet/elise-ui/stack";
import { Text } from "@calumet/elise-ui/text";
import * as React from "react";

import { AppearancePanel, followSystem } from "../components/AppearancePanel";
import { Bento } from "../components/Bento";
import { ComponentDialog, ComponentPage, type DetailedEntry } from "../components/ComponentView";
import { type Filter, Rail } from "../components/Rail";
import { VERSION } from "../config";
import { ENTRIES, findEntry } from "../registry";
import { HOME_PATH, navigate, type Route } from "../router";

const SEARCH_ID = "component-search";
const THEME_KEY = "elise-web-theme";
const DARK_SCHEME = "(prefers-color-scheme: dark)";

const isTyping = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

const storedTheme = (): EliseTheme => {
  try {
    return JSON.parse(window.localStorage.getItem(THEME_KEY) ?? "{}") as EliseTheme;
  } catch {
    return {};
  }
};

const watchScheme = (notify: () => void) => {
  const query = window.matchMedia(DARK_SCHEME);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};
const prefersDark = () => window.matchMedia(DARK_SCHEME).matches;

applyTheme(followSystem(storedTheme(), prefersDark()), document.documentElement);
document.documentElement.classList.remove("dark");
document.documentElement.style.colorScheme = "";

const useTheme = () => {
  const [theme, setTheme] = React.useState<EliseTheme>(storedTheme);
  const dark = React.useSyncExternalStore(watchScheme, prefersDark);
  const shown = React.useMemo(() => followSystem(theme, dark), [theme, dark]);
  const applied = React.useRef<string[]>([]);
  React.useLayoutEffect(() => {
    const root = document.documentElement;
    for (const name of applied.current) root.style.removeProperty(name);
    applyTheme(shown, root);
    applied.current = Object.keys(shown);
    window.localStorage.setItem(THEME_KEY, JSON.stringify(theme));
  }, [shown, theme]);
  return [shown, setTheme] as const;
};

const useSearchShortcut = () => {
  React.useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTyping(event.target)) return;
      event.preventDefault();
      document.getElementById(SEARCH_ID)?.focus();
    };
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);
};

const matching = (filter: Filter, needle: string) =>
  ENTRIES.filter(
    (item) =>
      (filter === "all" || item.category === filter) &&
      (!needle || fold(`${item.name} ${item.source ?? ""}`).includes(needle)),
  );

const detailOf = (route: Route): DetailedEntry | undefined => {
  const found = route.page === "component" ? findEntry(route.slug) : undefined;
  return found?.Detail ? (found as DetailedEntry) : undefined;
};

const LocaleButton = () => {
  const { t } = useTranslation("app");
  const { locale, setLocale } = useLocale();
  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={t("switchLocale")}
      onClick={() => setLocale(locale === "es-CO" ? "en-US" : "es-CO")}
    >
      {locale === "es-CO" ? "ES" : "EN"}
    </Button>
  );
};

export const Showcase = ({ route }: { route: Route }) => {
  const { t } = useTranslation("app");
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<Filter>("all");
  const [railOpen, setRailOpen] = React.useState(false);
  const [panelOpen, setPanelOpen] = React.useState(false);
  const [theme, setTheme] = useTheme();
  useSearchShortcut();

  const entry = detailOf(route);
  const standalone = route.page === "component" && !route.overlay;

  const needle = fold(query.trim());
  const entries = React.useMemo(() => matching(filter, needle), [filter, needle]);

  const showGrid = () => {
    if (standalone) navigate(HOME_PATH);
  };
  const reset = () => {
    setQuery("");
    setFilter("all");
  };
  const trail = standalone ? entry?.name : filter === "all" ? undefined : t(`category.${filter}`);

  return (
    <SidebarProvider open={railOpen} onOpenChange={setRailOpen} keyboardShortcut={false}>
      <Rail
        filter={standalone ? "all" : filter}
        onExpandedChange={setRailOpen}
        onFilterChange={(next) => {
          setFilter(next);
          showGrid();
        }}
      />
      <SidebarInset>
        <header className="shell-bar">
          <div className="shell-rail-trigger">
            <SidebarTrigger />
          </div>
          <div className="shell-brand">
            <Clickable
              href={HOME_PATH}
              highlight="text"
              onClick={(event) => {
                event.preventDefault();
                reset();
                showGrid();
              }}
            >
              <InlineStack gap={2} align="baseline">
                <Text as="span" weight="semibold">
                  Elise
                </Text>
                <Text as="span" family="mono" size="xs" tone="muted" className="max-sm:hidden">
                  {VERSION}
                </Text>
              </InlineStack>
            </Clickable>
          </div>
          {trail ? (
            <div className="shell-trail">
              <Text as="span" size="sm" weight="medium">
                {trail}
              </Text>
            </div>
          ) : null}
          <div className="shell-search">
            <SearchField
              id={SEARCH_ID}
              label={t("search")}
              labelHidden
              placeholder={t("search")}
              value={query}
              onValueChange={(next) => {
                setQuery(next);
                showGrid();
              }}
            />
            {query ? null : <Kbd aria-hidden>/</Kbd>}
          </div>
          <div className="shell-actions">
            <LocaleButton />
            <Button
              variant={panelOpen ? "outline" : "ghost"}
              size="icon"
              aria-label={t("appearance.title")}
              aria-expanded={panelOpen}
              onClick={() => setPanelOpen((open) => !open)}
            >
              <Palette aria-hidden />
            </Button>
          </div>
        </header>
        <div className="shell-body">
          <div className="shell-main">
            {!standalone ? (
              <Bento
                entries={entries}
                hero={filter === "all" && !needle}
                query={query.trim()}
                onReset={reset}
              />
            ) : entry ? (
              <ComponentPage entry={entry} />
            ) : (
              <EmptyState>
                <EmptyStateTitle>{t("notFound")}</EmptyStateTitle>
                <EmptyStateActions>
                  <Button variant="outline" onClick={showGrid}>
                    {t("empty.reset")}
                  </Button>
                </EmptyStateActions>
              </EmptyState>
            )}
          </div>
          {panelOpen ? <AppearancePanel value={theme} onChange={setTheme} /> : null}
        </div>
      </SidebarInset>
      {entry && !standalone ? <ComponentDialog entry={entry} /> : null}
    </SidebarProvider>
  );
};
