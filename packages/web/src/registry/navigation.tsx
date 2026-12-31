import { useTranslation } from "@calumet/elise-i18n";
import { Bold, ChevronsUpDown, Italic, List, Underline } from "@calumet/elise-icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@calumet/elise-ui/accordion";
import { Box } from "@calumet/elise-ui/box";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@calumet/elise-ui/breadcrumb";
import { Button } from "@calumet/elise-ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@calumet/elise-ui/collapsible";
import { DropdownMenuItem, DropdownMenuSeparator } from "@calumet/elise-ui/dropdown-menu";
import { Link } from "@calumet/elise-ui/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuToggle,
  NavigationMenuTrigger,
} from "@calumet/elise-ui/navigation-menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@calumet/elise-ui/pagination";
import { ScrollArea } from "@calumet/elise-ui/scroll-area";
import { InlineStack } from "@calumet/elise-ui/stack";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@calumet/elise-ui/tabs";
import { Text } from "@calumet/elise-ui/text";
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@calumet/elise-ui/toolbar";
import { UserMenu } from "@calumet/elise-ui/user-menu";
import { useState } from "react";

import type { Entry } from "./entry";

const stay = (event: React.MouseEvent) => event.preventDefault();

const COURSE_TABS = ["grades", "attendance", "schedule", "students"];

const MENU_LINKS = ["students", "grades", "levels"];

const STUDENTS = [
  "Anderson Acuña",
  "Andrés Felipe Olivar",
  "Daniel Pérez",
  "Danna Prada",
  "Duvan Jamid Vargas",
  "Juan David Escalante",
  "Juan Lipez",
  "Karen Tatiana Pimiento",
  "Luis Andres Gonzalez",
  "Luis Ignacio Gonzalez",
  "Marco Pinzón",
  "Nestor Clavijo",
  "Romel Pérez",
];

const PAGES = [1, 2, 3, 4];

