// Casos de las reglas propias y de los contratos. `data-espera` nombra la regla que tiene que
// saltar en esa línea; una línea sin él no puede dar ningún hallazgo. Lo comprueba
// `scripts/check-linter.mjs`.
import {
  BlockStack,
  Box,
  InlineStack,
  Button,
  PopoverContent,
  Section,
  TabsContent,
  TabsList,
  Form as FormRaiz,
} from "@calumet/elise-ui";
import { Form } from "@calumet/elise-ui/form";

const LUPA = "size-5 text-primary";

export function Casos({
  enviar,
  abierto,
  destino,
  seleccionada,
}: {
  enviar: () => void;
  abierto: boolean;
  destino: string;
  seleccionada: boolean;
}) {
  const resto = { method: "post" };
  return (
    <>
      <form data-espera="elise(form-method)" onSubmit={enviar} />
      <form data-espera="elise(form-method)" action="/buscar" />
      <form method="post" onSubmit={enviar} />
      <form data-espera="elise(form-method)" action={`/buscar/${destino}`} />
      <form action={enviar} />
      <Form data-espera="elise(form-method)" onSubmit={enviar} />
      <FormRaiz data-espera="elise(form-method)" onSubmit={enviar} />
      <Form method="post" onSubmit={enviar} />
      <form data-espera="elise(form-method)" method="" />
      <form method="get" action={destino} />
      <form {...resto} />

      <div data-espera="elise(prefer-primitives)" className="flex flex-col gap-4" />
      <div data-espera="elise(prefer-primitives)" className="items-center md:flex" />
      <div
        data-espera="elise(prefer-primitives)"
        data-mensaje="Use `BlockStack` from @calumet/elise-ui instead of a `<div>` with layout or text classes, and keep `md:flex-row` on it as a class."
        className="flex flex-col gap-4 md:flex-row"
      />
      <div
        data-espera="elise(prefer-primitives)"
        data-mensaje="Use `InlineStack` from @calumet/elise-ui instead of a `<div>` with layout or text classes, and keep `max-md:flex-col` on it as a class."
        className="flex gap-2 max-md:flex-col"
      />
      <div
        data-espera="elise(prefer-primitives)"
        data-mensaje="Use `BlockStack` from @calumet/elise-ui instead of a `<div>` with layout or text classes, and keep `md:flex-col` on it as a class."
        className="gap-2 md:flex md:flex-col"
      />
      <div
        data-espera="elise(prefer-primitives)"
        data-mensaje="and keep `flex-col-reverse` `md:flex-row` on it as a class."
        className="flex flex-col-reverse md:flex-row"
      />
      <div
        data-espera="elise(prefer-primitives)"
        data-mensaje="Use `BlockStack` from @calumet/elise-ui instead of a `<div>` with layout or text classes, and keep `flex-col-reverse` on it as a class."
        className="flex flex-col-reverse gap-2"
      />
      <div
        data-espera="elise(prefer-primitives)"
        data-mensaje="Use `InlineStack` from @calumet/elise-ui instead of a `<div>` with layout or text classes."
        className="flex space-x-2 space-x-reverse"
      />
      <div
        data-espera="elise(prefer-primitives)"
        data-mensaje="Use `InlineStack` from @calumet/elise-ui instead of a `<div>` with layout or text classes."
        className="flex gap-2!"
      />
      <div
        data-espera="elise(prefer-primitives)"
        data-mensaje="rounding `md:gap-1.5` to the next step"
        className="flex gap-2 md:gap-1.5"
      />
      <ul
        data-espera="elise(prefer-primitives)"
        data-mensaje="Use `List` from @calumet/elise-ui instead of a `<ul>` with layout or text classes."
        className="list-disc space-y-0.5"
      />
      <div data-espera="elise(prefer-primitives)" className={abierto ? "grid grid-cols-2" : ""} />
      <span data-espera="elise(prefer-primitives)" className="text-sm font-medium" />
      <h2 data-espera="elise(prefer-primitives)" className="text-xl font-semibold">
        Título
      </h2>
      <ul data-espera="elise(prefer-primitives)" className="list-disc ps-5" />
      <ul data-espera="elise(prefer-primitives)" className="list-disc space-y-1 ps-5" />
      <div className="relative" />
      <div
        data-espera="elise(prefer-primitives)"
        data-mensaje="rounding `gap-0.5` to the next step of the scale"
        className="flex min-w-0 flex-col gap-0.5"
      />
      <div
        data-espera="elise(prefer-primitives)"
        data-mensaje="layout or text classes, rounding `gap-20` to the next step of the scale, or to 16 above it."
        className="flex gap-20"
      />
      <div
        data-espera="elise(prefer-primitives)"
        data-mensaje="Use `InlineStack` from @calumet/elise-ui instead of a `<div>` with layout or text classes."
        className="flex gap-2 *:gap-0.5"
      />
      <div
        data-espera="elise(prefer-primitives)"
        data-mensaje="Use `InlineStack` from @calumet/elise-ui instead of a `<div>` with layout or text classes."
        className="flex md:*:flex-col"
      />
      <span
        data-espera="elise(prefer-primitives)"
        data-mensaje="instead of a `<span>` with layout or text classes."
        className="text-sm md:flex-row"
      />
      <span className="inline-flex items-center gap-1" />
      <div className="contents" />
      <span className="sr-only" />

      <BlockStack
        data-espera="shadcn(no-restyle)"
        data-mensaje="BlockStack owns its spacing: the gap goes in `gap`, and in `smGap`"
        className="md:gap-6"
      />
      <BlockStack
        data-espera="shadcn(no-restyle)"
        data-mensaje="padding goes in a `Box` around it"
        className="p-4"
      />
      <InlineStack
        data-espera="shadcn(no-restyle)"
        data-mensaje="the gap goes in `gap`, `gapX` and `gapY`"
        className="gap-x-4"
      />
      <BlockStack className="md:flex-row" />
      <Button data-espera="shadcn(no-restyle)" className="flex-none" />
      <Button data-espera="shadcn(no-restyle)" className="whitespace-nowrap" />
      <Button className="mt-2" />
      <TabsList data-espera="shadcn(no-restyle)" className="grid-cols-7" />
      <TabsList data-espera="shadcn(no-restyle)" className="w-full" />
      <TabsList className="mb-4" />
      <TabsList data-espera="shadcn(no-restyle)" className="flex *:flex-1" />
      <TabsList className="hidden md:block" />
      <TabsContent data-espera="shadcn(no-restyle)" className="p-0" />
      <TabsContent className="mt-4" />
      <PopoverContent data-espera="shadcn(no-restyle)" className="px-2" />
      <Box data-espera="shadcn(no-restyle)" className="p-4" />
      <Section className="gap-2" />

      <span data-espera="elise(color-roles)" className="bg-background/85" />
      <span data-espera="elise(color-roles)" className="hover:bg-inverse-foreground/70" />
      <span data-espera="elise(color-roles)" className="border-border-strong/50" />
      <em className="bg-primary-subtle text-sm/6 text-foreground" />
      <span
        data-espera="elise(color-roles)"
        data-mensaje="go in `text-primary-subtle-foreground`"
        className="text-primary"
      />
      <span data-espera="elise(color-roles)" className="data-[state=active]:border-primary" />
      <span data-espera="elise(color-roles)" className={`rounded-md ${destino} ring-primary`} />
      <span data-espera="elise(color-roles)" className={LUPA} />
      <span className="border-primary bg-primary text-primary-foreground" />
      <span className="data-[state=on]:border-primary data-[state=on]:bg-primary" />
      <span className="bg-primary-foreground text-primary" />
      <span className="border-primary-subtle-foreground text-primary-subtle-foreground" />
      <span
        data-espera="elise(color-roles)"
        data-mensaje="Use `text-warning-subtle-foreground`"
        className="text-warning"
      />
      <span className="border-warning text-warning-subtle-foreground" />
      <span data-espera="elise(color-roles)" className="bg-accent" />
      <span data-espera="elise(color-roles)" className="hover:bg-accent" />
      <span data-espera="elise(color-roles)" className={abierto ? "bg-card" : "bg-accent"} />
      <span className="aria-selected:bg-accent data-[state=active]:bg-accent" />
      <span className={seleccionada ? "bg-accent" : "bg-card"} />
      <span className={cn("px-2", seleccionada && "bg-accent")} />
    </>
  );
}

const cn = (...clases: (string | false)[]) => clases.filter(Boolean).join(" ");
