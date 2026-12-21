/**
 * Si la ventana está por debajo del corte del teléfono, 768px, el mismo del
 * prefijo `md:`. Lo usan los componentes que en el teléfono se abren como hoja
 * desde abajo, y quien arme uno propio que deba hacer lo mismo.
 *
 * @module
 */

export { useIsMobile } from "@/lib/hooks/use-mobile";
