import { useTranslation } from "@calumet/elise-i18n";
import {
  darkTheme,
  type Decision,
  DECISIONS,
  type EliseTheme,
  type EliseVar,
  lightTheme,
  parse,
  set,
  ThemeEditor,
} from "@calumet/elise-themes";

const SHEETS = { light: lightTheme, dark: darkTheme };
type Mode = keyof typeof SHEETS;

const PAPER = DECISIONS.find((decision) => decision.id === "paper") as Decision;
const SIDE = (Object.keys(darkTheme) as EliseVar[]).filter(
  (name) => darkTheme[name] !== lightTheme[name],
);
const MARK = "--mode";

const MODE: Decision = {
  id: "mode",
  kind: "choice",
  label: "Mode",
  description: "Light or dark. The page colour follows it.",
  group: "colors",
  card: "mode",
  shape: "page",
  columns: 2,
  options: [
    { id: "light", label: "Light" },
    { id: "dark", label: "Dark" },
  ],
  writes: [MARK],
  apply: (mode) => ({
    [MARK]: mode,
    ...Object.fromEntries(SIDE.map((name) => [name, SHEETS[mode as Mode][name]])),
  }),
  read: (theme) => ((parse(theme["--background"] ?? "")?.l ?? 1) < 0.5 ? "dark" : "light"),
};

const SHOWN = [MODE, ...DECISIONS];

export const followSystem = (theme: EliseTheme, dark: boolean): EliseTheme =>
  dark && !("--background" in theme) ? set(PAPER, theme, darkTheme["--background"]) : theme;

export const AppearancePanel = ({
  value,
  onChange,
}: {
  value: EliseTheme;
  onChange: (theme: EliseTheme) => void;
}) => {
  const { t } = useTranslation("app");
  return (
    <aside aria-label={t("appearance.title")} className="shell-panel">
      <ThemeEditor
        value={value}
        decisions={SHOWN}
        className="h-full"
        onChange={(next) => {
          const mode = next[MARK] as Mode | undefined;
          const paper = mode && SHEETS[mode]["--background"];
          onChange(paper ? { ...set(PAPER, value, paper), "--background": paper } : next);
        }}
      />
    </aside>
  );
};
