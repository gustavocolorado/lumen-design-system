import { Plus, Wallet } from "lucide-react";
import account from "../../data/account.json";
import { Button, Highlight, ProgressBar, Select, Sequence, Tag, ThemeScope, type TagStatus } from "../components/atoms";
import { BarChart, IntelligenceCard, Table, TaskList, type BarDatum, type Task } from "../components/organisms";
import { PageHeader, SectionCard, StatCard } from "../components/molecules";
import { formatMoney } from "../lib/format";
import { AppShell } from "../templates/AppShell";
import "./Home.css";

// Content mirrors screens/home.png so the before/after compares the system, not the copy.
const clara = account.funding_sources.find((s) => s.type === "clara_account")!;
const credit = account.funding_sources.find((s) => s.type === "credit_line")!;
const creditLimit = 500000;
const creditUsed = creditLimit - credit.available_balance;

// What Clara noticed this week, from the same data the rest of Home shows.
const insights = [
  "Clara clasificó 128 gastos esta semana. 6 sugerencias esperan tu confirmación.",
  "El gasto de noviembre va 12% arriba de octubre.",
  "El pago a Papelería Lumbre vence el 08 nov 2026 y está por aprobar.",
  "3 gastos del equipo de Ventas siguen sin comprobante.",
];

const months: BarDatum[] = [
  ["dic", "diciembre 2025", 1243000],
  ["ene", "enero 2026", 970000],
  ["feb", "febrero 2026", 1434000],
  ["mar", "marzo 2026", 1102000],
  ["abr", "abril 2026", 1674000],
  ["may", "mayo 2026", 1334000],
  ["jun", "junio 2026", 1856000],
  ["jul", "julio 2026", 1483000],
  ["ago", "agosto 2026", 1168000],
  ["sep", "septiembre 2026", 1773000],
  ["oct", "octubre 2026", 1583000],
  ["nov", "noviembre 2026", 1284560.4],
].map(([label, fullLabel, value]) => ({ label: label as string, fullLabel: fullLabel as string, value: value as number }));

const tasks: Task[] = [
  { id: "t1", title: "Aprobar pago a Papelería Lumbre", detail: `${formatMoney(6214.5)} · vence 08 nov`, status: "Por aprobar", tone: "warning", href: "#/home" },
  { id: "t2", title: "3 gastos sin comprobante", detail: "Equipo de Ventas", status: "Vencido", tone: "critical", href: "#/home" },
  { id: "t3", title: "Cierre de octubre", detail: "12 de 14 tareas listas", status: "En curso", tone: "info", href: "#/home" },
];

type Txn = { merchant: string; category: string; person: string; date: string; status: string; tone: TagStatus; amount: number };
const transactions: Txn[] = [
  { merchant: "Amazon Web Services", category: "Tecnología", person: "Daniel Ruiz", date: "04 nov 2026", status: "Conciliado", tone: "success", amount: 18420 },
  { merchant: "Aeroméxico", category: "Viajes", person: "Sofía Márquez", date: "04 nov 2026", status: "Sin comprobante", tone: "warning", amount: 7836 },
  { merchant: "Uber", category: "Transporte", person: "Luis Herrera", date: "03 nov 2026", status: "Conciliado", tone: "success", amount: 312.5 },
  { merchant: "Office Depot", category: "Papelería", person: "Ana Torres", date: "03 nov 2026", status: "Pendiente", tone: "neutral", amount: 2145.9 },
];

/** Page. Home with real content, assembled only from Prism components on the AppShell template. */
export function Home() {
  const first = account.user.name.split(" ")[0];
  return (
    <AppShell active="inicio">
      <Sequence className="home">
        <PageHeader
          title={
            <>
              Hola, <Highlight>{first}</Highlight>
            </>
          }
          description="Esto es lo que pasa hoy en Grupo Andino Comercial."
          actions={
            <>
              <Button variant="secondary" iconStart={Plus}>
                Nueva tarjeta
              </Button>
              <Button>Pagar a proveedor</Button>
            </>
          }
        />

        {/* Insight cards (design/handoff/cards-sparkle, option A): same layout as home.png, the AI banner row
            becomes Clara's insight card and the three numbers take the insight look. They sit on a dark theme
            scope in both modes: the 30% navy of the page. */}
        <ThemeScope theme="dark">
          <IntelligenceCard insights={insights} actionLabel="Revisar sugerencias de Clara" />
        </ThemeScope>

        <ThemeScope theme="dark" className="home__stats">
          <StatCard
            label="Saldo disponible"
            value={formatMoney(clara.available_balance)}
            meta={`${clara.label} •• ${clara.last4}`}
            insight={{ focus: "top-right", sparkles: [{ x: 85, y: 20, size: "md", delay: 800 }, { x: 66, y: 10, size: "sm", delay: 2600 }] }}
            actions={
              <>
                {/* "Pagar a proveedor" is this view's one high-emphasis action, so these stay medium and low. */}
                <Button variant="secondary" size="sm" iconStart={Wallet}>
                  Agregar fondos
                </Button>
                <Button variant="ghost" size="sm">
                  Ver movimientos
                </Button>
              </>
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
            insight={{ focus: "bottom-right", sparkles: [{ x: 80, y: 85, size: "sm", delay: 1900 }] }}
          />
          <StatCard
            label="Línea de crédito utilizada"
            value={formatMoney(creditUsed)}
            valueSuffix={`de ${formatMoney(creditLimit)}`}
            meta={`Disponible ${formatMoney(credit.available_balance)}`}
            footer={
              <ProgressBar
                label="Línea de crédito utilizada"
                value={creditUsed}
                max={creditLimit}
                valueText={`${formatMoney(creditUsed)} de ${formatMoney(creditLimit)}`}
              />
            }
            insight={{ focus: "bottom-left", sparkles: [{ x: 19, y: 90, size: "sm", delay: 1200 }] }}
          />
        </ThemeScope>

        <div className="home__middle">
          <SectionCard
            title="Gasto por mes"
            action={
              <Select aria-label="Periodo de la gráfica" controlSize="sm" defaultValue="12">
                <option value="12">Últimos 12 meses</option>
                <option value="6">Últimos 6 meses</option>
              </Select>
            }
          >
            <BarChart title="Gasto por mes, últimos 12 meses" data={months} activeIndex={months.length - 1} format={formatMoney} />
          </SectionCard>
          <SectionCard title="Pendientes" action={<a href="#/home">Ver todos</a>}>
            <TaskList tasks={tasks} />
          </SectionCard>
        </div>

        <SectionCard title="Últimas transacciones" action={<a href="#/home">Ver todas</a>} body="flush">
          <Table
            caption="Últimas transacciones"
            captionHidden
            rowKey={(r) => r.merchant}
            rows={transactions}
            columns={[
              {
                key: "merchant",
                header: "Comercio",
                render: (r) => (
                  <span className="home__merchant">
                    <span>{r.merchant}</span>
                    <span className="home__category">{r.category}</span>
                  </span>
                ),
              },
              { key: "person", header: "Persona", render: (r) => r.person },
              { key: "date", header: "Fecha", render: (r) => r.date },
              { key: "status", header: "Estatus", render: (r) => <Tag status={r.tone}>{r.status}</Tag> },
              { key: "amount", header: "Monto", align: "end", render: (r) => <span className="home__amount">{formatMoney(r.amount)}</span> },
            ]}
          />
        </SectionCard>
      </Sequence>
    </AppShell>
  );
}
