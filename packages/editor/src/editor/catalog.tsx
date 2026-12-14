import { Search, X } from "@calumet/elise-icons";
import { Button } from "@calumet/elise-ui/button";
import { Clickable } from "@calumet/elise-ui/clickable";
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateMedia,
  EmptyStateTitle,
} from "@calumet/elise-ui/empty-state";
import { fold } from "@calumet/elise-ui/search";
import { SearchField } from "@calumet/elise-ui/search-field";
import { BlockStack } from "@calumet/elise-ui/stack";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@calumet/elise-ui/tabs";
import { Text } from "@calumet/elise-ui/text";
import { useEditorRef } from "platejs/react";
import * as React from "react";

import { useLabels, type Labels } from "../labels";
import { useSelectedBlock } from "./blocks";
import { useEditorCommands } from "./commands";
import { ITEMS } from "./insert-menu";
import { openLine, type InsertItem, type InsertItemId } from "./items";
import { isMediaKind, MediaDialogs, type MediaKind } from "./media-dialogs";
import { revealSelected } from "./motion";
import type { TemplateId } from "./templates";

const GROUPS: { label: keyof Labels; ids: InsertItemId[] }[] = [
  {
    label: "catalogText",
    ids: ["text", "h2", "h3", "bulleted", "numbered", "quote", "callout"],
  },
  { label: "catalogLayout", ids: ["columns", "spacer", "divider"] },
  { label: "catalogMedia", ids: ["image", "gallery", "video", "file"] },
  { label: "catalogActions", ids: ["table", "button"] },
];

const RETYPE = new Set<InsertItemId>(["h2", "h3", "bulleted", "numbered", "quote"]);
const LISTS = new Set<InsertItemId>(["bulleted", "numbered"]);

const HEAD = "h-1.5 w-3/4 rounded-full bg-muted-foreground";
const LINE = "h-1 w-full rounded-full bg-border-strong";

const Lines = ({ head = true }: { head?: boolean }): React.JSX.Element => (
  <span className="flex min-w-0 flex-1 flex-col gap-1">
    {head ? <span className={HEAD} /> : null}
    <span className={LINE} />
    <span className={`${LINE} w-2/3`} />
  </span>
);

const TEMPLATE_PREVIEWS: Record<TemplateId, () => React.JSX.Element> = {
  "text-image": () => (
    <>
      <Lines />
      <span className="flex-1 rounded-xs bg-muted" />
    </>
  ),
  team: () => (
    <>
      {[0, 1, 2].map((index) => (
        <span key={index} className="flex flex-1 flex-col items-center gap-1">
          <span className="size-3 rounded-full bg-muted" />
          <span className={LINE} />
        </span>
      ))}
    </>
  ),
  faq: () => (
    <span className="flex flex-1 flex-col gap-1">
      <span className={HEAD} />
      <span className={`${LINE} w-1/2 bg-muted-foreground`} />
      <span className={LINE} />
      <span className={`${LINE} w-1/2 bg-muted-foreground`} />
    </span>
  ),
  "call-to-action": () => (
    <span className="flex flex-1 flex-col items-start gap-1 rounded-xs bg-primary-subtle p-1">
      <span className={HEAD} />
      <span className="h-2 w-5 rounded-xs bg-primary" />
    </span>
  ),
};

const TemplatePreview = ({ id }: { id: TemplateId }): React.JSX.Element => {
  const Preview = TEMPLATE_PREVIEWS[id];
  return (
    <span
      aria-hidden="true"
      className="flex h-12 w-16 shrink-0 items-stretch gap-1 rounded-md border border-border bg-card p-1.5"
    >
      <Preview />
    </span>
  );
};

const matches = (query: string, ...parts: string[]): boolean =>
  fold(parts.join(" ")).includes(fold(query.trim()));

const Entry = ({
  Icon,
  media,
  label,
  description,
  onPick,
}: {
  Icon?: typeof Search;
  media?: React.ReactNode;
  label: string;
  description: string;
  onPick: () => void;
}): React.JSX.Element => (
  <li>
    <Clickable radius="sm" paddingX={2} paddingY={1} onClick={onPick}>
      <span className="flex items-center gap-3">
        {media ?? (
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-card text-foreground">
            {Icon ? <Icon aria-hidden="true" className="size-icon-md" /> : null}
          </span>
        )}
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-base font-medium text-foreground">{label}</span>
          <span className="truncate text-xs text-muted-foreground">{description}</span>
        </span>
      </span>
    </Clickable>
  </li>
);

