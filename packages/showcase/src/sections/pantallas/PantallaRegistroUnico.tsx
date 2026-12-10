import {
  Bell,
  CircleHelp,
  GraduationCap,
  Inbox,
  ListChecks,
  ScrollText,
  Upload,
} from "@calumet/elise-icons";
import {
  AppShell,
  AppShellHeader,
  AppShellHeaderAction,
  AppShellHeaderActions,
  AppShellHeaderBrand,
  AppShellHeaderNav,
  AppShellHeaderNavItem,
  AppShellHeaderSearch,
  AppShellMain,
  AppShellUserMenu,
} from "@calumet/elise-ui/app-shell";
import { Badge } from "@calumet/elise-ui/badge";
import { Button } from "@calumet/elise-ui/button";
import { Code } from "@calumet/elise-ui/code";
import { Container } from "@calumet/elise-ui/container";
import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListTerm,
} from "@calumet/elise-ui/description-list";
import { DropdownMenuItem } from "@calumet/elise-ui/dropdown-menu";
import { Grid } from "@calumet/elise-ui/grid";
import { Link } from "@calumet/elise-ui/link";
import { Section } from "@calumet/elise-ui/section";
import { InlineStack, BlockStack } from "@calumet/elise-ui/stack";
import { Stepper, StepperItem, StepperTitle } from "@calumet/elise-ui/stepper";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@calumet/elise-ui/table";
import { Text } from "@calumet/elise-ui/text";

const PENDIENTES = [
  { nombre: "Informe final", estado: "ENTREGA_FINAL_SUBIDA" },
  { nombre: "Formato de propiedad intelectual", estado: "ENTREGA_FINAL_SUBIDA" },
];

/**
 * Pantalla de registro único: la aplicación entera es un solo registro y no hay
 * listado al que volver.
 *
 * Son cuatro destinos, y una barra lateral con cuatro entradas queda casi vacía:
 * van en `AppShellHeaderNav`, la segunda fila de la cabecera. Sin `AppShellNav`
 * la pista del marco colapsa a cero y el contenido toma el ancho completo.
 */
