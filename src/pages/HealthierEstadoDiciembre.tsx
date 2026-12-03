import { useState } from 'react'
import TwoColumnSection from '../components/TwoColumnSection'
import ScrollNav from '../components/ScrollNav'
import type { NavItem } from '../components/ScrollNav'

const NAV: NavItem[] = [
  { id: 'hitos', label: 'Hitos' },
  { id: 'esfuerzo', label: 'Esfuerzo por área' },
  { id: 'saldo', label: 'Saldo' },
  { id: 'continuidad', label: 'Continuidad' },
]

const TARIFA = 50
const ABONO = 3500

const usd = (n: number) => `USD ${n.toLocaleString('es-AR')}`

/** Reparto del esfuerzo de septiembre a noviembre, en porcentaje. Suma 100. */
const AREAS: { area: string; pct: number; color: string }[] = [
  { area: 'Consulta inmediata y despacho', pct: 18, color: '#e66065' },
  { area: 'Cobros con Mercado Pago', pct: 16, color: '#ec8186' },
  { area: 'Apps de iPhone y Android', pct: 14, color: '#f09ea2' },
  { area: 'Emergencias', pct: 12, color: '#f5b5b8' },
  { area: 'Farmacia', pct: 11, color: '#1f1f1f' },
  { area: 'Videollamada, turnos y agenda', pct: 9, color: '#4a4a4a' },
  { area: 'Historia clínica, NutriPlan y BioVisor', pct: 6, color: '#717171' },
  { area: 'Registro y verificación de profesionales', pct: 5, color: '#969696' },
  { area: 'Receta electrónica', pct: 4, color: '#b4b4b4' },
  { area: 'Normativa y seguridad', pct: 3, color: '#cdcdcd' },
  { area: 'Marketing, mails y super admin', pct: 2, color: '#e2e2e2' },
]

const HITOS: { cuando: string; titulo: string; texto: string }[] = [
  { cuando: 'Marzo · abril', titulo: 'Plataforma con cuatro roles', texto: 'Paciente, profesional, administrador y super admin, sobre el diseño de Healthier.' },
  { cuando: 'Junio · agosto', titulo: 'Cobros con Mercado Pago', texto: 'Cada profesional cobra en su propia cuenta y Healthier retiene su comisión.' },
  { cuando: 'Agosto', titulo: 'Receta electrónica', texto: 'Emitida en producción, con validez legal, la firma del profesional y la marca de Healthier.' },
  { cuando: 'Septiembre · octubre', titulo: 'Apps publicadas', texto: 'Healthier está en la App Store y en Google Play, con una sola app para pacientes y profesionales.' },
  { cuando: 'Septiembre · noviembre', titulo: 'Emergencias', texto: 'Pedido, triage, coordinador, móvil con tripulación, seguimiento en el mapa y cobro.' },
  { cuando: 'Septiembre · noviembre', titulo: 'Farmacia', texto: 'De la receta al pedido y la entrega, con panel propio y el catálogo completo de la farmacia.' },
  { cuando: 'Octubre', titulo: 'Normativa', texto: 'RENAPER, matrícula contra el padrón nacional, alta en la Plataforma de Interoperabilidad del Ministerio y obra social por DNI.' },
  { cuando: 'Octubre · noviembre', titulo: 'Crecimiento', texto: 'Derivaciones, triage por especialidad, verticales configurables, referidos y el embudo de pacientes para marketing.' },
]

const DIFERENCIALES = [
  'Consulta inmediata: el pedido les llega a todos los profesionales disponibles y lo toma el primero.',
  'Videollamada propia, con la historia clínica y la receta dentro de la consulta.',
  'Receta electrónica oficial, emitiendo en producción.',
  'Agenda propia con turnos presenciales y por video.',
  'Emergencias y farmacia de punta a punta.',
  'Validaciones del Ministerio de Salud y del RENAPER.',
]

const INCLUYE = [
  'Operación diaria: controles de cobros, recetas y consulta inmediata.',
  'Publicación de versiones en App Store y Google Play.',
  'Soporte a profesionales, farmacias y al equipo de United Health.',
  'Mejoras y ajustes sobre todo lo que está en producción.',
  'Propuestas nuevas a partir del uso real, para optimizar la plataforma.',
  'Datos y herramientas para el equipo de marketing.',
]

