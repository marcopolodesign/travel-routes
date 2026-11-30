import ContentBox from '../components/ContentBox'
import TwoColumnSection from '../components/TwoColumnSection'
import BoxedListSection from '../components/BoxedListSection'
import Timeline from '../components/Timeline'
import ScrollNav from '../components/ScrollNav'
import type { NavItem } from '../components/ScrollNav'

const NAV: NavItem[] = [
  { id: 'partida', label: 'Punto de partida' },
  { id: 'que-es', label: 'Qué es' },
  { id: 'ciclo', label: 'El ciclo' },
  { id: 'que-se-prueba', label: 'Qué se prueba' },
  { id: 'medicion', label: 'Qué medimos' },
  { id: 'control', label: 'Control' },
  { id: 'alcance', label: 'Alcance' },
  { id: 'plan', label: 'Plan' },
  { id: 'proximos', label: 'Próximos pasos' },
]

/** Los cuatro pasos que se repiten todo el tiempo. */
const CICLO = [
  {
    n: '01',
    titulo: 'Propone',
    texto:
      'Bigg Campaigns lee cómo rinde cada parte de la página y escribe versiones nuevas: otro título, otro botón, otra foto, otro orden.',
  },
  {
    n: '02',
    titulo: 'Se aprueba',
    texto:
      'Cada versión pasa por una persona antes de salir. Lo que no respeta la marca o no se puede prometer, no se publica.',
  },
  {
    n: '03',
    titulo: 'Se prueba',
    texto:
      'Las versiones aprobadas conviven con la actual. Cada visita ve una sola, siempre la misma, y se cuenta qué hizo después.',
  },
  {
    n: '04',
    titulo: 'Se queda la que gana',
    texto:
      'Las que traen más altas reciben más visitas; las que rinden menos se apagan. Con lo aprendido, el ciclo arranca otra vez.',
  },
] as const

/** Ejemplo de cómo se ve una prueba sobre el título principal. */
const EJEMPLO = [
  {
    etiqueta: 'Versión A',
    titulo: 'Mucho más que un entrenamiento',
    bajada: 'Mucho más que un gimnasio.',
    boton: 'Probá una clase',
  },
  {
    etiqueta: 'Versión B',
    titulo: 'Tu coach te espera mañana',
    bajada: 'Un coach cada quince personas, en tu sede.',
    boton: 'Reservá tu clase de prueba',
  },
  {
    etiqueta: 'Versión C',
    titulo: 'Empezá esta semana',
    bajada: 'Primera clase sin costo, sin compromiso.',
    boton: 'Elegí día y hora',
  },
] as const

function VariantCard({ v, actual }: { v: (typeof EJEMPLO)[number]; actual?: boolean }) {
  return (
    <div className="border border-[var(--marco-border)] rounded-lg p-6 bg-white flex flex-col">
      <span
        className={`inline-block text-[11px] uppercase tracking-wide font-thunder mb-4 ${
          actual ? 'text-black/50' : 'text-[var(--marco-accent)]'
        }`}
      >
        {v.etiqueta}
      </span>
      <p className="font-thunder text-3xl uppercase text-black leading-[0.95] mb-3">{v.titulo}</p>
      <p className="text-[15px] text-black/70 leading-relaxed mb-6">{v.bajada}</p>
      <span className="mt-auto inline-block self-start rounded-full bg-black text-white text-[13px] px-4 py-2">
        {v.boton}
      </span>
    </div>
  )
}

