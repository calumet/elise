import type * as React from "react";

import { useLabel } from "./i18n";

/** El vacío de una lista con buscador: nombra lo escrito. */
export const NoMatch = ({ query }: { query: string }): React.JSX.Element => {
  const text = useLabel("list.empty", "Nothing matches “{query}”", { query });
  return <>{text}</>;
};
