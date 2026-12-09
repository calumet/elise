import type { Label } from "./es";

/** Los mismos textos en inglés. Con una clave de menos o de más no compila. */
export const en: Record<Label, string> = {
  checklistDialogApply: "Apply",
  checklistDialogCancel: "Cancel",
  checklistIncludedIn: "Included in “{label}”",
  checklistPickerAll: "All",
  checklistPickerCount: "{count} of {max} checked",
  checklistPickerEmpty: "There is nothing to choose.",
  checklistPickerFilters: "Filter",
  checklistPickerNoResults: "Nothing matches “{query}”.",
  checklistPickerSearch: "Search",
  checklistTableRange: "{from}-{to} of {total}",
  checklistTableRemove: "Remove",
  sortableHandle: "Move {label}",
  sortableTreeAfter: "after {target}",
  sortableTreeBefore: "before {target}",
  sortableTreeBlocked: "It cannot be dropped here",
  sortableTreeCanceled: "Move canceled. {label} goes back to its place.",
  sortableTreeDropped: "{label} dropped {placement}.",
  sortableTreeInside: "inside {target}",
  sortableTreeInstructions:
    "To move an item, press space. The up and down arrows change its position, and the left and right arrows its level. Press space again to drop it. Escape cancels.",
  sortableTreeMoved: "{label} goes {placement}.",
  sortableTreePickedUp: "{label} picked up, at level {level}.",
  sortableTreeRejected: "{label} cannot be dropped there and goes back to its place.",
  sortableTreeToggle: "What is inside {label}",
};