export default function BiggCampaigns() {
  return (
    <>
      <ScrollNav items={NAV} />

      {/* Portada */}
      <div className="mb-16 md:mb-24">
        <span className="font-thunder text-lg md:text-2xl uppercase tracking-[0.08em] text-black">
          BIGG · Bigg Campaigns
        </span>
        <h1 className="font-thunder text-[15vw] md:text-[8.5vw] leading-[0.88] uppercase text-[var(--marco-accent)] text-balance mt-3">
          Optimización<br />continua<br />de la web
        </h1>
        <p className="mt-8 md:mt-10 text-black/80 text-lg md:text-xl max-w-2xl">
          Una herramienta que prueba versiones de las páginas de BIGG todo el tiempo y deja
          publicada la que más altas de socio trae. Es parte de OBJ-4: usa el seguimiento de punta
          a punta que ya está funcionando.
        </p>

        <div className="mt-10 md:mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-[var(--marco-border)] pt-8">
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Se mide por</span>
            <p className="font-thunder text-2xl md:text-3xl text-[var(--marco-accent)] mt-1">
              Altas de socio
            </p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Dónde</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">bigg.fit + bigg.es</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Arranque</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">8 semanas</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Marco</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">OBJ-4</p>
          </div>
        </div>
      </div>

      {/* Punto de partida */}
      <TwoColumnSection title="De dónde partimos" id="partida">
        <p className="text-lg">
          Hoy la web sabe de qué anuncio vino cada persona, en qué sede dejó sus datos y si
          después se dio de alta. Ese seguimiento es el que se armó dentro de OBJ-4, y es lo que
          hace posible este paso.
        </p>
        <p>
          La pauta de todas las sedes llega a una misma página, y por bigg.fit más de 1.700
          personas al mes dejan sus datos. Con ese volumen, una prueba bien armada da una respuesta clara en
          pocas semanas, algo que una sede sola no alcanzaría.
        </p>
      </TwoColumnSection>

      {/* Qué es */}
      <TwoColumnSection title="Qué es Bigg Campaigns" id="que-es">
        <p className="text-lg">
          Una capa que se suma a las páginas actuales, sin rediseñarlas. Muestra versiones
          distintas de algunas partes a distintas visitas y aprende cuál funciona mejor.
        </p>
        <p>
          La diferencia con una prueba A/B tradicional es que no termina. Cuando una versión
          gana, queda publicada y la herramienta propone la siguiente. La página mejora de a poco,
          todas las semanas, con datos de BIGG y no con suposiciones.
        </p>
      </TwoColumnSection>

      {/* El ciclo */}
      <div id="ciclo" className="mb-20 md:mb-28 scroll-mt-28">
        <h3 className="font-thunder text-2xl md:text-3xl uppercase text-black mb-3">El ciclo</h3>
        <p className="text-black/80 max-w-2xl mb-8 md:mb-10">
          Cuatro pasos que se repiten. El único que necesita a una persona es la aprobación.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {CICLO.map((c) => (
            <div key={c.n} className="border border-[var(--marco-border)] rounded-lg p-6">
              <p className="font-thunder text-4xl text-[var(--marco-accent)] leading-none mb-4">
                {c.n}
              </p>
              <p className="font-thunder uppercase text-black text-xl mb-2">{c.titulo}</p>
              <p className="text-[15px] text-black/70 leading-relaxed">{c.texto}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Qué se prueba */}
      <div id="que-se-prueba" className="mb-20 md:mb-28 scroll-mt-28">
        <h3 className="font-thunder text-2xl md:text-3xl uppercase text-black mb-3">
          Qué se prueba
        </h3>
        <p className="text-black/80 max-w-2xl mb-8 md:mb-10">
          Lo que la persona lee y ve antes de decidir: el título, el texto de apoyo, el botón,
          las fotos y el orden de las secciones. Un ejemplo sobre el título principal:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {EJEMPLO.map((v, i) => (
            <VariantCard key={v.etiqueta} v={v} actual={i === 0} />
          ))}
        </div>
        <p className="text-sm text-black/60 max-w-2xl">
          Las tres versiones son ilustrativas. Las reales las escribe la herramienta a partir de
          lo que muestren los datos, y siempre pasan por aprobación.
        </p>
      </div>

      {/* Qué medimos */}
      <BoxedListSection
        id="medicion"
        title="Qué medimos"
        subtitle="Una versión gana por las altas que trae, no por los clics."
        items={[
          'Personas que dejan sus datos en el formulario, por versión.',
          'Personas que reservan la clase de prueba.',
          'Personas que se dan de alta como socias, que es lo que define a la ganadora.',
          'Todo abierto por sede, por país y por anuncio de origen, para ver si una versión funciona en Buenos Aires y no en Madrid.',
        ]}
      />

      {/* Control */}
      <ContentBox title="Quién controla qué" id="control">
        <p>
          <strong>Nada sale sin aprobación.</strong> Cada versión nueva espera en un panel hasta
          que alguien la acepta. Ahí se ve cómo quedaría en celular y en computadora.
        </p>
        <p>
          <strong>Siempre hay un grupo de comparación.</strong> Una parte de las visitas sigue
          viendo la página original. Así la mejora se mide contra lo que habría pasado sin
          tocar nada, y no contra el mes anterior.
        </p>
        <p>
          <strong>Los límites de marca se cargan una vez.</strong> Precios, promociones, frases
          que no se usan: quedan como reglas y la herramienta no propone nada que las cruce.
        </p>
      </ContentBox>

      {/* Alcance */}
      <TwoColumnSection title="Alcance" id="alcance">
        <p className="text-lg">
          El arranque se concentra donde está el volumen. Las demás páginas se suman cuando el
          ciclo esté andando.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div className="border border-[var(--marco-border)] rounded-lg p-6">
            <p className="font-thunder uppercase text-[var(--marco-accent)] text-lg mb-3">Entra</p>
            <ul className="space-y-2 text-black/80 text-[15px]">
              <li>— La página de pauta en bigg.fit y en bigg.es</li>
              <li>— Las páginas de cada sede</li>
              <li>— El panel para aprobar versiones y ver resultados</li>
              <li>— Un resumen mensual con la mejora medida</li>
            </ul>
          </div>
          <div className="border border-[var(--marco-border)] rounded-lg p-6">
            <p className="font-thunder uppercase text-black/40 text-lg mb-3">No entra</p>
            <ul className="space-y-2 text-black/60 text-[15px]">
              <li>— Rediseñar la web</li>
              <li>— Cambiar los campos del formulario o la reserva de clase</li>
              <li>— La app de BIGG</li>
              <li>— Los anuncios en Meta y Google</li>
            </ul>
          </div>
        </div>
      </TwoColumnSection>

      {/* Plan */}
      <div id="plan" className="mb-20 md:mb-28 scroll-mt-28">
        <Timeline
          title="Plan de arranque"
          steps={[
            {
              label: 'Semanas 1 y 2 · Base',
              items: [
                'Instalación en la página de pauta, sin cambios visibles.',
                'Medición de cómo rinde hoy cada parte de la página.',
                'Carga de los límites de marca.',
              ],
            },
            {
              label: 'Semanas 3 y 4 · Primeras pruebas',
              items: [
                'Primeras versiones de título y botón, aprobadas en el panel.',
                'Grupo de comparación activo.',
              ],
            },
            {
              label: 'Semanas 5 a 8 · Se amplía',
              items: [
                'Se suman fotos y orden de secciones.',
                'Se suman las páginas de sede y bigg.es.',
                'Primer resumen con la mejora medida.',
              ],
            },
          ]}
        />
      </div>

      {/* Próximos pasos */}
      <TwoColumnSection title="Próximos pasos" id="proximos">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="border border-[var(--marco-border)] rounded-lg p-6">
            <p className="font-thunder uppercase text-[var(--marco-accent)] text-lg mb-3">BIGG</p>
            <ul className="space-y-2 text-black/80 text-[15px]">
              <li>— Aprobar el alcance de arranque</li>
              <li>— Definir quién aprueba las versiones</li>
              <li>— Pasar los límites de marca: precios, promociones y frases que no van</li>
            </ul>
          </div>
          <div className="border border-[var(--marco-border)] rounded-lg p-6">
            <p className="font-thunder uppercase text-[var(--marco-accent)] text-lg mb-3">
              Marco Polo
            </p>
            <ul className="space-y-2 text-black/80 text-[15px]">
              <li>— Instalar y medir la base</li>
              <li>— Proponer las primeras versiones</li>
              <li>— Reportar la mejora todos los meses</li>
            </ul>
          </div>
        </div>
      </TwoColumnSection>
    </>
  )
}