const PantallaRegistroUnico = (): React.JSX.Element => (
  <div className="h-[820px] w-full overflow-hidden rounded-xl border border-border">
    <AppShell className="h-full">
      <AppShellHeader>
        <AppShellHeaderBrand>
          <Text size="lg" weight="bold">
            Calumet
          </Text>
        </AppShellHeaderBrand>
        <AppShellHeaderSearch shortcut={["Ctrl", "K"]} onClick={() => {}}>
          Buscar
        </AppShellHeaderSearch>
        <AppShellHeaderActions>
          <AppShellHeaderAction label="Notificaciones" icon={<Bell />} />
          <AppShellHeaderAction label="Ayuda" icon={<CircleHelp />} />
          <AppShellUserMenu name="Laura Restrepo" detail="Ingeniería de Sistemas">
            <DropdownMenuItem>Mi perfil</DropdownMenuItem>
            <DropdownMenuItem>Cerrar sesión</DropdownMenuItem>
          </AppShellUserMenu>
        </AppShellHeaderActions>
        <AppShellHeaderNav>
          <AppShellHeaderNavItem href="#pantallas" icon={<GraduationCap />} active>
            Resumen
          </AppShellHeaderNavItem>
          <AppShellHeaderNavItem href="#pantallas" icon={<ListChecks />} count={2}>
            Requisitos
          </AppShellHeaderNavItem>
          <AppShellHeaderNavItem href="#pantallas" icon={<Inbox />}>
            Solicitudes
          </AppShellHeaderNavItem>
          <AppShellHeaderNavItem href="#pantallas" icon={<ScrollText />}>
            Actas y decisiones
          </AppShellHeaderNavItem>
        </AppShellHeaderNav>
      </AppShellHeader>

      <AppShellMain>
        <Container size="lg" className="flex flex-col gap-5">
          <InlineStack as="header" align="start" justify="between" gapX={4} gapY={2}>
            <BlockStack gap={1} className="min-w-0">
              <Text as="h2" size="xl" weight="semibold">
                Aprendizaje federado para detectar anomalías en la red de sensores del campus
              </Text>
              <div className="flex flex-wrap items-center gap-2">
                <Code>TG-01K2QY7M3ZB4</Code>
                <Text size="sm" tone="muted">
                  Ingeniería de Sistemas · 2026-II
                </Text>
              </div>
            </BlockStack>
            <Badge>En desarrollo</Badge>
          </InlineStack>

          <Grid gap={5} align="start" className="ficha-con-apoyo">
            <div className="flex min-w-0 flex-col gap-5">
              <Section heading="Dónde va el proceso">
                <div className="flex flex-col gap-3">
                  <Stepper className="max-w-xl">
                    <StepperItem status="complete">
                      <StepperTitle>Propuesta</StepperTitle>
                    </StepperItem>
                    <StepperItem status="current">
                      <StepperTitle>Desarrollo</StepperTitle>
                    </StepperItem>
                    <StepperItem status="upcoming" last>
                      <StepperTitle>Sustentación</StepperTitle>
                    </StepperItem>
                  </Stepper>
                  <Text size="sm" tone="muted">
                    La propuesta se aprobó en el acta 07 del Comité Metodológico. El siguiente acto
                    formal es la entrega final.
                  </Text>
                </div>
              </Section>

              <Section heading="Lo que sigue">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <BlockStack gap={1} className="min-w-0">
                    <Text weight="semibold">Subir la entrega final</Text>
                    <Text size="sm" tone="muted">
                      Le faltan dos requisitos. El plazo del calendario de la escuela vence el 18 de
                      septiembre de 2026.
                    </Text>
                  </BlockStack>
                  {/* Apagado con el motivo al lado, y no un enlace a la lista completa:
                      la tarjeta de acción tiene que llevar la acción. */}
                  <Button disabled>
                    <Upload aria-hidden />
                    Subir entrega
                  </Button>
                </div>
              </Section>

              {/* Solo los pendientes. Los satisfechos ya no van a cambiar y viven en
                  su pestaña, así que en el resumen ocupan sitio sin decir nada. */}
              <Section heading="Lo que falta para la entrega final">
                <Table bare frameClassName="overflow-hidden rounded-lg border border-border">
                  <TableHeader>
                    <TableRow>
                      <TableHead listSlot="primary">Requisito</TableHead>
                      <TableHead>Se exige para</TableHead>
                      <TableHead listSlot="secondary">Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {PENDIENTES.map((f) => (
                      <TableRow key={f.nombre}>
                        <TableCell>{f.nombre}</TableCell>
                        <TableCell>
                          <Code>{f.estado}</Code>
                        </TableCell>
                        <TableCell>
                          <Badge tone="warning">Pendiente</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Section>
            </div>

            <aside aria-label="Datos del trabajo de grado" className="flex min-w-0 flex-col gap-5">
              <Section heading="Quiénes participan">
                <DescriptionList>
                  <DescriptionListTerm>Autores</DescriptionListTerm>
                  <DescriptionListDescription>
                    Laura Melisa Rangel Ortiz · Andrés Felipe Cárdenas Peña
                  </DescriptionListDescription>
                  <DescriptionListTerm>Director</DescriptionListTerm>
                  <DescriptionListDescription>Marta Lucía Vergara Sáenz</DescriptionListDescription>
                  <DescriptionListTerm>Codirector</DescriptionListTerm>
                  <DescriptionListDescription>
                    Julián Andrés Bohórquez (Ingeniería Eléctrica, UIS)
                  </DescriptionListDescription>
                  <DescriptionListTerm>Jurados</DescriptionListTerm>
                  <DescriptionListDescription>
                    Se designan al aprobar la entrega final
                  </DescriptionListDescription>
                </DescriptionList>
              </Section>

              <Section heading="Última decisión">
                <div className="flex flex-col gap-2">
                  <Text size="sm" weight="semibold">
                    Acta 07 de 2026-I — Comité Metodológico
                  </Text>
                  <Text size="sm" tone="muted">
                    21 de mayo de 2026. La propuesta quedó aprobada y el proyecto pasó a desarrollo.
                  </Text>
                  <div>
                    <Link href="#pantallas">Ver el acta</Link>
                  </div>
                </div>
              </Section>
            </aside>
          </Grid>
        </Container>
      </AppShellMain>
    </AppShell>
  </div>
);

export default PantallaRegistroUnico;
