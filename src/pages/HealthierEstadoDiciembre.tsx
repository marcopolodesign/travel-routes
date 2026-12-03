import TwoColumnSection from '../components/TwoColumnSection'
import ScrollNav from '../components/ScrollNav'
import type { NavItem } from '../components/ScrollNav'

const NAV: NavItem[] = [
  { id: 'hitos', label: 'Hitos' },
  { id: 'horas-mes', label: 'Horas por mes' },
  { id: 'horas-area', label: 'Horas por área' },
  { id: 'saldo', label: 'Saldo' },
  { id: 'continuidad', label: 'Continuidad' },
  { id: 'sigue', label: 'Qué sigue' },
]

const TARIFA = 65
const RETAINER = 3500

const usd = (n: number) => `USD ${n.toLocaleString('es-AR')}`

type Mes = { mes: string; horas: number; estimado?: boolean }

const MESES: Mes[] = [
  { mes: 'Marzo a mayo', horas: 60, estimado: true },
  { mes: 'Junio', horas: 70, estimado: true },
  { mes: 'Julio', horas: 115, estimado: true },
  { mes: 'Agosto', horas: 115, estimado: true },
  { mes: 'Septiembre', horas: 198 },
  { mes: 'Octubre', horas: 128 },
  { mes: 'Noviembre', horas: 104 },
]

const AREAS: { area: string; horas: number }[] = [
  { area: 'Apps en App Store y Google Play', horas: 77 },
  { area: 'Emergencias', horas: 52 },
  { area: 'Farmacia', horas: 45 },
  { area: 'Videollamada, turnos y agenda', horas: 43 },
  { area: 'Registro y verificación de profesionales', horas: 30 },
  { area: 'Historia clínica, NutriPlan y BioVisor', horas: 30 },
  { area: 'Ajustes pedidos por United Health', horas: 26 },
  { area: 'Cobros con Mercado Pago', horas: 26 },
  { area: 'Seguridad y normativa del Ministerio', horas: 15 },
  { area: 'Receta electrónica', horas: 13 },
  { area: 'Datos y herramientas para marketing', horas: 12 },
  { area: 'Consulta inmediata', horas: 12 },
  { area: 'Mails y avisos', horas: 10 },
  { area: 'Diseño y presentaciones', horas: 10 },
  { area: 'Super admin y embudo', horas: 4 },
]

const HITOS: { cuando: string; titulo: string; texto: string }[] = [
  { cuando: 'Marzo · abril', titulo: 'MVP con cuatro roles', texto: 'Paciente, profesional, administrador y super admin, sobre el diseño de Healthier.' },
  { cuando: 'Junio · agosto', titulo: 'Cobros con Mercado Pago', texto: 'Cada profesional cobra en su propia cuenta y Healthier retiene su comisión.' },
  { cuando: 'Agosto', titulo: 'Receta electrónica', texto: 'Emitida en producción, con validez legal, la firma del profesional y la marca de Healthier.' },
  { cuando: 'Septiembre · octubre', titulo: 'Apps publicadas', texto: 'Healthier está en la App Store y en Google Play, con una sola app para pacientes y profesionales.' },
  { cuando: 'Septiembre · noviembre', titulo: 'Emergencias', texto: 'Pedido, triage, coordinador, móvil con tripulación, seguimiento en el mapa y cobro.' },
  { cuando: 'Septiembre · noviembre', titulo: 'Farmacia', texto: 'De la receta al pedido y la entrega, con panel propio y el catálogo completo de la farmacia.' },
  { cuando: 'Octubre', titulo: 'Normativa', texto: 'RENAPER, matrícula contra el padrón nacional, alta en la Plataforma de Interoperabilidad del Ministerio y obra social por DNI.' },
  { cuando: 'Octubre · noviembre', titulo: 'Crecimiento', texto: 'Derivaciones, triage por especialidad, verticales configurables, referidos y el embudo de pacientes para marketing.' },
]

