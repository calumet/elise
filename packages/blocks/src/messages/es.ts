/** Los textos de elise-blocks en español, que es el idioma por defecto. */
export const es = {
  checklistDialogApply: "Aplicar",
  checklistDialogCancel: "Cancelar",
  checklistIncludedIn: "Incluido en «{label}»",
  checklistPickerAll: "Todas",
  checklistPickerCount: "{count} de {max} marcadas",
  checklistPickerEmpty: "No hay opciones para elegir.",
  checklistPickerFilters: "Filtrar",
  checklistPickerNoResults: "Nada coincide con «{query}».",
  checklistPickerSearch: "Buscar",
  checklistTableRange: "{from}-{to} de {total}",
  checklistTableRemove: "Retirar",
  sortableHandle: "Mover {label}",
  sortableTreeAfter: "después de {target}",
  sortableTreeBefore: "antes de {target}",
  sortableTreeBlocked: "No se puede soltar aquí",
  sortableTreeCanceled: "Movimiento cancelado. {label} vuelve a su sitio.",
  sortableTreeDropped: "{label} soltado {placement}.",
  sortableTreeInside: "dentro de {target}",
  sortableTreeInstructions:
    "Para mover un elemento, pulsa espacio. Las flechas arriba y abajo cambian su posición, y las flechas izquierda y derecha, su nivel. Vuelve a pulsar espacio para soltarlo. Escape cancela.",
  sortableTreeMoved: "{label} va {placement}.",
  sortableTreePickedUp: "{label} levantado, en el nivel {level}.",
  sortableTreeRejected: "{label} no se puede soltar ahí y vuelve a su sitio.",
  sortableTreeToggle: "Lo que hay dentro de {label}",
};

export type Label = keyof typeof es;
