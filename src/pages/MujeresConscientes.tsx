import ContentBox from '../components/ContentBox'
import TwoColumnSection from '../components/TwoColumnSection'
import BoxedListSection from '../components/BoxedListSection'
import Timeline from '../components/Timeline'
import ScrollNav from '../components/ScrollNav'
import type { NavItem } from '../components/ScrollNav'

const NAV: NavItem[] = [
  { id: 'punto', label: 'Punto de partida' },
  { id: 'objetivo', label: 'Objetivo' },
  { id: 'etapa-1', label: 'Etapa 1' },
  { id: 'etapa-2', label: 'Etapa 2' },
  { id: 'etapa-3', label: 'Etapa 3' },
  { id: 'plan', label: 'Plan' },
  { id: 'alcance', label: 'Alcance' },
  { id: 'inversion', label: 'Inversión' },
  { id: 'pasos', label: 'Próximos pasos' },
]

/** Una etapa: lo que se hace y lo que eso permite hacer. */
function Etapa({
  id,
  numero,
  titulo,
  cuando,
  bajada,
  hacemos,
  permite,
  children,
}: {
  id: string
  numero: string
  titulo: string
  cuando: string
  bajada: string
  hacemos: string[]
  permite: string[]
  children?: React.ReactNode
}) {
  return (
    <div id={id} className="mb-20 md:mb-28 scroll-mt-28">
      <span className="text-xs uppercase tracking-wide text-black/50">
        Etapa {numero} · {cuando}
      </span>
      <h3 className="font-thunder text-3xl md:text-5xl uppercase text-[var(--marco-accent)] leading-[0.95] mt-2 mb-4">
        {titulo}
      </h3>
      <p className="text-black/80 text-lg max-w-2xl mb-8">{bajada}</p>
      {children}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="border border-[var(--marco-border)] rounded-lg p-6">
          <p className="font-thunder uppercase text-black text-lg mb-3">Qué hacemos</p>
          <ul className="space-y-2 text-black/80 text-[15px]">
            {hacemos.map((t) => (
              <li key={t}>— {t}</li>
            ))}
          </ul>
        </div>
        <div className="border border-[var(--marco-border)] rounded-lg p-6 bg-[var(--marco-accent-light)]/20">
          <p className="font-thunder uppercase text-[var(--marco-accent)] text-lg mb-3">
            Qué va a poder hacer
          </p>
          <ul className="space-y-2 text-black/80 text-[15px]">
            {permite.map((t) => (
              <li key={t}>— {t}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

const METRICAS = [
  {
    nombre: 'Costo por contacto',
    que: 'Cuánto cuesta que una persona deje su mail o pida la clase de prueba, separado por canal.',
  },
  {
    nombre: 'Costo por alumna',
    que: 'Cuánto cuesta sumar una alumna que paga, sumando contenido, pauta y tiempo.',
  },
  {
    nombre: 'Tiempo hasta el pago',
    que: 'Cuántos días pasan entre el primer contacto y la primera cuota.',
  },
  {
    nombre: 'Permanencia y valor',
    que: 'Cuántos meses se queda una alumna y cuánto deja en ese tiempo.',
  },
] as const

export default function MujeresConscientes() {
  return (
    <>
      <ScrollNav items={NAV} />

      {/* Portada */}
      <div className="mb-16 md:mb-24">
        <span className="font-thunder text-lg md:text-2xl uppercase tracking-[0.08em] text-black">
          Mujeres Conscientes · Propuesta
        </span>
        <h1 className="font-thunder text-[15vw] md:text-[8.5vw] leading-[0.88] uppercase text-[var(--marco-accent)] text-balance mt-3">
          Sitio, app<br />y datos para<br />crecer
        </h1>
        <p className="mt-8 md:mt-10 text-black/80 text-lg md:text-xl max-w-2xl">
          Propuesta en tres etapas: entender cuánto cuesta y cuánto deja cada alumna, lanzar el
          sitio y la app con los programas on demand, y sostener el crecimiento con contenido que
          capte contactos nuevos todos los meses.
        </p>
        <div className="mt-10 md:mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-[var(--marco-border)] pt-8">
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Etapas</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">3</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Lanzamiento</span>
            <p className="font-thunder text-2xl md:text-3xl text-[var(--marco-accent)] mt-1">
              Febrero
            </p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Plataforma</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">Sitio + app</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Inversión</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">U$23.000</p>
          </div>
        </div>
      </div>

      {/* Punto de partida */}
      <TwoColumnSection title="De dónde partimos" id="punto">
        <p className="text-lg">
          Mujeres Conscientes ya tiene lo más difícil de construir: una comunidad activa, clases en
          vivo varias veces por semana, retiros con varias ediciones, un libro publicado y dos
          cuentas de Instagram con alcance propio.
        </p>
        <p>
          El paso siguiente es que todo eso tenga una casa propia. Un sitio que sea la puerta de
          entrada, una app donde cada alumna tenga sus programas y sus clases, y números claros para
          decidir dónde poner el tiempo y la inversión.
        </p>
        <p>
          El modelo de referencia es el de las grandes plataformas de bienestar de autor: un método
          propio, ordenado en programas, que se practica desde el teléfono cuando cada una puede.
        </p>
      </TwoColumnSection>

      {/* Objetivo */}
      <BoxedListSection
        id="objetivo"
        title="Qué resuelve la propuesta"
        subtitle="Tres objetivos, en el orden en que se encaran."
        items={[
          'Saber cuánto cuesta sumar una alumna, cuánto deja y por qué canal llega, para invertir con números y no a ciegas.',
          'Que una persona pueda descubrir Mujeres Conscientes, probarla, pagar y empezar a practicar sola, en minutos y desde el teléfono.',
          'Llenar el sitio y la app de personas nuevas todos los meses, con contenido pensado para captar contactos y convertirlos en alumnas.',
        ]}
      />

      {/* Etapa 1 */}
      <Etapa
        id="etapa-1"
        numero="1"
        cuando="Diciembre y enero"
        titulo="Entender el negocio"
        bajada="Antes de construir, se mide. Esta etapa deja los números sobre los que se decide todo lo que viene después: precio, prueba gratis, canales y cuánto invertir para sumar cada alumna."
        hacemos={[
          'Medición de dónde llega cada persona: Instagram personal, Instagram de Mujeres Conscientes, contenido, referidos o pauta.',
          'Registro de cada contacto desde que deja su mail hasta que paga la primera cuota.',
          'Lectura de las altas, las bajas y la permanencia de la membresía actual.',
          'Un informe con los cuatro números del negocio y qué hacer con cada uno.',
        ]}
        permite={[
          'Saber cuánto se puede invertir para sumar una alumna y seguir ganando.',
          'Elegir qué canal y qué tipo de contenido traen alumnas que pagan y se quedan.',
          'Definir el precio de la membresía y del programa con datos propios.',
          'Llegar al lanzamiento de febrero sabiendo qué esperar.',
        ]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {METRICAS.map((m) => (
            <div key={m.nombre} className="border border-[var(--marco-border)] rounded-lg p-5">
              <p className="font-thunder uppercase text-black text-xl leading-tight mb-2">
                {m.nombre}
              </p>
              <p className="text-[14px] text-black/70 leading-snug">{m.que}</p>
            </div>
          ))}
        </div>
      </Etapa>

      {/* Etapa 2 */}
      <Etapa
        id="etapa-2"
        numero="2"
        cuando="Lanzamiento en febrero"
        titulo="Sitio y app propia"
        bajada="El sitio pasa a ser la puerta de entrada de Mujeres Conscientes. Desde ahí, cada persona prueba gratis, se suscribe y descarga la app, donde tiene sus programas on demand, las clases en vivo y los avisos de la comunidad."
        hacemos={[
          'Actualización del sitio como punto de entrada, con la marca Mujeres Conscientes unificada.',
          'Prueba gratis y suscripción con débito automático por Mercado Pago, con acceso inmediato.',
          'App para iPhone y Android con los programas on demand ordenados como un recorrido, con progreso.',
          'Acceso a las clases en vivo y a sus grabaciones desde la app.',
          'Avisos en el teléfono: clase por empezar, avance del programa y contenido nuevo.',
          'Primer programa listo para el lanzamiento: los diez movimientos del libro.',
        ]}
        permite={[
          'Vender las 24 horas sin intervenir en cada alta.',
          'Que cada alumna sostenga la práctica con recordatorios y un recorrido claro, lo que reduce las bajas.',
          'Lanzar programas nuevos cuando quiera, dentro de la misma app.',
          'Llegar a alumnas de cualquier país, con cobro en pesos y en dólares.',
        ]}
      />

      {/* Etapa 3 */}
      <Etapa
        id="etapa-3"
        numero="3"
        cuando="Desde marzo, mes a mes"
        titulo="Crecimiento con contenido"
        bajada="Con la plataforma funcionando, el foco pasa a traer personas nuevas. El contenido se planifica con Kontext, la herramienta de Marco Polo, con el mismo método aplicado en otros proyectos de bienestar: pilares con un objetivo cada uno y una medición de qué contenido trae contactos."
        hacemos={[
          'Pilares de contenido para Instagram, cada uno atado a un objetivo: captar contactos, vender el programa o sumar a la membresía.',
          'Piezas para captar contactos, con una clase o una guía gratis a cambio del mail.',
          'Mails automáticos: bienvenida, acompañamiento durante la prueba gratis y lanzamientos.',
          'Programa de referidos: cada alumna puede invitar a una amiga.',
          'Panel mensual con altas, bajas, suscriptoras activas y lo que trae cada canal.',
        ]}
        permite={[
          'Hacer crecer la membresía con una meta y un número claro cada mes.',
          'Saber qué contenido repetir y cuál dejar, con datos y no por intuición.',
          'Aprovechar la base de mails actual, que pasa a trabajar todos los meses.',
          'Crecer también de boca en boca, con la propia comunidad.',
        ]}
      />

      {/* Plan */}
      <div id="plan" className="mb-20 md:mb-28 scroll-mt-28">
        <Timeline
          title="PLAN"
          steps={[
            {
              label: 'Diciembre',
              items: ['Medición instalada', 'Lectura de la membresía actual', 'Marca unificada'],
            },
            {
              label: 'Enero',
              items: ['Informe de los números del negocio', 'Sitio y app en construcción', 'Lista de espera abierta'],
            },
            {
              label: 'Febrero',
              items: ['Lanzamiento del sitio y la app', 'Programa de los diez movimientos', 'Prueba gratis activa'],
            },
            {
              label: 'Marzo en adelante',
              items: ['Contenido para captar contactos', 'Mails y referidos', 'Panel mensual'],
            },
          ]}
        />
      </div>

      {/* Alcance */}
      <TwoColumnSection title="Alcance" id="alcance">
        <p className="text-lg">Qué incluye la propuesta y qué queda para una etapa siguiente.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div className="border border-[var(--marco-border)] rounded-lg p-6">
            <p className="font-thunder uppercase text-[var(--marco-accent)] text-lg mb-3">Entra</p>
            <ul className="space-y-2 text-black/80 text-[15px]">
              <li>— Medición e informe de los números del negocio</li>
              <li>— Sitio actualizado como puerta de entrada</li>
              <li>— App para iPhone y Android</li>
              <li>— Suscripción con Mercado Pago y prueba gratis</li>
              <li>— Avisos en el teléfono</li>
              <li>— Organización del primer programa dentro de la app</li>
              <li>— Contenido para captar contactos, mails y referidos (etapa 3, con abono mensual)</li>
              <li>— Panel mensual de resultados (etapa 3)</li>
            </ul>
          </div>
          <div className="border border-[var(--marco-border)] rounded-lg p-6">
            <p className="font-thunder uppercase text-black/40 text-lg mb-3">No entra</p>
            <ul className="space-y-2 text-black/60 text-[15px]">
              <li>— Grabación y edición de las clases</li>
              <li>— Inversión en pauta, que se paga directo a Meta</li>
              <li>— Venta de retiros y propuestas para empresas en el sitio</li>
              <li>— Mentoría para profesoras, prevista para una etapa siguiente</li>
            </ul>
          </div>
        </div>
      </TwoColumnSection>

      {/* Inversión */}
      <ContentBox title="Inversión" id="inversion">
        <div className="flex flex-col gap-6 mb-6">
          <div>
            <span className="text-xs uppercase tracking-wide text-black/60">
              Etapas 1 y 2 · Medición del negocio y sitio de Mujeres Conscientes
            </span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">U$8.000</p>
            <p className="text-sm text-black/60 mt-1">
              Medición e informe de los números del negocio, sitio actualizado, prueba gratis y
              suscripción con Mercado Pago.
            </p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/60">
              Etapa 2 · App para iPhone y Android
            </span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">U$15.000</p>
            <p className="text-sm text-black/60 mt-1">
              Programas on demand con progreso, clases en vivo y grabadas, avisos en el teléfono y
              publicación en las dos tiendas.
            </p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/60">Total del proyecto</span>
            <p className="font-thunder text-3xl md:text-5xl text-[var(--marco-accent)] mt-1">
              U$23.000
            </p>
            <p className="text-sm text-black/60 mt-1">Financiable en cuotas.</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/60">
              Etapa 3 · Crecimiento con Kontext
            </span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">Abono mensual</p>
            <p className="text-sm text-black/60 mt-1">
              Desde marzo, con el sitio y la app funcionando. El valor se define al cierre de la
              etapa 1, con los números del negocio a la vista.
            </p>
          </div>
        </div>
        <p className="text-sm text-black/60">
          La inversión en pauta, si la hay, se paga directo a Meta y no está incluida.
        </p>
      </ContentBox>

      {/* Próximos pasos */}
      <TwoColumnSection title="Próximos pasos" id="pasos">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="border border-[var(--marco-border)] rounded-lg p-6">
            <p className="font-thunder uppercase text-[var(--marco-accent)] text-lg mb-3">
              Mujeres Conscientes
            </p>
            <ul className="space-y-2 text-black/80 text-[15px]">
              <li>— Aprobar el alcance de las tres etapas</li>
              <li>— Compartir accesos: Instagram, Mercado Pago, sitio y base de mails</li>
              <li>— Reunir las clases grabadas que entran en el primer programa</li>
            </ul>
          </div>
          <div className="border border-[var(--marco-border)] rounded-lg p-6">
            <p className="font-thunder uppercase text-black text-lg mb-3">Marco Polo</p>
            <ul className="space-y-2 text-black/80 text-[15px]">
              <li>— Acordar el plan de cuotas</li>
              <li>— Instalar la medición apenas se aprueba</li>
              <li>— Proponer los pilares de contenido del primer mes</li>
            </ul>
          </div>
        </div>
      </TwoColumnSection>
    </>
  )
}
