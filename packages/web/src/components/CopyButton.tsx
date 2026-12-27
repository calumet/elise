import { Check, Copy } from "@calumet/elise-icons";
import { Button } from "@calumet/elise-ui/button";
import * as React from "react";

export const CopyButton = ({
  text,
  label,
  labelled = false,
}: {
  text: string;
  label: string;
  labelled?: boolean;
}) => {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = () => {
    void navigator.clipboard.writeText(text).then(() => setCopied(true));
  };
  const Icon = copied ? Check : Copy;

  return labelled ? (
    <Button variant="outline" size="sm" onClick={copy}>
      <Icon aria-hidden />
      {label}
    </Button>
  ) : (
    <Button variant="ghost" size="icon-sm" aria-label={label} onClick={copy}>
      <Icon aria-hidden />
    </Button>
  );
};