const PaginationPreview = () => {
  const [page, setPage] = useState(2);
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious disabled={page === 1} onClick={() => setPage(page - 1)} />
        </PaginationItem>
        {PAGES.map((number) => (
          <PaginationItem key={number}>
            <PaginationLink
              href="#"
              isActive={number === page}
              onClick={(event) => {
                event.preventDefault();
                setPage(number);
              }}
            >
              {number}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext disabled={page === PAGES.length} onClick={() => setPage(page + 1)} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export const navigation: Entry[] = [
  {
    slug: "tabs",
    name: "Tabs",
    category: "navigation",
    source: "@calumet/elise-ui/tabs",
    span: "wide",
    Preview: () => {
      const { t } = useTranslation("navigation");
      return (
        <div className="w-full max-w-md">
          <Tabs defaultValue="grades">
            <TabsList aria-label={t("tabs.label")}>
              {COURSE_TABS.map((tab) => (
                <TabsTrigger key={tab} value={tab}>
                  {t(`tabs.${tab}`)}
                </TabsTrigger>
              ))}
            </TabsList>
            {COURSE_TABS.map((tab) => (
              <TabsContent key={tab} value={tab} padding="none">
                <Text size="sm" tone="muted">
                  {t(`tabs.${tab}.summary`)}
                </Text>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      );
    },
  },
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    category: "navigation",
    source: "@calumet/elise-ui/breadcrumb",
    Preview: () => {
      const { t } = useTranslation("navigation");
      return (
        <Breadcrumb aria-label={t("breadcrumb.label")}>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#" onClick={stay}>
                {t("breadcrumb.courses")}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#" onClick={stay}>
                {t("breadcrumb.group")}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{t("breadcrumb.grades")}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      );
    },
  },
  {
    slug: "accordion",
    name: "Accordion",
    category: "navigation",
    source: "@calumet/elise-ui/accordion",
    Preview: () => {
      const { t } = useTranslation("navigation");
      return (
        <div className="w-full max-w-60">
          <Accordion type="single" collapsible defaultValue="first">
            <AccordionItem value="first">
              <AccordionTrigger>{t("accordion.first.title")}</AccordionTrigger>
              <AccordionContent>{t("accordion.first.body")}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="second">
              <AccordionTrigger>{t("accordion.second.title")}</AccordionTrigger>
              <AccordionContent>{t("accordion.second.body")}</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      );
    },
  },
  {
    slug: "navigation-menu",
    name: "NavigationMenu",
    category: "navigation",
    source: "@calumet/elise-ui/navigation-menu",
    span: "wide",
    Preview: () => {
      const { t } = useTranslation("navigation");
      return (
        <NavigationMenu variant="plain" className="max-md:self-start">
          <InlineStack gapX={3}>
            <Text as="span" size="lg" weight="bold">
              {t("navigation-menu.brand")}
            </Text>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>{t("navigation-menu.courses")}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <NavigationMenuLink href="#" onClick={stay}>
                    {t("navigation-menu.groupA")}
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#" onClick={stay}>
                    {t("navigation-menu.groupB")}
                  </NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
              {MENU_LINKS.map((link) => (
                <NavigationMenuItem key={link}>
                  <NavigationMenuLink href="#" onClick={stay}>
                    {t(`navigation-menu.${link}`)}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
            <NavigationMenuToggle className="ms-auto" />
          </InlineStack>
        </NavigationMenu>
      );
    },
  },
  {
    slug: "pagination",
    name: "Pagination",
    category: "navigation",
    source: "@calumet/elise-ui/pagination",
    Preview: PaginationPreview,
  },
  {
    slug: "collapsible",
    name: "Collapsible",
    category: "navigation",
    source: "@calumet/elise-ui/collapsible",
    Preview: () => {
      const { t } = useTranslation("navigation");
      return (
        <div className="w-full max-w-60">
          <Box padding={3} background="card" border radius="md">
            <Collapsible defaultOpen>
              <InlineStack justify="between" gap={2} wrap={false}>
                <Text size="sm" weight="semibold">
                  {t("collapsible.title")}
                </Text>
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="icon-sm" aria-label={t("collapsible.toggle")}>
                    <ChevronsUpDown aria-hidden />
                  </Button>
                </CollapsibleTrigger>
              </InlineStack>
              <CollapsibleContent>
                <Text size="sm" tone="muted" className="mt-2">
                  {t("collapsible.body")}
                </Text>
              </CollapsibleContent>
            </Collapsible>
          </Box>
        </div>
      );
    },
  },
  {
    slug: "toolbar",
    name: "Toolbar",
    category: "navigation",
    source: "@calumet/elise-ui/toolbar",
    Preview: () => {
      const { t } = useTranslation("navigation");
      return (
        <Toolbar aria-label={t("toolbar.label")}>
          <ToolbarButton aria-label={t("toolbar.bold")}>
            <Bold aria-hidden className="size-icon-md" />
          </ToolbarButton>
          <ToolbarButton aria-label={t("toolbar.italic")}>
            <Italic aria-hidden className="size-icon-md" />
          </ToolbarButton>
          <ToolbarButton aria-label={t("toolbar.underline")}>
            <Underline aria-hidden className="size-icon-md" />
          </ToolbarButton>
          <ToolbarSeparator />
          <ToolbarButton aria-label={t("toolbar.list")}>
            <List aria-hidden className="size-icon-md" />
          </ToolbarButton>
        </Toolbar>
      );
    },
  },
  {
    slug: "scroll-area",
    name: "ScrollArea",
    category: "navigation",
    source: "@calumet/elise-ui/scroll-area",
    span: "tall",
    Preview: () => (
      <div className="w-full max-w-60">
        <Box border radius="md" overflowHidden>
          <ScrollArea className="h-72">
            <ul className="divide-y divide-border">
              {STUDENTS.map((student) => (
                <li key={student} className="px-3 py-2">
                  <Text size="sm">{student}</Text>
                </li>
              ))}
            </ul>
          </ScrollArea>
        </Box>
      </div>
    ),
  },
  {
    slug: "link",
    name: "Link",
    category: "navigation",
    source: "@calumet/elise-ui/link",
    Preview: () => {
      const { t } = useTranslation("navigation");
      return (
        <div className="max-w-60">
          <Text size="sm">
            {t("link.before")}{" "}
            <Link href="#" onClick={stay}>
              {t("link.rules")}
            </Link>{" "}
            {t("link.between")}{" "}
            <Link href="#" tone="muted" onClick={stay}>
              {t("link.help")}
            </Link>
          </Text>
        </div>
      );
    },
  },
  {
    slug: "user-menu",
    name: "UserMenu",
    category: "navigation",
    source: "@calumet/elise-ui/user-menu",
    Preview: () => {
      const { t } = useTranslation("navigation");
      return (
        <UserMenu name="Juan Lipez" detail={t("user-menu.detail")}>
          <DropdownMenuItem>{t("user-menu.profile")}</DropdownMenuItem>
          <DropdownMenuItem>{t("user-menu.courses")}</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>{t("user-menu.signOut")}</DropdownMenuItem>
        </UserMenu>
      );
    },
  },
];
