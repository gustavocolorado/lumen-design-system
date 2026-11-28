import { useState, type ReactNode } from "react";
import { ArrowRight, BarChart3, CreditCard, Home, Plus, Receipt, Settings, Users, Wallet } from "lucide-react";
import { Button, Card, ConfidenceMarker, Halo, Input, ProgressBar, Select, Skeleton, Spinner, Tag, ThemeScope, type HaloMode } from "../components/atoms";
import { AIField, Alert, CurrencyInput, Field, FileItem, RadioCardGroup, StatCard, useToast } from "../components/molecules";
import { Banner, IntelligenceCard, FileUpload, FileViewer, ReadingProgress, SideNav, Stepper, Table, TopBar, ValidationSummary } from "../components/organisms";
import { ApplySpecimen, BannerSpecimen, FieldSpecimen, ReadingSpecimen, type Tone } from "../demos/IntelligenceSpecimens";
import { formatMoney } from "../lib/format";
import "./Catalog.css";

/** The same demo on a light and a dark Intelligence surface, side by side (theme scopes). */
function Duo({ children }: { children: (tone: Tone) => ReactNode }) {
  return (
    <div className="duo">
      {(["light", "dark"] as const).map((tone) => (
        <figure key={tone} className="duo__figure">
          <ThemeScope theme={tone} className="duo__panel">
            {children(tone)}
          </ThemeScope>
          <figcaption className="duo__caption">{tone === "light" ? "Fondo claro" : "Fondo oscuro"}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function HaloModes() {
  const [cue, setCue] = useState(0);
  const modes: Array<[HaloMode, string]> = [
    ["rest", "Reposo"],
    ["sweep", "Barrido"],
    ["orbit", "Órbita"],
  ];
  return (
    <div className="duo__halos">
      {modes.map(([mode, label]) => (
        <Halo key={mode} mode={mode} cue={mode === "sweep" ? cue : undefined} glow={mode !== "rest"}>
          {mode === "sweep" ? (
            <button type="button" className="duo__halo-box duo__halo-box--action" onClick={() => setCue((c) => c + 1)}>
              {label}
              <span className="visually-hidden">, repetir</span>
            </button>
          ) : (
            <span className="duo__halo-box">{label}</span>
          )}
        </Halo>
      ))}
    </div>
  );
}

/** The Luz de IA standard on plain MD3 fields: a value Clara read (one beam) and one it suggests (lit ring). */
function IntelligenceFields() {
  const [run, setRun] = useState(0);
  return (
    <div className="stack">
      <div className="grid-3" key={run}>
        <Field label="Proveedor" intelligence="read" helper="intelligence=&quot;read&quot;: un haz al llegar.">
          {(p) => <Input {...p} status="intelligence" defaultValue="Papelería Lumbre, S.A. de C.V." />}
        </Field>
        <Field label="RFC del proveedor" intelligence="suggested" helper="intelligence=&quot;suggested&quot;: anillo hasta confirmar.">
          {(p) => <Input {...p} status="intelligence" defaultValue="TCA210407Q52" />}
        </Field>
      </div>
      <div className="row">
        <Button variant="ghost" size="sm" onClick={() => setRun((r) => r + 1)}>
          Repetir la luz
        </Button>
      </div>
    </div>
  );
}

function Specimen({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="specimen" aria-labelledby={`sp-${title}`}>
      <h3 id={`sp-${title}`} className="specimen__title">
        {title}
      </h3>
      {note && <p className="specimen__note">{note}</p>}
      <div className="specimen__stage">{children}</div>
    </section>
  );
}

function Level({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section id={id} className="level" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="level__title">
        {title}
      </h2>
      <p className="level__intro">{intro}</p>
      {children}
    </section>
  );
}

export function Catalog() {
  const toast = useToast();
  const [rfc, setRfc] = useState("TCA21040");
  const [rfcProvenance, setRfcProvenance] = useState<"review" | "suggested" | "edited">("review");
  const [total, setTotal] = useState<number | null>(2900);
  const [amount, setAmount] = useState<number | null>(18336.4);
  const [source, setSource] = useState("src_01");

  return (
    <div className="catalog">
      <header className="catalog__header">
        <h1 className="catalog__title">Prism components</h1>
        <p className="catalog__lede">
          Organized with atomic design: atoms combine into molecules, molecules into organisms. Every piece reads semantic tokens only.{" "}
          <strong>New</strong> marks components the invoice flow asked for.
        </p>
        <nav aria-label="Niveles" className="catalog__toc">
          <a href="#atoms">Atoms</a>
          <a href="#molecules">Molecules</a>
          <a href="#organisms">Organisms</a>
          <a href="#intelligence">Clara Intelligence</a>
        </nav>
      </header>

      <Level id="atoms" title="Atoms" intro="The smallest pieces that still do a job.">
        <Specimen title="Button" note="Emphasis pyramid: one high (primary) per view, a few medium (tonal, secondary), the rest low (ghost).">
          <div className="row">
            <Button>Pagar factura</Button>
            <Button variant="tonal">Ver sugerencias</Button>
            <Button variant="intelligenceSecondary">Usar este RFC</Button>
            <Button variant="secondary">Nueva tarjeta</Button>
            <Button variant="ghost">Ver detalle</Button>
            <Button variant="destructive">Bloquear tarjeta</Button>
            <Button disabled>Continuar</Button>
            <Button loading>Pagar factura</Button>
          </div>
          <div className="row">
            <Button size="sm">Pequeño</Button>
            <Button size="md" iconStart={Plus}>
              Nueva tarjeta
            </Button>
            <Button size="lg" iconEnd={ArrowRight}>
              Continuar
            </Button>
          </div>
          <ThemeScope theme="dark" className="row row--inverse">
            <Button variant="inversePrimary">Revisar</Button>
            <Button variant="inverseSecondary">Más tarde</Button>
            <Button variant="inverseGhost">Saber más</Button>
          </ThemeScope>
        </Specimen>
        <Specimen title="Tag" note="The label carries the status; color reinforces it.">
          <div className="row">
            <Tag>Programado</Tag>
            <Tag status="info">En proceso</Tag>
            <Tag status="success">Pagado</Tag>
            <Tag status="warning">Por aprobar</Tag>
            <Tag status="critical">Fallido</Tag>
            <Tag status="advice">Sugerencia</Tag>
            <Tag status="intelligence">Leída por Clara</Tag>
          </div>
        </Specimen>
        <Specimen title="ConfidenceMarker · New" note="Where a value came from, in words and an icon.">
          <div className="row">
            <ConfidenceMarker provenance="read" />
            <ConfidenceMarker provenance="suggested" />
            <ConfidenceMarker provenance="review" />
            <ConfidenceMarker provenance="mismatch" />
            <ConfidenceMarker provenance="edited" />
          </div>
        </Specimen>
        <Specimen title="Input and Select" note="No label of their own: they live inside a Field.">
          <div className="grid-3">
            <Input aria-label="Ejemplo vacío" placeholder="Ej. ABC123456XY1" />
            <Input aria-label="Ejemplo leído por Clara" status="intelligence" defaultValue="Papelería Lumbre" />
            <Input aria-label="Ejemplo con error" status="error" defaultValue="01218000123" />
            <Input aria-label="Ejemplo deshabilitado" disabled defaultValue="MXN" />
            <Input aria-label="Ejemplo de solo lectura" readOnly defaultValue="GAC180215KX3" />
            <Select aria-label="Cuenta de origen" defaultValue="a">
              <option value="a">Cuenta Clara •• 4417</option>
              <option value="b">Línea de crédito Clara</option>
            </Select>
          </div>
        </Specimen>
        <Specimen title="Spinner, Skeleton and Card">
          <div className="row">
            <Spinner size="sm" />
            <Spinner />
            <Spinner size="lg" />
          </div>
          <Card className="skeleton-demo">
            <Skeleton width="30%" />
            <Skeleton width="60%" />
            <Skeleton shape="control" />
          </Card>
        </Specimen>
      </Level>

      <Level id="molecules" title="Molecules" intro="Atoms working as a unit with one responsibility.">
        <Specimen title="Field" note="Outlined (MD3) with Prism tokens. Label, control, helper and message, wired with aria-describedby. The intelligence prop adds the Luz de IA standard to any field.">
          <div className="grid-3">
            <Field label="RFC del proveedor" helper="12 caracteres para empresas.">
              {(p) => <Input {...p} placeholder="Ej. ABC123456XY1" />}
            </Field>
            <Field label="CLABE" status="error" message="La CLABE debe tener 18 dígitos." required>
              {(p) => <Input {...p} status="error" defaultValue="01218000123" />}
            </Field>
            <Field label="Monto">
              {(p) => <CurrencyInput {...p} value={amount} onValueChange={setAmount} />}
            </Field>
          </div>
          <IntelligenceFields />
        </Specimen>
        <Specimen title="AIField · New" note="A Field Clara Intelligence filled. Try editing, or accept the suggestion.">
          <div className="grid-3">
            <AIField label="Proveedor" provenance="read" value="Papelería Lumbre, S.A. de C.V." onChange={() => {}} />
            <AIField
              label="RFC del proveedor"
              provenance={rfcProvenance}
              value={rfc}
              onChange={(v) => {
                setRfc(v);
                setRfcProvenance("edited");
              }}
              message={rfcProvenance === "review" ? "Leímos 8 de 12 caracteres." : undefined}
              suggestion={
                rfcProvenance === "review"
                  ? {
                      text: "Transportes Cerro Alto está en tus proveedores con el RFC TCA210407Q52.",
                      actionLabel: "Usar este RFC",
                      onAccept: () => {
                        setRfc("TCA210407Q52");
                        setRfcProvenance("suggested");
                      },
                    }
                  : undefined
              }
            />
            <AIField
              kind="money"
              label="Total"
              provenance={total === 29000 ? "edited" : "mismatch"}
              value={total}
              onChange={setTotal}
              message={total === 29000 ? undefined : "Subtotal más IVA da $29,000.00. Revisa el total en la factura."}
            />
          </div>
        </Specimen>
        <Specimen title="Alert">
          <div className="stack">
            <Alert status="warning" title="Tienes 1 pago por aprobar" action={<a href="#molecules">Revisar pago</a>}>
              El pago a Papelería Lumbre vence el 08 nov 2026.
            </Alert>
            <Alert status="critical" title="No pudimos leer la factura" onDismiss={() => {}}>
              Sube una foto más nítida o el XML.
            </Alert>
          </div>
        </Specimen>
        <Specimen title="Toast">
          <div className="row">
            <Button
              variant="secondary"
              onClick={() => toast({ message: "Pago programado.", status: "success", action: { label: "Deshacer", onClick: () => {} } })}
            >
              Mostrar toast
            </Button>
          </div>
        </Specimen>
        <Specimen title="RadioCardGroup">
          <RadioCardGroup
            legend="Paga desde"
            value={source}
            onChange={setSource}
            options={[
              { value: "src_01", title: "Cuenta Clara •• 4417", description: "Disponible hoy", aside: formatMoney(485320.18) },
              { value: "src_02", title: "Línea de crédito Clara", description: "Se suma a tu estado de cuenta", aside: formatMoney(120000) },
            ]}
          />
        </Specimen>
        <Specimen title="FileItem">
          <ul className="stack plain">
            <FileItem name="factura-octubre.pdf" status="uploading" />
            <FileItem name="factura-A4821.xml" size={24576} status="success" onRemove={() => {}} />
            <FileItem name="escaneo-flete.pdf" status="invalid" message="Este archivo pesa más de 10 MB." onRemove={() => {}} />
          </ul>
        </Specimen>
        <Specimen title="StatCard · New">
          <div className="grid-3">
            <StatCard label="Saldo disponible" value={formatMoney(485320.18)} meta="Cuenta Clara •• 4417" />
            <StatCard
              label="Gasto de noviembre"
              value={formatMoney(1284560.4)}
              meta={
                <>
                  vs. octubre <Tag status="critical">+12%</Tag>
                </>
              }
            />
            <StatCard label="Línea de crédito disponible" value={formatMoney(120000)} meta={`de ${formatMoney(500000)}`} />
          </div>
        </Specimen>
        <Specimen title="StatCard · insight, Tag · glass, ProgressBar · New" note="The insight look (grid, halo, sparkles) on a dark theme scope, as in Home. Decor is aria-hidden; the numbers are always text.">
          <ThemeScope theme="dark" className="grid-3 insight-demo">
            <StatCard
              label="Saldo disponible"
              value={formatMoney(485320.18)}
              meta="Cuenta Clara •• 4417"
              insight={{ focus: "top-right", sparkles: [{ x: 85, y: 20 }] }}
              actions={
                <Button variant="secondary" size="sm">
                  Agregar fondos
                </Button>
              }
            />
            <StatCard
              label="Gasto de noviembre"
              value={formatMoney(1284560.4)}
              meta="Comparado con octubre"
              aside={
                <Tag status="critical" variant="glass">
                  +12% vs. octubre
                </Tag>
              }
              insight={{ focus: "bottom-right" }}
            />
            <StatCard
              label="Línea de crédito utilizada"
              value={formatMoney(380000)}
              valueSuffix={`de ${formatMoney(500000)}`}
              footer={<ProgressBar label="Línea de crédito utilizada" value={380000} max={500000} valueText="$380,000.00 de $500,000.00" />}
              insight={{ focus: "bottom-left" }}
            />
          </ThemeScope>
        </Specimen>
      </Level>

      <Level id="organisms" title="Organisms" intro="Sections of a screen, shown in context.">
        <Specimen title="Banner" note="Info variant. The intelligence variant is under Clara Intelligence.">
          <div className="stack">
            <Banner title="Nuevo: tarjetas para viajes" description="Límites por viaje y reportes en un clic." actions={<Button variant="secondary">Conocer más</Button>} />
          </div>
        </Specimen>
        <Specimen title="Stepper">
          <Stepper
            onStepClick={() => {}}
            steps={[
              { id: "upload", label: "Subir factura", state: "completed" },
              { id: "review", label: "Revisar datos", state: "current" },
              { id: "confirm", label: "Confirmar", state: "upcoming" },
              { id: "done", label: "Listo", state: "upcoming" },
            ]}
          />
        </Specimen>
        <Specimen title="FileUpload">
          <FileUpload accept={["pdf", "xml", "jpg", "png"]} maxBytes={10 * 1024 * 1024} hint="PDF, XML, JPG o PNG. Máximo 10 MB." onSelect={() => {}} onReject={() => {}}>
            <FileItem name="factura-A4821.xml" size={24576} status="success" onRemove={() => {}} />
          </FileUpload>
        </Specimen>
        <Specimen title="ReadingProgress · New">
          <ReadingProgress
            title="Leyendo tu factura…"
            hint="Suele tardar menos de 10 segundos."
            percent={62}
            found="2 de 11 datos encontrados"
            steps={[
              { id: "uploading", label: "Subiendo archivo", state: "done" },
              { id: "reading_document", label: "Leyendo documento", state: "done" },
              { id: "extracting_fields", label: "Extrayendo datos", state: "active" },
              { id: "validating_with_sat", label: "Validando con el SAT", state: "pending" },
            ]}
          />
        </Specimen>
        <Specimen title="ValidationSummary · New">
          <ValidationSummary
            confidentCount={9}
            onSelect={() => {}}
            items={[
              { key: "supplier_rfc", label: "RFC del proveedor", detail: "Leímos 8 de 12 caracteres.", severity: "review" },
              { key: "total", label: "Total", detail: "Subtotal más IVA no da el total leído.", severity: "mismatch" },
            ]}
          />
        </Specimen>
        <Specimen title="FileViewer" note="With the reading scan on.">
          <FileViewer
            src="/invoices/invoice-c-agencia-brujula.pdf"
            kind="pdf"
            fileName="invoice-c-agencia-brujula.pdf"
            reading
            header={
              <>
                <span>
                  Proveedor: <strong>Agencia Brújula Creativa</strong>
                </span>
                <Tag status="intelligence">Leyendo</Tag>
              </>
            }
          />
        </Specimen>
        <Specimen title="Table">
          <Card padding="none">
            <Table
              caption="Últimas transacciones"
              columns={[
                { key: "c", header: "Comercio", render: (r: { c: string; s: string; m: number }) => r.c },
                { key: "s", header: "Estatus", render: (r) => <Tag status={r.s === "Conciliado" ? "success" : "warning"}>{r.s}</Tag> },
                { key: "m", header: "Monto", align: "end", render: (r) => formatMoney(r.m) },
              ]}
              rows={[
                { c: "Amazon Web Services", s: "Conciliado", m: 18420 },
                { c: "Aeroméxico", s: "Sin comprobante", m: 7836 },
              ]}
              rowKey={(r) => r.c}
            />
          </Card>
        </Specimen>
        <Specimen title="SideNav and TopBar · New">
          <div className="shell-demo">
            <SideNav
              company="Grupo Andino Comercial"
              companyMeta="México · MXN"
              items={[
                { label: "Inicio", icon: Home, href: "#organisms", active: true },
                { label: "Tarjetas", icon: CreditCard, href: "#organisms" },
                { label: "Gastos", icon: Receipt, href: "#organisms" },
                { label: "Pagos", icon: Wallet, href: "#organisms" },
                { label: "Proveedores", icon: Users, href: "#organisms" },
                { label: "Reportes", icon: BarChart3, href: "#organisms" },
              ]}
              footerItem={{ label: "Configuración", icon: Settings, href: "#organisms" }}
            />
            <div className="shell-demo__main">
              <TopBar userInitials="MO" userName="Mariana Ortega" hasNotifications />
            </div>
          </div>
        </Specimen>
      </Level>

      <Level
        id="intelligence"
        title="Clara Intelligence"
        intro="The sparkle says Clara did it; the light says what it's doing. The light is a gradient from amber.300 (a saturated yellow) through accent.highlight (spring green) and sky blue to accent.surface (Clara blue): sky blue bridges green and blue so they never turn muddy. Every piece works on light and dark surfaces: each is shown in both."
      >
        <Specimen title="gradient.intelligence" note="Full gradient for fills (progress, the story timeline); intelligenceMark is its light half, behind the navy sparkle.">
          <div className="accent-swatches">
            <div className="accent-swatch accent-swatch--fill" />
            <div className="accent-swatch accent-swatch--mark" />
          </div>
        </Specimen>
        <Specimen title="Halo · New" note="Rest: Clara touched this. Sweep: Clara just finished (replays on click). Orbit: a loop, wherever it's used.">
          <Duo>{() => <HaloModes />}</Duo>
        </Specimen>
        <Specimen title="Banner · intelligence" note="The light sweeps the edge once when it arrives.">
          <Duo>{(tone) => <BannerSpecimen tone={tone} />}</Duo>
        </Specimen>
        <Specimen title="IntelligenceCard · New" note="Clara's insight card: sparkle chip, one sentence per insight, dots to move between them (no autoplay) and a cut-out corner action.">
          <Duo>
            {() => (
              <IntelligenceCard
                insights={["Clara clasificó 128 gastos esta semana. 6 sugerencias esperan tu confirmación.", "El gasto de noviembre va 12% arriba de octubre."]}
                actionLabel="Revisar sugerencias de Clara"
              />
            )}
          </Duo>
        </Specimen>
        <Specimen title="ReadingRing · New" note="Compact reading progress. Its light orbits in a loop.">
          <Duo>{(tone) => <ReadingSpecimen tone={tone} />}</Duo>
        </Specimen>
        <Specimen title="Suggested value" note="A value Clara proposed keeps its ring until you confirm it.">
          <Duo>{(tone) => <FieldSpecimen tone={tone} />}</Duo>
        </Specimen>
        <Specimen title="Button · intelligence" note="Confirms the AI's work. Its light orbits in a loop.">
          <Duo>{() => <ApplySpecimen />}</Duo>
        </Specimen>
      </Level>
    </div>
  );
}
