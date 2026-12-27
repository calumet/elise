import { useTranslation } from "@calumet/elise-i18n";
import { ArrowUpRight, Maximize2, Search } from "@calumet/elise-icons";
import { Badge } from "@calumet/elise-ui/badge";
import { Button } from "@calumet/elise-ui/button";
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateMedia,
  EmptyStateTitle,
} from "@calumet/elise-ui/empty-state";
import { Heading } from "@calumet/elise-ui/heading";
import { Input } from "@calumet/elise-ui/input";
import { Link } from "@calumet/elise-ui/link";
import { BlockStack, InlineStack } from "@calumet/elise-ui/stack";
import { Text } from "@calumet/elise-ui/text";
import * as React from "react";
import { flushSync } from "react-dom";

import { CALUMET_URL, DOCS_URL, INSTALL_COMMAND, PACKAGES, REPO_URL } from "../config";
import { type Box, pack, type Size } from "../pack";
import type { Entry } from "../registry";
import { componentPath, isPlainClick, navigate } from "../router";
import { CopyButton } from "./CopyButton";

const SIZES: Record<NonNullable<Entry["span"]>, Size> = {
  wide: { w: 2, h: 1 },
  tall: { w: 1, h: 2 },
  large: { w: 2, h: 2 },
  full: { w: Number.POSITIVE_INFINITY, h: 3 },
};
const UNIT: Size = { w: 1, h: 1 };
const MIN_COLUMN = 280;
const JUMP = MIN_COLUMN / 4;

const column = (box: Box): string => `${box.col + 1} / span ${box.w}`;
const row = (box: Box): string => `${box.row + 1} / span ${box.h}`;

const Hero = ({ box }: { box: Box }) => {
  const { t } = useTranslation("app");
  const [before, after] = t("hero.lede").split("Calumet");
  return (
    <section
      className="bento-hero"
      style={{ "--bento-column": column(box), "--bento-row": row(box) } as React.CSSProperties}
    >
      <BlockStack gap={3}>
        <InlineStack gap={4}>
          <svg className="bento-logo" viewBox="32 32 192 192" aria-hidden>
            <path d="M128 32H224V128A96 96 0 0 1 128 224H43.31L149.66 117.66 138.34 106.34 32 212.69V128A96 96 0 0 1 128 32Z" />
          </svg>
          <Heading level={1} size="6xl">
            Elise
          </Heading>
        </InlineStack>
        <Text size="lg" tone="muted">
          {before}
          <Link href={CALUMET_URL} tone="neutral" underline="always">
            Calumet
          </Link>
          {after}
        </Text>
      </BlockStack>
      <BlockStack gap={4}>
        <div className="bento-install">
          <Input readOnly family="mono" aria-label={t("hero.install")} value={INSTALL_COMMAND} />
          <CopyButton text={INSTALL_COMMAND} label={t("hero.copy")} />
        </div>
        <InlineStack as="ul" gap={1} wrap>
          {PACKAGES.map((name) => (
            <li key={name}>
              <Badge variant="outline" size="sm">
                {name}
              </Badge>
            </li>
          ))}
        </InlineStack>
        <InlineStack gap={2} wrap>
          <Button asChild variant="outline" size="sm">
            <a href={DOCS_URL}>{t("hero.docs")}</a>
          </Button>
          <Button asChild variant="ghost" size="sm">
            <a href={REPO_URL}>GitHub</a>
          </Button>
        </InlineStack>
      </BlockStack>
    </section>
  );
};

const Stage = React.memo(({ entry }: { entry: Entry }) => {
  const { Preview } = entry;
  return <Preview />;
});

