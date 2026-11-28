import { Plus } from "lucide-react";
import account from "../../data/account.json";
import { Button, Highlight, Select, Sequence, Tag, ThemeScope, type TagStatus } from "../components/atoms";
import { Banner, BarChart, Table, TaskList, type BarDatum, type Task } from "../components/organisms";
import { PageHeader, SectionCard, StatCard } from "../components/molecules";
import { formatMoney } from "../lib/format";
import { AppShell } from "../templates/AppShell";
import "./Home.css";

// Content mirrors screens/home.png so the before/after compares the system, not the copy.
const clara = account.funding_sources.find((s) => s.type === "clara_account")!;
const credit = account.funding_sources.find((s) => s.type === "credit_line")!;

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

        {/* The AI banner stays on the dark Intelligence surface in both modes: it's the one place Home talks about the AI. */}
        <ThemeScope theme="dark">
          <Banner
            variant="intelligence"
            title="Clara Intelligence clasificó 128 gastos esta semana"
            description="Revisa las 6 sugerencias que necesitan tu confirmación."
            actions={
              <>
                {/* "Pagar a proveedor" is this view's one high-emphasis action; the banner's is medium. */}
                <Button variant="inverseSecondary">Revisar</Button>
                <Button variant="inverseGhost">Más tarde</Button>
              </>
            }
          />
        </ThemeScope>

        <div className="home__stats">
          <StatCard tone="accent" label="Saldo disponible" value={formatMoney(clara.available_balance)} meta={`${clara.label} •• ${clara.last4}`} />
          <StatCard
            label="Gasto de noviembre"
            value={formatMoney(1284560.4)}
            meta={
              <>
                vs. octubre <Tag status="critical">+12%</Tag>
              </>
            }
          />
          <StatCard label="Línea de crédito disponible" value={formatMoney(credit.available_balance)} meta={`de ${formatMoney(500000)}`} />
        </div>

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
