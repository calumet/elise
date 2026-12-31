import { openAlert } from "@calumet/elise-alerts";
import { formatNumber, useTranslation } from "@calumet/elise-i18n";
import { toast } from "@calumet/elise-toasts";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogBody,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@calumet/elise-ui/alert-dialog";
import { Avatar, AvatarFallback, initialsOf } from "@calumet/elise-ui/avatar";
import { Box } from "@calumet/elise-ui/box";
import { Button } from "@calumet/elise-ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@calumet/elise-ui/command";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@calumet/elise-ui/context-menu";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@calumet/elise-ui/dialog";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@calumet/elise-ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@calumet/elise-ui/dropdown-menu";
import { Field } from "@calumet/elise-ui/field";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@calumet/elise-ui/hover-card";
import { Input } from "@calumet/elise-ui/input";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@calumet/elise-ui/menubar";
import { Popover, PopoverContent, PopoverTrigger } from "@calumet/elise-ui/popover";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@calumet/elise-ui/sheet";
import { BlockStack, InlineStack } from "@calumet/elise-ui/stack";
import { Text } from "@calumet/elise-ui/text";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@calumet/elise-ui/tooltip";
import { useIsMobile } from "@calumet/elise-ui/use-mobile";
import * as React from "react";

import type { Entry } from "./entry";

const teacher = "Romel Pérez";
const student = "Karen Tatiana Pimiento";

