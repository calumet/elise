import * as React from "react";

export const DrawerLayer: React.Context<"modal" | "popover"> = React.createContext<
  "modal" | "popover"
>("modal");

export const InDrawer: React.Context<boolean> = React.createContext(false);