const Cell = ({ entry, box }: { entry: Entry; box: Box }) => {
  const { t } = useTranslation("app");
  const href = componentPath(entry.slug);
  const open = () => navigate(href, true);
  const { Detail } = entry;
  return (
    <article
      className="cell"
      style={{ "--bento-column": column(box), "--bento-row": row(box) } as React.CSSProperties}
    >
      <div className="cell-head">
        <Text as="span" size="sm" weight="medium" tone="muted">
          {Detail ? (
            <Link
              href={href}
              tone="muted"
              underline="hover"
              onClick={(event) => {
                if (!isPlainClick(event)) return;
                event.preventDefault();
                open();
              }}
            >
              {entry.name}
            </Link>
          ) : (
            entry.name
          )}
        </Text>
        {Detail ? (
          <div className="cell-actions">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`${t("cell.expand")}: ${entry.name}`}
              onClick={open}
            >
              <Maximize2 aria-hidden />
            </Button>
            <Button asChild variant="ghost" size="icon-sm">
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t("cell.openTab")}: ${entry.name}`}
              >
                <ArrowUpRight aria-hidden />
              </a>
            </Button>
          </div>
        ) : null}
      </div>
      <div className="cell-stage">
        <Stage entry={entry} />
      </div>
    </article>
  );
};

type Place = { left: number; top: number };

const fit = (node: HTMLElement) => Math.max(1, Math.floor(node.clientWidth / MIN_COLUMN));

const settle = (node: HTMLElement, places: WeakMap<Element, Place>, glide: boolean) => {
  const style = getComputedStyle(node);
  const timing = {
    duration: Number.parseFloat(style.getPropertyValue("--duration-slow")),
    easing: style.getPropertyValue("--ease-out"),
    composite: "add" as const,
  };
  for (const cell of node.children) {
    if (!(cell instanceof HTMLElement)) continue;
    const place = { left: cell.offsetLeft, top: cell.offsetTop };
    const from = places.get(cell);
    places.set(cell, place);
    if (!glide || !from || (from.left === place.left && from.top === place.top)) continue;
    cell.animate(
      [
        { translate: `${from.left - place.left}px ${from.top - place.top}px` },
        { translate: "0 0" },
      ],
      timing,
    );
  }
};

export const Bento = ({
  entries,
  hero,
  query,
  onReset,
}: {
  entries: Entry[];
  hero: boolean;
  query: string;
  onReset: () => void;
}) => {
  const { t } = useTranslation("app");
  const [node, setNode] = React.useState<HTMLDivElement | null>(null);
  const [columns, setColumns] = React.useState(1);
  const layout = React.useRef({
    places: new WeakMap<Element, Place>(),
    glide: false,
    columns: 1,
    width: 0,
  });
  React.useLayoutEffect(() => {
    if (!node) return;
    const state = layout.current;
    const observer = new ResizeObserver(() => {
      const width = node.clientWidth;
      const next = fit(node);
      state.glide =
        state.width > 0 &&
        (next !== state.columns || Math.abs(width - state.width) > JUMP) &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      state.columns = next;
      state.width = width;
      flushSync(() => setColumns(next));
      settle(node, state.places, state.glide);
      state.glide = false;
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [node]);
  const boxes = React.useMemo(
    () =>
      pack(
        [
          ...(hero ? [SIZES.large] : []),
          ...entries.map((entry) => (entry.span ? SIZES[entry.span] : UNIT)),
        ],
        columns,
      ),
    [entries, hero, columns],
  );
  React.useLayoutEffect(() => {
    if (node) settle(node, layout.current.places, layout.current.glide);
  }, [node, boxes]);
  const offset = hero ? 1 : 0;

  if (entries.length === 0) {
    return (
      <EmptyState>
        <EmptyStateMedia>
          <Search aria-hidden />
        </EmptyStateMedia>
        <EmptyStateTitle>{t("empty.title", { query })}</EmptyStateTitle>
        <EmptyStateDescription>{t("empty.description")}</EmptyStateDescription>
        <EmptyStateActions>
          <Button variant="outline" onClick={onReset}>
            {t("empty.reset")}
          </Button>
        </EmptyStateActions>
      </EmptyState>
    );
  }
  return (
    <div
      ref={setNode}
      className="bento"
      style={{ "--bento-columns": columns } as React.CSSProperties}
    >
      {hero ? <Hero box={boxes[0]} /> : null}
      {entries.map((entry, index) => (
        <Cell key={entry.slug} entry={entry} box={boxes[index + offset]} />
      ))}
    </div>
  );
};