const DialogPreview = () => {
  const { t } = useTranslation("overlays");
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>{t("dialog.trigger")}</Button>
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>{t("dialog.title")}</DialogTitle>
          <DialogDescription>{t("dialog.description")}</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <Field label={t("dialog.field")}>
            {(control) => <Input {...control} placeholder={t("dialog.placeholder")} />}
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">{t("dialog.cancel")}</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>{t("dialog.confirm")}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const TooltipPreview = () => {
  const { t, locale } = useTranslation("overlays");
  const [anchor, setAnchor] = React.useState<HTMLDivElement | null>(null);
  return (
    <div className="cell-anchor" ref={setAnchor}>
      <TooltipProvider>
        <Tooltip open>
          <TooltipTrigger asChild>
            <Button variant="outline">
              {t("tooltip.trigger", {
                value: formatNumber(4.2, { locale, minimumFractionDigits: 1 }),
              })}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom" avoidCollisions={false} container={anchor}>
            {t("tooltip.content")}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
};

const MenubarPreview = () => {
  const { t } = useTranslation("overlays");
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>{t("menubar.course")}</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>{t("menubar.newCourse")}</MenubarItem>
          <MenubarItem>{t("menubar.duplicate")}</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>{t("menubar.archive")}</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{t("menubar.grades")}</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>{t("menubar.record")}</MenubarItem>
          <MenubarItem>{t("menubar.import")}</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>{t("menubar.publish")}</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>{t("menubar.view")}</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>{t("menubar.byStudent")}</MenubarItem>
          <MenubarItem>{t("menubar.byTerm")}</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

const AlertDialogPreview = () => {
  const { t } = useTranslation("overlays");
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" tone="danger">
          {t("alert-dialog.trigger")}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("alert-dialog.title", { name: student })}</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <AlertDialogDescription>{t("alert-dialog.description")}</AlertDialogDescription>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogCancel>{t("alert-dialog.cancel")}</AlertDialogCancel>
          <AlertDialogAction tone="danger">{t("alert-dialog.confirm")}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

const keep = (event: Event) => event.preventDefault();

const PopoverPreview = () => {
  const { t } = useTranslation("overlays");
  const mobile = useIsMobile();
  const [open, setOpen] = React.useState<boolean>();
  const [anchor, setAnchor] = React.useState<HTMLDivElement | null>(null);
  const resting = mobile
    ? {}
    : {
        avoidCollisions: false,
        onOpenAutoFocus: keep,
        onInteractOutside: keep,
        onEscapeKeyDown: keep,
      };
  return (
    <div className="cell-anchor" ref={setAnchor}>
      <Popover open={open ?? !mobile} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline">{t("popover.trigger")}</Button>
        </PopoverTrigger>
        <PopoverContent className="w-56" container={anchor} {...resting}>
          <Text weight="medium">{t("popover.title")}</Text>
          <Text size="sm" tone="muted">
            {t("popover.schedule")}
          </Text>
          <Text size="sm" tone="muted">
            {t("popover.room")}
          </Text>
        </PopoverContent>
      </Popover>
    </div>
  );
};

const SheetPreview = () => {
  const { t } = useTranslation("overlays");
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">{t("sheet.trigger")}</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{t("sheet.title")}</SheetTitle>
          <SheetDescription>{t("sheet.description")}</SheetDescription>
        </SheetHeader>
        <SheetBody className="flex flex-col gap-4">
          <Field label={t("sheet.teacher")}>
            {(control) => <Input {...control} placeholder={teacher} />}
          </Field>
          <Field label={t("sheet.grade")}>
            {(control) => <Input {...control} placeholder="7B" />}
          </Field>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">{t("sheet.clear")}</Button>
          </SheetClose>
          <SheetClose asChild>
            <Button>{t("sheet.apply")}</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

const DropdownMenuPreview = () => {
  const { t } = useTranslation("overlays");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">{t("dropdown-menu.trigger")}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>{t("dropdown-menu.label")}</DropdownMenuLabel>
        <DropdownMenuItem>{t("dropdown-menu.viewGrades")}</DropdownMenuItem>
        <DropdownMenuItem>{t("dropdown-menu.changeGrade")}</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem tone="danger">{t("dropdown-menu.withdraw")}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const ContextMenuPreview = () => {
  const { t } = useTranslation("overlays");
  return (
    <div className="w-full max-w-60">
      <ContextMenu>
        <ContextMenuTrigger asChild>
          <Box border radius="md" className="flex h-24 items-center justify-center">
            <Text as="span" size="sm" tone="muted">
              {t("context-menu.target")}
            </Text>
          </Box>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>{t("context-menu.open")}</ContextMenuItem>
          <ContextMenuItem>{t("context-menu.duplicate")}</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem>{t("context-menu.archive")}</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  );
};

const CommandPreview = () => {
  const { t } = useTranslation("overlays");
  const run = (command: string) => () =>
    toast({ title: t("command.title"), description: t(`command.${command}`) });
  return (
    <div className="w-full max-w-72">
      <Box background="card" border radius="lg" overflowHidden>
        <Command>
          <CommandInput placeholder={t("command.placeholder")} />
          <CommandList label={t("command.list")}>
            <CommandEmpty>{t("command.empty")}</CommandEmpty>
            <CommandGroup heading={t("command.actions")}>
              <CommandItem onSelect={run("record")}>
                {t("command.record")}
                <CommandShortcut>⌘N</CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={run("enroll")}>{t("command.enroll")}</CommandItem>
            </CommandGroup>
            <CommandGroup heading={t("command.goTo")}>
              <CommandItem onSelect={run("courses")}>{t("command.courses")}</CommandItem>
              <CommandItem onSelect={run("reports")}>{t("command.reports")}</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </Box>
    </div>
  );
};

const HoverCardPreview = () => {
  const { t } = useTranslation("overlays");
  return (
    <div className="cell-anchor">
      <HoverCard open>
        <HoverCardTrigger asChild>
          <Button variant="outline">{teacher}</Button>
        </HoverCardTrigger>
        <HoverCardContent avoidCollisions={false}>
          <InlineStack gap={3} wrap={false}>
            <Avatar>
              <AvatarFallback>{initialsOf(teacher)}</AvatarFallback>
            </Avatar>
            <BlockStack>
              <Text weight="semibold">{teacher}</Text>
              <Text size="sm" tone="muted">
                {t("hover-card.role")}
              </Text>
            </BlockStack>
          </InlineStack>
        </HoverCardContent>
      </HoverCard>
    </div>
  );
};

const DrawerPreview = () => {
  const { t } = useTranslation("overlays");
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">{t("drawer.trigger")}</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t("drawer.title")}</DrawerTitle>
          <DrawerDescription>{t("drawer.description")}</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <Field label={t("drawer.field")}>
            {(control) => <Input {...control} type="email" placeholder={t("drawer.placeholder")} />}
          </Field>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">{t("drawer.cancel")}</Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button>{t("drawer.send")}</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

const ToastPreview = () => {
  const { t } = useTranslation("overlays");
  return (
    <Button
      onClick={() =>
        toast({
          title: t("toast.title"),
          description: t("toast.description"),
          variant: "success",
        })
      }
    >
      {t("toast.trigger")}
    </Button>
  );
};

const OpenAlertPreview = () => {
  const { t } = useTranslation("overlays");
  return (
    <InlineStack gap={2} wrap justify="center">
      <Button
        variant="outline"
        onClick={() =>
          openAlert({
            variant: "success",
            title: t("open-alert.savedTitle"),
            description: t("open-alert.savedDescription"),
          })
        }
      >
        {t("open-alert.notify")}
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          openAlert({
            variant: "confirm",
            title: t("open-alert.confirmTitle"),
            description: t("open-alert.confirmDescription"),
            confirmLabel: t("open-alert.confirm"),
            cancelLabel: t("open-alert.cancel"),
          })
        }
      >
        {t("open-alert.ask")}
      </Button>
    </InlineStack>
  );
};

export const overlays: Entry[] = [
  {
    slug: "dialog",
    name: "Dialog",
    category: "overlays",
    source: "@calumet/elise-ui/dialog",
    Preview: DialogPreview,
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    category: "overlays",
    source: "@calumet/elise-ui/tooltip",
    Preview: TooltipPreview,
  },
  {
    slug: "menubar",
    name: "Menubar",
    category: "overlays",
    source: "@calumet/elise-ui/menubar",
    span: "wide",
    Preview: MenubarPreview,
  },
  {
    slug: "alert-dialog",
    name: "AlertDialog",
    category: "overlays",
    source: "@calumet/elise-ui/alert-dialog",
    Preview: AlertDialogPreview,
  },
  {
    slug: "popover",
    name: "Popover",
    category: "overlays",
    source: "@calumet/elise-ui/popover",
    Preview: PopoverPreview,
  },
  {
    slug: "sheet",
    name: "Sheet",
    category: "overlays",
    source: "@calumet/elise-ui/sheet",
    Preview: SheetPreview,
  },
  {
    slug: "dropdown-menu",
    name: "DropdownMenu",
    category: "overlays",
    source: "@calumet/elise-ui/dropdown-menu",
    Preview: DropdownMenuPreview,
  },
  {
    slug: "context-menu",
    name: "ContextMenu",
    category: "overlays",
    source: "@calumet/elise-ui/context-menu",
    Preview: ContextMenuPreview,
  },
  {
    slug: "command",
    name: "Command",
    category: "overlays",
    source: "@calumet/elise-ui/command",
    span: "tall",
    Preview: CommandPreview,
  },
  {
    slug: "hover-card",
    name: "HoverCard",
    category: "overlays",
    source: "@calumet/elise-ui/hover-card",
    span: "wide",
    Preview: HoverCardPreview,
  },
  {
    slug: "drawer",
    name: "Drawer",
    category: "overlays",
    source: "@calumet/elise-ui/drawer",
    Preview: DrawerPreview,
  },
  {
    slug: "toast",
    name: "Toast",
    category: "overlays",
    source: "@calumet/elise-toasts",
    Preview: ToastPreview,
  },
  {
    slug: "open-alert",
    name: "openAlert",
    category: "overlays",
    source: "@calumet/elise-alerts",
    Preview: OpenAlertPreview,
  },
];