const FUERA_DEL_MVP = [
  'Apps nativas de iPhone y Android, publicadas en las dos tiendas.',
  'Videollamada propia dentro de la plataforma, con el panel clínico adentro.',
  'Receta electrónica oficial, emitiendo en producción.',
  'Agenda propia en lugar de una herramienta externa.',
  'Emergencias completas y farmacia de punta a punta.',
  'Validaciones del Ministerio de Salud y del RENAPER.',
]

function Barra({ valor, max, acento }: { valor: number; max: number; acento?: boolean }) {
  return (
    <div className="h-2 rounded-full bg-[var(--marco-bg)] overflow-hidden">
      <div
        className={`h-full rounded-full ${acento ? 'bg-[var(--marco-accent)]' : 'bg-[var(--marco-accent-light)]'}`}
        style={{ width: `${Math.round((valor / max) * 100)}%` }}
      />
    </div>
  )
}

export default function HealthierEstadoDiciembre() {
  const totalHoras = MESES.reduce((s, m) => s + m.horas, 0)
  const horasMedidas = MESES.filter((m) => !m.estimado).reduce((s, m) => s + m.horas, 0)
  const maxMes = Math.max(...MESES.map((m) => m.horas))
  const maxArea = Math.max(...AREAS.map((a) => a.horas))
  const pagado = 12500 + 12500 + 10000
  const total = 50000 + 4000
  const saldo = total - pagado
  const horasRetainer = Math.floor(RETAINER / TARIFA)

  return (
    <>
      <ScrollNav items={NAV} />

      {/* ── Portada ───────────────────────────────────────────── */}
      <div className="mb-16 md:mb-24">
        <span className="font-thunder text-lg md:text-2xl uppercase tracking-[0.08em] text-black">
          Healthier · Estado a diciembre 2026
        </span>
        <h1 className="font-thunder text-[15vw] md:text-[8.5vw] leading-[0.88] uppercase text-[var(--marco-accent)] text-balance mt-3">
          Healthier,<br />en las dos tiendas<br />y en producción
        </h1>
        <p className="mt-8 md:mt-10 text-black/80 text-lg md:text-xl max-w-2xl">
          Resumen de lo construido desde marzo, las horas de trabajo por mes y por área, el saldo
          del proyecto y la propuesta para darle continuidad a la plataforma.
        </p>

        <div className="mt-10 md:mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-[var(--marco-border)] pt-8">
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Horas de trabajo</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">~{totalHoras} h</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Apps</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">iPhone y Android</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Saldo</span>
            <p className="font-thunder text-2xl md:text-3xl text-[var(--marco-accent)] mt-1">{usd(saldo)}</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Continuidad</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">{usd(RETAINER)} / mes</p>
          </div>
        </div>
      </div>

      {/* ── Hitos ─────────────────────────────────────────────── */}
      <TwoColumnSection title="Hitos" id="hitos" withBar={false}>
        <p className="text-black/80 max-w-2xl">
          El MVP se pensó como una web para conectar pacientes con profesionales. Hoy Healthier es
          una plataforma de salud completa, con apps publicadas y servicios propios.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          {HITOS.map((h) => (
            <div key={h.titulo} className="border border-[var(--marco-border)] rounded-lg p-6">
              <span className="text-xs uppercase tracking-wide text-black/50">{h.cuando}</span>
              <p className="font-thunder uppercase text-[var(--marco-accent)] text-2xl mt-1">{h.titulo}</p>
              <p className="text-black/80 text-[15px] mt-2">{h.texto}</p>
            </div>
          ))}
        </div>
        <div className="border border-[var(--marco-border)] rounded-lg p-6 bg-[var(--marco-accent-light)]/20 mt-2">
          <p className="font-thunder uppercase text-black text-lg mb-3">Entregado por encima del MVP</p>
          <ul className="space-y-2 text-black/80 text-[15px]">
            {FUERA_DEL_MVP.map((it) => (
              <li key={it}>— {it}</li>
            ))}
          </ul>
        </div>
      </TwoColumnSection>

      {/* ── Horas por mes ─────────────────────────────────────── */}
      <TwoColumnSection title="Horas por mes" id="horas-mes" withBar={false}>
        <p className="text-black/80 max-w-2xl">
          Desde septiembre cada tarea lleva registro de hora de inicio y de fin. Los meses anteriores
          están calculados por los días trabajados en cada mes.
        </p>
        <div className="border border-[var(--marco-border)] rounded-lg p-6 space-y-4">
          {MESES.map((m) => (
            <div key={m.mes} className="grid grid-cols-[110px_1fr_70px] sm:grid-cols-[150px_1fr_80px] items-center gap-4">
              <span className="text-[15px] text-black/80">{m.mes}</span>
              <Barra valor={m.horas} max={maxMes} acento={!m.estimado} />
              <span className="font-thunder text-xl text-black text-right">
                {m.estimado ? '~' : ''}{m.horas} h
              </span>
            </div>
          ))}
          <div className="flex flex-wrap justify-between gap-4 pt-4 border-t border-[var(--marco-border)]">
            <span className="text-[13px] text-black/60">
              Registradas: {horasMedidas} h · Calculadas: {totalHoras - horasMedidas} h
            </span>
            <span className="font-thunder text-xl text-[var(--marco-accent)]">Total ~{totalHoras} h</span>
          </div>
        </div>
      </TwoColumnSection>

      {/* ── Horas por área ────────────────────────────────────── */}
      <TwoColumnSection title="Horas por área" id="horas-area" withBar={false}>
        <p className="text-black/80 max-w-2xl">
          Septiembre a noviembre, los meses con registro por tarea. Las apps y los servicios nuevos
          (emergencias y farmacia) se llevaron la mayor parte.
        </p>
        <div className="border border-[var(--marco-border)] rounded-lg p-6 space-y-4">
          {AREAS.map((a) => (
            <div key={a.area} className="grid grid-cols-[1fr_60px] sm:grid-cols-[260px_1fr_60px] items-center gap-x-4 gap-y-1">
              <span className="text-[15px] text-black/80">{a.area}</span>
              <span className="font-thunder text-xl text-black text-right sm:order-last">{a.horas} h</span>
              <div className="col-span-2 sm:col-span-1">
                <Barra valor={a.horas} max={maxArea} />
              </div>
            </div>
          ))}
        </div>
      </TwoColumnSection>

      {/* ── Saldo ─────────────────────────────────────────────── */}
      <TwoColumnSection title="Saldo" id="saldo" withBar={false}>
        <div className="border border-[var(--marco-border)] rounded-lg overflow-hidden">
          <div className="divide-y divide-[var(--marco-border)]">
            <div className="flex flex-wrap justify-between gap-3 p-6">
              <span className="font-thunder uppercase text-black text-lg">MVP</span>
              <span className="font-thunder text-xl text-black">{usd(50000)}</span>
            </div>
            <div className="flex flex-wrap justify-between gap-3 p-6">
              <span className="font-thunder uppercase text-black text-lg">Farmacia</span>
              <span className="font-thunder text-xl text-black">{usd(4000)}</span>
            </div>
            <div className="p-6 space-y-2">
              <div className="flex flex-wrap justify-between gap-3">
                <span className="font-thunder uppercase text-black text-lg">Pagos recibidos</span>
                <span className="font-thunder text-xl text-black">− {usd(pagado)}</span>
              </div>
              <ul className="space-y-1 text-black/60 text-[14px]">
                <li>— {usd(12500)}</li>
                <li>— {usd(12500)}</li>
                <li>— {usd(10000)}</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-wrap justify-between items-baseline gap-3 p-6 bg-[var(--marco-accent-light)]/20 border-t border-[var(--marco-border)]">
            <span className="font-thunder uppercase text-black text-2xl">Saldo pendiente</span>
            <span className="font-thunder text-3xl md:text-4xl text-[var(--marco-accent)]">{usd(saldo)}</span>
          </div>
        </div>
        <p className="text-black/60 text-[14px] max-w-2xl">
          Desde septiembre, con el alcance del MVP ya cerrado, se trabajaron {horasMedidas} h más. A la
          tarifa vigente de {usd(TARIFA)} la hora equivalen a {usd(horasMedidas * TARIFA)}.
        </p>
      </TwoColumnSection>

      {/* ── Continuidad ───────────────────────────────────────── */}
      <TwoColumnSection title="Continuidad" id="continuidad" withBar={false}>
        <p className="text-black/80 max-w-2xl">
          Con las apps en las dos tiendas y pacientes reales usando la plataforma, Healthier necesita
          un equipo que la opere y la siga mejorando todos los meses. La propuesta es un abono mensual
          con horas incluidas.
        </p>
        <div className="border border-[var(--marco-border)] rounded-lg p-7 md:p-8">
          <span className="text-xs uppercase tracking-wide text-black/50">Abono mensual</span>
          <p className="font-thunder text-5xl md:text-6xl text-[var(--marco-accent)] mt-1">{usd(RETAINER)}</p>
          <p className="text-black/80 text-[15px] mt-3">
            Incluye hasta {horasRetainer} h por mes. Las horas adicionales se cobran a {usd(TARIFA)}.
          </p>
          <p className="text-black/60 text-[14px] mt-2">
            Como referencia, entre octubre y noviembre se trabajaron entre 100 y 130 h por mes.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div className="border border-[var(--marco-border)] rounded-lg p-6">
            <p className="font-thunder uppercase text-[var(--marco-accent)] text-lg mb-3">Entra</p>
            <ul className="space-y-2 text-black/80 text-[15px]">
              <li>— Operación diaria: controles de cobros, recetas y consulta inmediata.</li>
              <li>— Publicación de versiones en App Store y Google Play.</li>
              <li>— Soporte a profesionales, farmacias y al equipo de United Health.</li>
              <li>— Mejoras y ajustes sobre lo que ya está en producción.</li>
              <li>— Datos y herramientas para el equipo de marketing.</li>
            </ul>
          </div>
          <div className="border border-[var(--marco-border)] rounded-lg p-6">
            <p className="font-thunder uppercase text-black/40 text-lg mb-3">No entra</p>
            <ul className="space-y-2 text-black/60 text-[15px]">
              <li>— Servicios nuevos de gran tamaño: se cotizan aparte o consumen horas del abono.</li>
              <li>— Costos de terceros: hosting, base de datos, videollamadas, receta electrónica y mails, a nombre de United Health.</li>
            </ul>
          </div>
        </div>
      </TwoColumnSection>

      {/* ── Qué sigue ─────────────────────────────────────────── */}
      <TwoColumnSection title="Qué sigue" id="sigue" withBar={false}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="border border-[var(--marco-border)] rounded-lg p-6">
            <p className="font-thunder uppercase text-black text-lg mb-3">United Health</p>
            <ul className="space-y-2 text-black/80 text-[15px]">
              <li>— Cancelar el saldo de {usd(saldo)}.</li>
              <li>— Confirmar el abono mensual y el mes de inicio.</li>
            </ul>
          </div>
          <div className="border border-[var(--marco-border)] rounded-lg p-6">
            <p className="font-thunder uppercase text-black text-lg mb-3">Marco Polo</p>
            <ul className="space-y-2 text-black/80 text-[15px]">
              <li>— Emitir la factura del saldo.</li>
              <li>— Arrancar el abono con un informe de horas y avances cada mes.</li>
            </ul>
          </div>
        </div>
      </TwoColumnSection>
    </>
  )
}
