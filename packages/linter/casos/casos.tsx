// Casos de las reglas propias y de los contratos. `data-espera` nombra la regla que tiene que
// saltar en esa línea; una línea sin él no puede dar ningún hallazgo. Lo comprueba
// `scripts/check-linter.mjs`.
import { Box, Button, PopoverContent, Section, TabsContent, TabsList } from "@calumet/elise-ui";

export function Casos({ enviar, abierto }: { enviar: () => void; abierto: boolean }) {
  const resto = { method: "post" };
  return (
    <>
      <form data-espera="elise(form-method)" onSubmit={enviar} />
      <form data-espera="elise(form-method)" action="/buscar" />
      <form method="post" onSubmit={enviar} />
      <form action={enviar} />
      <form {...resto} />

      <div data-espera="elise(prefer-primitives)" className="flex flex-col gap-4" />
      <div data-espera="elise(prefer-primitives)" className="items-center md:flex" />
      <div data-espera="elise(prefer-primitives)" className={abierto ? "grid grid-cols-2" : ""} />
      <span data-espera="elise(prefer-primitives)" className="text-sm font-medium" />
      <h2 data-espera="elise(prefer-primitives)" className="text-xl font-semibold">
        Título
      </h2>
      <ul data-espera="elise(prefer-primitives)" className="list-disc ps-5" />
      <div className="relative" />
      <div className="contents" />
      <span className="sr-only" />

      <Button data-espera="shadcn(no-restyle)" className="flex-none" />
      <Button data-espera="shadcn(no-restyle)" className="whitespace-nowrap" />
      <Button className="mt-2" />
      <TabsList data-espera="shadcn(no-restyle)" className="grid-cols-7" />
      <TabsList data-espera="shadcn(no-restyle)" className="w-full" />
      <TabsList className="mb-4" />
      <TabsContent data-espera="shadcn(no-restyle)" className="p-0" />
      <TabsContent className="mt-4" />
      <PopoverContent data-espera="shadcn(no-restyle)" className="px-2" />
      <Box data-espera="shadcn(no-restyle)" className="p-4" />
      <Section className="gap-2" />
    </>
  );
}
