import { useTranslation } from "@calumet/elise-i18n";
import {
  Compass,
  Layers,
  LayoutGrid,
  type LucideIcon,
  PanelsTopLeft,
  Table2,
  TextCursorInput,
} from "@calumet/elise-icons";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@calumet/elise-ui/sidebar";
import * as React from "react";

import { CATEGORIES, type Category } from "../registry";

export type Filter = Category | "all";

const ICONS: Record<Filter, LucideIcon> = {
  all: LayoutGrid,
  forms: TextCursorInput,
  data: Table2,
  overlays: Layers,
  navigation: Compass,
  layout: PanelsTopLeft,
};

const FILTERS: Filter[] = ["all", ...CATEGORIES];

export const Rail = ({
  filter,
  onFilterChange,
  onExpandedChange,
}: {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  onExpandedChange: (expanded: boolean) => void;
}) => {
  const { t } = useTranslation("app");
  const windowBlurred = React.useRef(false);
  return (
    <Sidebar
      collapsible="icon"
      onMouseEnter={() => onExpandedChange(true)}
      onMouseLeave={() => onExpandedChange(false)}
      onFocus={() => {
        if (!windowBlurred.current) onExpandedChange(true);
        windowBlurred.current = false;
      }}
      onBlur={(event) => {
        windowBlurred.current = !document.hasFocus();
        if (!event.currentTarget.contains(event.relatedTarget)) onExpandedChange(false);
      }}
    >
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu aria-label={t("categories")}>
            {FILTERS.map((id) => {
              const Icon = ICONS[id];
              return (
                <SidebarMenuItem key={id}>
                  <SidebarMenuButton
                    isActive={filter === id}
                    aria-pressed={filter === id}
                    onClick={() => onFilterChange(id)}
                  >
                    <Icon aria-hidden />
                    <span>{t(`category.${id}`)}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};
