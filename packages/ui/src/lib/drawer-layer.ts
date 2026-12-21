import * as React from "react";

export const DrawerLayer: React.Context<"modal" | "popover"> = React.createContext<
  "modal" | "popover"
>("modal");