const Empty = ({ query }: { query: string }): React.JSX.Element => {
  const t = useLabels();
  return (
    <EmptyState size="sm">
      <EmptyStateMedia>
        <Search />
      </EmptyStateMedia>
      <EmptyStateTitle>{t.catalogEmpty.replace("{query}", query.trim())}</EmptyStateTitle>
      <EmptyStateDescription>{t.noBlocks}</EmptyStateDescription>
    </EmptyState>
  );
};

export type EditorCatalogProps = {
  className?: string;
  onClose?: () => void;
};

export const EditorCatalog = ({ className, onClose }: EditorCatalogProps): React.JSX.Element => {
  const t = useLabels();
  const editor = useEditorRef();
  const commands = useEditorCommands();
  const headingId = React.useId();
  const [query, setQuery] = React.useState("");
  const [dialog, setDialog] = React.useState<MediaKind | null>(null);
  const selected = useSelectedBlock();
  const textBlocks = commands.items.some((item) => item.id === "text");

  const pick = (item: InsertItem) => {
    if (isMediaKind(item.id)) {
      setDialog(item.id);
      return;
    }
    if (!textBlocks && RETYPE.has(item.id)) openLine(editor);
    commands.insert(item.id, { replace: true });
    revealSelected(editor);
  };

  const pickTemplate = (id: TemplateId) => {
    if (commands.insertTemplate(id)) revealSelected(editor);
  };

  const target = selected ? t.catalogTarget.replace("{block}", selected.label) : t.catalogTargetEnd;

  const groups = GROUPS.map((group) => ({
    label: t[group.label],
    items: group.ids
      .flatMap((id) => commands.items.filter((item) => item.id === id))
      .filter(
        (item) =>
          !(textBlocks && LISTS.has(item.id)) &&
          matches(query, item.label, item.keywords, t[ITEMS[item.id].description]),
      ),
  })).filter((group) => group.items.length > 0);
  const templates = commands.templates.filter((template) =>
    matches(query, template.label, template.keywords, template.description),
  );

  return (
    <section
      data-slot="editor-catalog"
      aria-labelledby={headingId}
      className={`flex min-h-0 flex-col gap-3 ${className ?? ""}`.trim()}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <Text as="h2" id={headingId} data-slot="editor-panel-heading" size="lg" weight="semibold">
            {t.addBlock}
          </Text>
          <Text size="xs" tone="muted" lines={2}>
            {target}
          </Text>
        </div>
        {onClose ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={t.closePanel}
            className="-me-1.5 text-muted-foreground"
            onClick={onClose}
          >
            <X aria-hidden="true" />
          </Button>
        ) : null}
      </div>
      <SearchField
        label={t.searchCatalog}
        labelHidden
        placeholder={t.searchCatalog}
        value={query}
        onValueChange={setQuery}
      />
      <Tabs defaultValue="blocks" className="flex min-h-0 flex-col">
        <TabsList className="w-full">
          <TabsTrigger value="blocks" className="flex-1">
            {t.catalogBlocks}
          </TabsTrigger>
          <TabsTrigger value="templates" className="flex-1">
            {t.templates}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="blocks" className="mt-3 p-0">
          {groups.length ? (
            <BlockStack gap={4}>
              {groups.map((group) => (
                <BlockStack key={group.label} gap={1}>
                  <Text as="h3" size="xs" weight="medium" tone="muted" className="px-2">
                    {group.label}
                  </Text>
                  <ul className="m-0 flex list-none flex-col p-0">
                    {group.items.map((item) => (
                      <Entry
                        key={item.id}
                        Icon={ITEMS[item.id].Icon}
                        label={item.label}
                        description={t[ITEMS[item.id].description]}
                        onPick={() => pick(item)}
                      />
                    ))}
                  </ul>
                </BlockStack>
              ))}
            </BlockStack>
          ) : (
            <Empty query={query} />
          )}
        </TabsContent>
        <TabsContent value="templates" className="mt-3 p-0">
          {templates.length ? (
            <ul className="m-0 flex list-none flex-col p-0">
              {templates.map((template) => (
                <Entry
                  key={template.id}
                  media={<TemplatePreview id={template.id} />}
                  label={template.label}
                  description={template.description}
                  onPick={() => pickTemplate(template.id)}
                />
              ))}
            </ul>
          ) : (
            <Empty query={query} />
          )}
        </TabsContent>
      </Tabs>
      <MediaDialogs open={dialog} onClose={() => setDialog(null)} />
    </section>
  );
};
