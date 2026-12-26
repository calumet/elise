import { useTranslation } from "@calumet/elise-i18n";
import { ArrowUpRight } from "@calumet/elise-icons";
import { Button } from "@calumet/elise-ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@calumet/elise-ui/dialog";
import { Heading } from "@calumet/elise-ui/heading";
import { BlockStack, InlineStack } from "@calumet/elise-ui/stack";
import { Text } from "@calumet/elise-ui/text";
import type * as React from "react";

import type { Entry } from "../registry";
import { componentPath } from "../router";
import { CopyButton } from "./CopyButton";

export type DetailedEntry = Entry & { Detail: React.ComponentType };

const importLine = (entry: Entry): string => `import { ${entry.name} } from "${entry.source}";`;

const CopyImport = ({ entry, labelled }: { entry: Entry; labelled?: boolean }) => {
  const { t } = useTranslation("app");
  return entry.source ? (
    <CopyButton text={importLine(entry)} label={t("copyImport")} labelled={labelled} />
  ) : null;
};

export const ComponentDialog = ({ entry }: { entry: DetailedEntry }) => {
  const { t } = useTranslation("app");
  const { Detail } = entry;
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) window.history.back();
      }}
    >
      <DialogContent size="lg">
        <DialogHeader>
          <DialogTitle>{entry.name}</DialogTitle>
          <DialogDescription>{entry.source}</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <Detail />
        </DialogBody>
        <DialogFooter>
          <CopyImport entry={entry} labelled />
          <Button asChild variant="outline" size="sm">
            <a href={componentPath(entry.slug)} target="_blank" rel="noreferrer">
              {t("openTab")}
              <ArrowUpRight aria-hidden />
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const ComponentPage = ({ entry }: { entry: DetailedEntry }) => {
  const { Detail } = entry;
  return (
    <div className="detail-page">
      <BlockStack gap={6}>
        <BlockStack gap={1}>
          <Heading level={1} size="xl">
            {entry.name}
          </Heading>
          <InlineStack gap={1} align="center">
            <Text family="mono" size="sm" tone="muted">
              {entry.source}
            </Text>
            <CopyImport entry={entry} />
          </InlineStack>
        </BlockStack>
        <Detail />
      </BlockStack>
    </div>
  );
};
