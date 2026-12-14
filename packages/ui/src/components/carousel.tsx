/**
 * Carrusel con arrastre y recorrido por teclado, sobre Embla.
 *
 * @module
 */

import { ChevronLeft, ChevronRight } from "@calumet/elise-icons";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import * as React from "react";

import { cn } from "@/lib/cn";
import { useElLabel } from "@/lib/i18n";

import { Button } from "./button";

/** La API de Embla que expone el carrusel por `setApi`, para controlarlo desde afuera. */
type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];

type CarouselProps = {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  orientation?: "horizontal" | "vertical";
  setApi?: (api: CarouselApi) => void;
};

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: ReturnType<typeof useEmblaCarousel>[1];
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }

  return context;
}

/** Carrusel con arrastre y recorrido por teclado, sobre Embla. */
function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps): React.JSX.Element {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
    },
    plugins,
  );
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return;
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext],
  );

  React.useEffect(() => {
    if (!api || !setApi) return;
    // Embla es el sistema externo: su instancia no existe hasta después del montaje.
    // react-doctor-disable-next-line no-pass-data-to-parent
    // react-doctor-disable-next-line no-pass-live-state-to-parent
    // react-doctor-disable-next-line no-prop-callback-in-effect
    setApi(api);
  }, [api, setApi]);

  React.useEffect(() => {
    if (!api) return;
    // oxlint-disable-next-line react/set-state-in-effect -- Embla es el sistema externo: su `api` no existe hasta después del montaje.
    onSelect(api);
    api.on("reInit", onSelect);
    api.on("select", onSelect);

    return () => {
      api.off("reInit", onSelect);
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  const context = React.useMemo(
    () => ({
      carouselRef,
      api,
      opts,
      orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
      scrollPrev,
      scrollNext,
      canScrollPrev,
      canScrollNext,
    }),
    [carouselRef, api, opts, orientation, scrollPrev, scrollNext, canScrollPrev, canScrollNext],
  );

  return (
    <CarouselContext.Provider value={context}>
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn("relative has-[[data-placement=below]]:pb-11", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

/** La pista que se desplaza. */
function CarouselContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element {
  const { carouselRef, orientation } = useCarousel();

  return (
    <div ref={carouselRef} className="overflow-hidden" data-slot="carousel-content">
      <div
        className={cn("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className)}
        {...props}
      />
    </div>
  );
}

/** Una diapositiva. */
function CarouselItem({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element {
  const { orientation } = useCarousel();

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className,
      )}
      {...props}
    />
  );
}

/* Las dos flechas van juntas abajo a la derecha, nunca por fuera de la caja, que
   desbordaría el carrusel a todo el ancho. Sobre una foto (`overlay`) van encima;
   si no, en una fila propia debajo de la pista, que el carrusel reserva, para no
   tapar la última tarjeta. */
const placement = (variant: React.ComponentProps<typeof Button>["variant"]) =>
  variant === "overlay" ? "over" : "below";
/* Clases sueltas y no variantes `data-[…]`: así el `className` de quien las
   coloca a mano sigue pisándolas. */
const CONTROL = {
  over: {
    previous: "absolute touch-manipulation bottom-6 right-18",
    next: "absolute touch-manipulation bottom-6 right-8",
  },
  below: {
    previous: "absolute touch-manipulation bottom-0 right-10",
    next: "absolute touch-manipulation bottom-0 right-0",
  },
};

/** El control que retrocede una diapositiva. */
function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof Button>): React.JSX.Element {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();
  const label = useElLabel("previousSlide");

  return (
    <Button
      data-slot="carousel-previous"
      data-placement={placement(variant)}
      variant={variant}
      size={size}
      className={cn(
        CONTROL[placement(variant)].previous,
        orientation === "vertical" && "rotate-90",
        className,
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ChevronLeft className="size-icon-md" />
      <span className="sr-only">{label}</span>
    </Button>
  );
}

/** El control que avanza una diapositiva. */
function CarouselNext({
  className,
  variant = "outline",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof Button>): React.JSX.Element {
  const { orientation, scrollNext, canScrollNext } = useCarousel();
  const label = useElLabel("nextSlide");

  return (
    <Button
      data-slot="carousel-next"
      data-placement={placement(variant)}
      variant={variant}
      size={size}
      className={cn(
        CONTROL[placement(variant)].next,
        orientation === "vertical" && "rotate-90",
        className,
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ChevronRight className="size-icon-md" />
      <span className="sr-only">{label}</span>
    </Button>
  );
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
};