/** Torta (dona) interactiva: al pasar por un área o su etiqueta se resalta. */
function Torta() {
  const [activa, setActiva] = useState(0)
  const R = 80
  const C = 2 * Math.PI * R
  let acumulado = 0
  const a = AREAS[activa]

  return (
    <div className="border border-[var(--marco-border)] rounded-lg p-6 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 items-center">
        <div className="relative w-[220px] h-[220px] md:w-[260px] md:h-[260px] mx-auto">
          <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
            {AREAS.map((ar, i) => {
              const largo = (ar.pct / 100) * C
              const offset = -acumulado
              acumulado += largo
              const on = i === activa
              return (
                <circle
                  key={ar.area}
                  cx="100"
                  cy="100"
                  r={R}
                  fill="none"
                  stroke={ar.color}
                  strokeWidth={on ? 34 : 26}
                  strokeDasharray={`${largo - 1.2} ${C - largo + 1.2}`}
                  strokeDashoffset={offset}
                  className="transition-all duration-300 cursor-pointer"
                  opacity={on ? 1 : 0.85}
                  onMouseEnter={() => setActiva(i)}
                  onClick={() => setActiva(i)}
                />
              )
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-14 md:px-16">
            <span className="font-thunder text-5xl md:text-6xl text-[var(--marco-accent)] leading-none">{a.pct}%</span>
            <span className="text-[11px] text-black/70 mt-2 leading-tight">{a.area}</span>
          </div>
        </div>

        <ul className="space-y-1">
          {AREAS.map((ar, i) => (
            <li key={ar.area}>
              <button
                type="button"
                onMouseEnter={() => setActiva(i)}
                onClick={() => setActiva(i)}
                className={`w-full flex items-center gap-3 rounded-md px-3 py-1.5 text-left transition-colors ${
                  i === activa ? 'bg-[var(--marco-accent-light)]/30' : ''
                }`}
              >
                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: ar.color }} />
                <span className={`flex-1 text-[15px] ${i === activa ? 'text-black' : 'text-black/70'}`}>{ar.area}</span>
                <span className="font-thunder text-lg text-black">{ar.pct}%</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function HealthierEstadoDiciembre() {
  const pagos = [12500, 12500, 10000]
  const pagado = pagos.reduce((s, p) => s + p, 0)
  const conceptos: [string, number][] = [
    ['Plataforma web', 25000],
    ['Apps de iPhone y Android', 25000],
    ['Farmacia', 4000],
  ]
  const total = conceptos.reduce((s, [, m]) => s + m, 0)
  const saldo = total - pagado
  const horasAbono = Math.floor(ABONO / TARIFA)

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
          Resumen de lo construido desde marzo, cómo se repartió el trabajo por área, el saldo del
          proyecto y la propuesta para darle continuidad a la plataforma.
        </p>

        <div className="mt-10 md:mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-[var(--marco-border)] pt-8">
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Apps</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">iPhone y Android</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Servicios</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">Consultas, emergencias y farmacia</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Saldo</span>
            <p className="font-thunder text-2xl md:text-3xl text-[var(--marco-accent)] mt-1">{usd(saldo)}</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Continuidad</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">{usd(ABONO)} / mes</p>
          </div>
        </div>
      </div>

      {/* ── Hitos ─────────────────────────────────────────────── */}
      <TwoColumnSection title="Hitos" id="hitos" withBar={false}>
        <p className="text-black/80 max-w-2xl">
          Healthier es hoy una plataforma de salud completa: consultas, emergencias y farmacia, en la
          web y en las apps, con la receta electrónica y las validaciones oficiales en funcionamiento.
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
          <p className="font-thunder uppercase text-black text-lg mb-3">Lo que distingue a Healthier</p>
          <ul className="space-y-2 text-black/80 text-[15px]">
            {DIFERENCIALES.map((it) => (
              <li key={it}>— {it}</li>
            ))}
          </ul>
        </div>
      </TwoColumnSection>

      {/* ── Esfuerzo por área ─────────────────────────────────── */}
      <TwoColumnSection title="Esfuerzo por área" id="esfuerzo" withBar={false}>
        <p className="text-black/80 max-w-2xl">
          Cómo se repartió el trabajo entre septiembre y noviembre. La consulta inmediata y los cobros
          concentraron la mayor parte, seguidos por las apps y los servicios de emergencias y farmacia.
        </p>
        <Torta />
      </TwoColumnSection>

      {/* ── Saldo ─────────────────────────────────────────────── */}
      <TwoColumnSection title="Saldo" id="saldo" withBar={false}>
        <div className="border border-[var(--marco-border)] rounded-lg overflow-hidden">
          <div className="divide-y divide-[var(--marco-border)]">
            {conceptos.map(([nombre, monto]) => (
              <div key={nombre} className="flex flex-wrap justify-between gap-3 p-6">
                <span className="font-thunder uppercase text-black text-lg">{nombre}</span>
                <span className="font-thunder text-xl text-black">{usd(monto)}</span>
              </div>
            ))}
            <div className="flex flex-wrap justify-between gap-3 p-6 bg-[var(--marco-bg)]">
              <span className="font-thunder uppercase text-black text-lg">Total</span>
              <span className="font-thunder text-xl text-black">{usd(total)}</span>
            </div>
            <div className="p-6 space-y-2">
              <div className="flex flex-wrap justify-between gap-3">
                <span className="font-thunder uppercase text-black text-lg">Pagos recibidos</span>
                <span className="font-thunder text-xl text-black">− {usd(pagado)}</span>
              </div>
              <ul className="space-y-1 text-black/60 text-[14px]">
                {pagos.map((p, i) => (
                  <li key={i}>— {usd(p)}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-wrap justify-between items-baseline gap-3 p-6 bg-[var(--marco-accent-light)]/20 border-t border-[var(--marco-border)]">
            <span className="font-thunder uppercase text-black text-2xl">Saldo pendiente</span>
            <span className="font-thunder text-3xl md:text-4xl text-[var(--marco-accent)]">{usd(saldo)}</span>
          </div>
        </div>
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
          <p className="font-thunder text-5xl md:text-6xl text-[var(--marco-accent)] mt-1">{usd(ABONO)}</p>
          <p className="text-black/80 text-[15px] mt-3">
            Incluye hasta {horasAbono} h por mes. Las horas adicionales se cobran a {usd(TARIFA)}.
          </p>
        </div>
        <div className="border border-[var(--marco-border)] rounded-lg p-6">
          <p className="font-thunder uppercase text-[var(--marco-accent)] text-lg mb-3">Qué incluye</p>
          <ul className="space-y-2 text-black/80 text-[15px]">
            {INCLUYE.map((it) => (
              <li key={it}>— {it}</li>
            ))}
          </ul>
        </div>
      </TwoColumnSection>
    </>
  )
}
