import TwoColumnSection from '../components/TwoColumnSection'
import ContentBox from '../components/ContentBox'
import Timeline from '../components/Timeline'
import ScrollNav from '../components/ScrollNav'
import type { NavItem } from '../components/ScrollNav'

const NAV: NavItem[] = [
  { id: 'formato', label: 'El formato' },
  { id: 'biblioteca', label: 'Biblioteca' },
  { id: 'para-hoy', label: 'Para hoy' },
  { id: 'motor', label: 'Rutinas de socios' },
  { id: 'sala', label: 'En la sala' },
  { id: 'arranque', label: 'Puesta en marcha' },
  { id: 'quien', label: 'Quién hace qué' },
]

// Cómo se ve una estación Tabata de 3 ejercicios: 6 rondas de 1 minuto, cada ejercicio dos veces.
const RONDAS = [
  ['1', 'Ejercicio A'],
  ['2', 'Ejercicio B'],
  ['3', 'Ejercicio C'],
  ['4', 'Ejercicio A'],
  ['5', 'Ejercicio B'],
  ['6', 'Ejercicio C'],
]

function Estacion() {
  return (
    <div className="border border-[var(--marco-border)] rounded-lg overflow-hidden">
      <div className="flex items-baseline gap-3 flex-wrap px-5 py-3 border-b border-[var(--marco-border)] bg-[var(--marco-accent-light)]/30">
        <span className="font-thunder uppercase text-lg text-black">Una estación</span>
        <span className="text-[11px] uppercase tracking-wide text-black/50">Tabata 6 × 40/20 · 3 ejercicios</span>
        <span className="text-[12.5px] text-black/40 ml-auto tabular-nums">6:00</span>
      </div>
      <ol>
        {RONDAS.map(([n, ej]) => (
          <li key={n} className="flex items-center gap-4 px-5 py-2.5 border-b border-[var(--marco-border)] last:border-b-0 text-[14.5px]">
            <span className="font-thunder uppercase text-black/40 w-16">Ronda {n}</span>
            <span className="text-black/85 flex-1">{ej}</span>
            <span className="text-black/50 tabular-nums">40 s trabajo</span>
            <span className="text-black/35 tabular-nums">20 s pausa</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Pasos({ items }: { items: string[] }) {
  return (
    <ol className="space-y-3 text-black/80 text-[15px] max-w-2xl">
      {items.map((t, i) => (
        <li key={i} className="flex gap-4">
          <span className="font-thunder text-xl text-[var(--marco-accent)] w-5 flex-shrink-0 leading-6">{i + 1}</span>
          <span>{t}</span>
        </li>
      ))}
    </ol>
  )
}

export default function TecnoFitInstructivoRutinas() {
  return (
    <>
      <ScrollNav items={NAV} />

      {/* Portada */}
      <div className="mb-16 md:mb-24">
        <span className="font-thunder text-lg md:text-2xl uppercase tracking-[0.08em] text-black">
          TecnoFit · Sala
        </span>
        <h1 className="font-thunder text-[15vw] md:text-[8.5vw] leading-[0.88] uppercase text-[var(--marco-accent)] text-balance mt-3">
          Instructivo<br />de rutinas
        </h1>
        <p className="mt-8 md:mt-10 text-black/80 text-lg md:text-xl max-w-2xl">
          Cómo armar y asignar las rutinas nuevas en el gimnasio: la biblioteca de clases del día,
          las rutinas de cada socio que arma el motor y el turno en la sala. Arrancamos con un solo
          formato para todas las estaciones: Tabata de 3 ejercicios con video.
        </p>
        <div className="mt-10 md:mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-[var(--marco-border)] pt-8">
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Formato</span>
            <p className="font-thunder text-2xl md:text-3xl text-[var(--marco-accent)] mt-1">Tabata 6 × 40/20</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Por estación</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">3 ejercicios</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Videos</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">Primero con video</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Estación</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">6:00</p>
          </div>
        </div>
      </div>

      <TwoColumnSection title="Salimos con Tabata" id="formato">
        <div className="space-y-6">
          <p className="text-black/80 text-[15px] max-w-2xl">
            Todas las estaciones arrancan en Tabata: 6 rondas de un minuto, 40 segundos de trabajo y
            20 de pausa. Con 3 ejercicios por estación, cada uno se hace dos veces. Es el formato que
            mejor corrió en la prueba con las pantallas de la sala: el reloj, el video y el paso a la
            siguiente estación van sincronizados en la tele y en la app del socio.
          </p>
          <Estacion />
          <ul className="space-y-2 text-black/80 text-[15px] max-w-2xl">
            <li>— Para quien recién arranca está el reparto 30/30, con el mismo minuto por ronda.</li>
            <li>— El buscador de ejercicios de una estación Tabata muestra sólo los que tienen video, así la tele siempre tiene qué mostrar.</li>
            <li>— Es el punto de partida, no un límite: cada estación se puede pasar a AMRAP, EMOM o Series cuando haga falta.</li>
          </ul>
        </div>
      </TwoColumnSection>

      <TwoColumnSection title="La biblioteca" id="biblioteca">
        <div className="space-y-6">
          <p className="text-black/80 text-[15px] max-w-2xl">
            La biblioteca guarda clases de un día, listas para asignar. Cada plantilla es una sesión
            de 5 estaciones y tiene una categoría: Tren superior, Tren inferior, Full body o Core y
            movilidad.
          </p>
          <Pasos items={[
            'En el admin, Fitness → Rutinas → pestaña Biblioteca → Nueva plantilla.',
            'Poner un nombre y elegir la categoría. La plantilla se abre con sus 5 estaciones vacías.',
            'En cada estación, Agregar. La estación ya viene en Tabata 6 × 40/20; buscar el ejercicio, elegirlo y confirmar.',
            'Cargar los 3 ejercicios de cada estación. El encabezado muestra cuántos van (1/3, 2/3, 3/3) y se marca si falta alguno.',
            'Completar las 5 estaciones. Una plantilla a medias se ve igual en la tele, con estaciones vacías.',
          ]} />
        </div>
      </TwoColumnSection>

      <TwoColumnSection title="Asignar para hoy" id="para-hoy">
        <div className="space-y-6">
          <p className="text-black/80 text-[15px] max-w-2xl">
            Una plantilla se le asigna a un socio para el día. Esa clase manda sobre su rutina de
            siempre en la app y en la tele, y al día siguiente vuelve sola a la suya.
          </p>
          <Pasos items={[
            'Desde Hoy, en la alerta Rutinas por terminar, o desde la ficha del socio.',
            'Para hoy → elegir la plantilla. Primero aparece la sugerida: la de esa categoría que el socio hizo hace más tiempo.',
            'Si se eligió mal, Deshacer la saca en el momento.',
          ]} />
        </div>
      </TwoColumnSection>

      <TwoColumnSection title="Rutinas de cada socio" id="motor">
        <div className="space-y-6">
          <p className="text-black/80 text-[15px] max-w-2xl">
            Para el plan de un socio, el coach escribe la primera sesión y el motor arma el resto
            con el mismo criterio: cada estación en Tabata 6 × 40/20, con 3 ejercicios elegidos
            según el material de ese box, sin repetir lo del día anterior y con video siempre que el
            catálogo lo tenga. Cada video nuevo que se filma suma opciones al motor.
          </p>
          <Pasos items={[
            'Rutinas → Nueva rutina → elegir el socio y la cantidad de sesiones (de 1 a 120). La fecha de vencimiento se sugiere sola según las veces por semana que entrena.',
            'Escribir la Sesión 1 y Generar sesiones. El motor completa las demás.',
            'Para que una estación salga siempre en otra modalidad, elegirla y fijarla con el alfiler. El motor respeta lo fijado en todas las sesiones.',
            'Cuando la rutina se termina o vence, aparece en Rutinas por terminar. Extender suma sesiones sin tocar las ya hechas.',
          ]} />
        </div>
      </TwoColumnSection>

      <TwoColumnSection title="En la sala" id="sala">
        <div className="space-y-6">
          <p className="text-black/80 text-[15px] max-w-2xl">
            Cuando se libera un box, el primero de la lista de espera queda marcado Le toca, con la
            línea y 2 minutos para confirmar. Lo confirma el socio desde la app o recepción con el
            botón Confirmar en el admin, en Hoy o en el Monitor, y la rutina arranca en ese momento.
            Si nadie confirma en esos 2 minutos, pasa al final de la lista.
          </p>
        </div>
      </TwoColumnSection>

      <div className="mb-20 md:mb-28 scroll-mt-28" id="arranque">
        <Timeline
          title="Puesta en marcha"
          steps={[
            { label: 'Paso 1 · Biblioteca', items: ['Una plantilla completa por categoría', '5 estaciones × 3 ejercicios', 'Revisarla en la tele de una línea'] },
            { label: 'Paso 2 · Para hoy', items: ['Asignarla a algunos socios por día', 'Ver la clase en la app y en la tele', 'Sumar plantillas por categoría'] },
            { label: 'Paso 3 · Rutinas', items: ['Nuevas rutinas de socios con el motor', 'Revisar la vista previa de la semana', 'Fijar modalidades donde haga falta'] },
          ]}
        />
      </div>

      <ContentBox title="Quién hace qué" id="quien">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="border border-[var(--marco-border)] rounded-lg p-6 bg-white">
            <p className="font-thunder uppercase text-[var(--marco-accent)] text-lg mb-3">TecnoFit</p>
            <ul className="space-y-2 text-black/80 text-[15px]">
              <li>— Equipo de coaches: cargar las plantillas de la biblioteca y escribir la primera sesión de cada rutina.</li>
              <li>— Recepción: asignar Para hoy y confirmar turnos en la sala.</li>
              <li>— Avisar qué ejercicios sin video conviene filmar primero.</li>
            </ul>
          </div>
          <div className="border border-[var(--marco-border)] rounded-lg p-6 bg-white">
            <p className="font-thunder uppercase text-[var(--marco-accent)] text-lg mb-3">Marco Polo</p>
            <ul className="space-y-2 text-black/80 text-[15px]">
              <li>— Seguir las primeras semanas en la sala y ajustar lo que haga falta.</li>
              <li>— Sumar al buscador los videos nuevos a medida que llegan.</li>
              <li>— Revisar con el equipo cuándo sumar otras modalidades.</li>
            </ul>
          </div>
        </div>
      </ContentBox>
    </>
  )
}
