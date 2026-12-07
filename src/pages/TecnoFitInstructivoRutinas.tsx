import TwoColumnSection from '../components/TwoColumnSection'
import ContentBox from '../components/ContentBox'
import Timeline from '../components/Timeline'
import ScrollNav from '../components/ScrollNav'
import type { NavItem } from '../components/ScrollNav'

const IMG = '/docs/tecnofit-instructivo-rutinas/'

const NAV: NavItem[] = [
  { id: 'formato', label: 'Formato' },
  { id: 'biblioteca', label: 'Biblioteca' },
  { id: 'clase-del-dia', label: 'Clase del día' },
  { id: 'rutinas', label: 'Rutinas de socios' },
  { id: 'sala', label: 'Sala' },
  { id: 'implementacion', label: 'Implementación' },
  { id: 'responsables', label: 'Responsables' },
]

// Estructura de una estación Tabata de 3 ejercicios: 6 rondas de 1 minuto, cada ejercicio dos veces.
const RONDAS = ['A', 'B', 'C', 'A', 'B', 'C']

function Estacion() {
  return (
    <div className="border border-[var(--marco-border)] rounded-lg overflow-hidden">
      <div className="flex items-baseline gap-3 flex-wrap px-5 py-3 border-b border-[var(--marco-border)] bg-[var(--marco-accent-light)]/30">
        <span className="font-thunder uppercase text-lg text-black">Estación</span>
        <span className="text-[11px] uppercase tracking-wide text-black/50">Tabata 6 × 40/20 · 3 ejercicios</span>
        <span className="text-[12.5px] text-black/40 ml-auto tabular-nums">6:00</span>
      </div>
      <ol>
        {RONDAS.map((ej, i) => (
          <li key={i} className="flex items-center gap-4 px-5 py-2.5 border-b border-[var(--marco-border)] last:border-b-0 text-[14.5px]">
            <span className="font-thunder uppercase text-black/40 w-16">Ronda {i + 1}</span>
            <span className="text-black/85 flex-1">Ejercicio {ej}</span>
            <span className="text-black/50 tabular-nums">40 s trabajo</span>
            <span className="text-black/35 tabular-nums">20 s descanso</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

type PasoProps = { n: number; titulo: string; children: React.ReactNode; img?: string; alt?: string; angosta?: boolean }

function Paso({ n, titulo, children, img, alt, angosta }: PasoProps) {
  return (
    <div className="border-t border-[var(--marco-border)] pt-6 first:border-t-0 first:pt-0">
      <div className="flex gap-4 max-w-2xl">
        <span className="font-thunder text-3xl text-[var(--marco-accent)] w-7 flex-shrink-0 leading-7">{n}</span>
        <div>
          <p className="font-thunder uppercase text-black text-lg leading-6">{titulo}</p>
          <div className="mt-1 text-black/80 text-[15px]">{children}</div>
        </div>
      </div>
      {img && (
        <img
          src={IMG + img}
          alt={alt ?? titulo}
          loading="lazy"
          className={`mt-4 border border-[var(--marco-border)] rounded-lg w-full ${angosta ? 'max-w-sm' : ''}`}
        />
      )}
    </div>
  )
}

function Pasos({ children }: { children: React.ReactNode }) {
  return <div className="space-y-8">{children}</div>
}

const B = ({ children }: { children: React.ReactNode }) => <strong className="font-semibold text-black">{children}</strong>

export default function TecnoFitInstructivoRutinas() {
  return (
    <>
      <ScrollNav items={NAV} />

      {/* Portada */}
      <div className="mb-16 md:mb-24">
        <span className="font-thunder text-lg md:text-2xl uppercase tracking-[0.08em] text-black">
          TecnoFit · Capacitación
        </span>
        <h1 className="font-thunder text-[15vw] md:text-[8.5vw] leading-[0.88] uppercase text-[var(--marco-accent)] text-balance mt-3">
          Instructivo<br />de rutinas
        </h1>
        <p className="mt-8 md:mt-10 text-black/80 text-lg md:text-xl max-w-2xl">
          Guía paso a paso para el equipo del gimnasio: carga de plantillas en la biblioteca,
          asignación de la clase del día, rutinas de socios generadas por el motor y confirmación
          de turnos en la sala.
        </p>
        <div className="mt-10 md:mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-[var(--marco-border)] pt-8">
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Formato de lanzamiento</span>
            <p className="font-thunder text-2xl md:text-3xl text-[var(--marco-accent)] mt-1">Tabata 6 × 40/20</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Ejercicios por estación</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">3</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Duración por estación</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">6 min</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wide text-black/50">Estaciones por sesión</span>
            <p className="font-thunder text-2xl md:text-3xl text-black mt-1">5</p>
          </div>
        </div>
      </div>

      <TwoColumnSection title="Formato de lanzamiento" id="formato">
        <div className="space-y-6">
          <p className="text-black/80 text-[15px] max-w-2xl">
            Todas las estaciones se programan en Tabata: 6 rondas de 1 minuto, con 40 segundos de
            trabajo y 20 de descanso. Con 3 ejercicios por estación, cada ejercicio se realiza dos
            veces. Es el formato validado en la prueba de sala, con reloj, video y cambio de estación
            sincronizados entre la TV y la app del socio.
          </p>
          <Estacion />
          <ul className="space-y-2 text-black/80 text-[15px] max-w-2xl">
            <li>— Para socios principiantes se utiliza la variante 6 × 30/30, con la misma duración por ronda.</li>
            <li>— El buscador de una estación Tabata muestra únicamente ejercicios con video, de modo que la TV siempre tenga contenido.</li>
            <li>— La modalidad de cada estación puede cambiarse a AMRAP, EMOM o Series cuando el plan del socio lo requiera.</li>
          </ul>
        </div>
      </TwoColumnSection>

      <TwoColumnSection title="Biblioteca de plantillas" id="biblioteca">
        <div className="space-y-8">
          <p className="text-black/80 text-[15px] max-w-2xl">
            La biblioteca reúne clases de un día listas para asignar. Cada plantilla es una sesión de
            5 estaciones y pertenece a una categoría: Tren superior, Tren inferior, Full body o Core y
            movilidad.
          </p>
          <Pasos>
            <Paso n={1} titulo="Abrir la biblioteca" img="01-biblioteca-pestana.webp">
              En el menú, ingresar a <B>Fitness → Rutinas</B> y seleccionar la pestaña <B>Biblioteca</B>.
            </Paso>
            <Paso n={2} titulo="Crear una plantilla" img="02-biblioteca-lista.webp">
              Seleccionar <B>Nueva plantilla</B>. La lista muestra las plantillas existentes, con su
              categoría y la cantidad de veces que se asignaron.
            </Paso>
            <Paso n={3} titulo="Nombre y categoría" img="03-nueva-plantilla.webp" angosta>
              Completar el nombre, elegir la categoría y seleccionar <B>Crear y cargar ejercicios</B>.
            </Paso>
            <Paso n={4} titulo="Abrir la primera estación" img="04-plantilla-vacia.webp">
              La plantilla se abre con 5 estaciones vacías. Seleccionar <B>Agregar</B> en la Estación 1.
            </Paso>
            <Paso n={5} titulo="Verificar la modalidad" img="05-modalidad-tabata.webp">
              La estación viene configurada en <B>Tabata 6 × 40/20</B>. Para una clase de principiantes,
              seleccionar <B>6 × 30/30</B>. El contador inferior indica cuántos ejercicios faltan.
            </Paso>
            <Paso n={6} titulo="Buscar el ejercicio" img="06-buscador-con-video.webp">
              Desplegar la lista de ejercicios disponibles para la estación, o buscar por nombre o
              grupo muscular. La lista incluye solo ejercicios con video.
            </Paso>
            <Paso n={7} titulo="Agregar a la estación" img="06b-agregar-a-la-estacion.webp">
              Seleccionar el ejercicio y luego <B>Agregar a la estación</B>. Repetir hasta completar los
              3 ejercicios.
            </Paso>
            <Paso n={8} titulo="Confirmar" img="08-confirmar.webp">
              Con los 3 ejercicios en la columna de la derecha, seleccionar <B>Confirmar entrenamiento</B>.
              El orden puede ajustarse con las flechas de cada ejercicio.
            </Paso>
            <Paso n={9} titulo="Completar las 5 estaciones" img="09-estacion-completa.webp">
              El encabezado de la estación indica <B>3/3</B>; cualquier otra cantidad se resalta en
              ámbar. Repetir el procedimiento en las estaciones 2 a 5.
            </Paso>
          </Pasos>
        </div>
      </TwoColumnSection>

      <TwoColumnSection title="Clase del día" id="clase-del-dia">
        <div className="space-y-8">
          <p className="text-black/80 text-[15px] max-w-2xl">
            Una plantilla de la biblioteca se asigna a un socio para el día. Esa clase reemplaza su
            rutina habitual en la app y en la TV únicamente durante ese día; al día siguiente se
            retoma su rutina.
          </p>
          <Pasos>
            <Paso n={1} titulo="Abrir Rutinas por terminar" img="10-alerta-rutinas.webp">
              En <B>Gestión → Hoy</B>, seleccionar la alerta <B>Rutinas por terminar</B>. La asignación
              también está disponible desde la ficha del socio.
            </Paso>
            <Paso n={2} titulo="Asignar la plantilla" img="11-para-hoy.webp">
              En la fila del socio, seleccionar <B>Para hoy</B> y elegir la categoría. Se propone la
              plantilla de esa categoría que el socio realizó hace más tiempo. <B>Ver la biblioteca</B>{' '}
              muestra todas las plantillas. <B>Deshacer</B> revierte la asignación.
            </Paso>
          </Pasos>
        </div>
      </TwoColumnSection>

      <TwoColumnSection title="Rutinas de socios" id="rutinas">
        <div className="space-y-8">
          <p className="text-black/80 text-[15px] max-w-2xl">
            Para el plan de un socio, el coach carga la primera sesión y el motor genera las
            restantes. Cada estación se genera en Tabata 6 × 40/20 (6 × 30/30 para principiantes) con
            3 ejercicios, según el equipamiento de cada box, sin repetir ejercicios del día anterior y
            con prioridad para los ejercicios con video. Cada video nuevo del catálogo amplía las
            opciones del motor.
          </p>
          <Pasos>
            <Paso n={1} titulo="Crear la rutina" img="12-nueva-rutina.webp">
              En <B>Fitness → Rutinas</B>, seleccionar <B>Nueva Rutina</B>. Elegir el socio, el arquetipo
              (opcional), el título y la cantidad de sesiones, de 1 a 120. La vigencia se calcula según
              la frecuencia semanal del socio. Seleccionar <B>Guardar</B>.
            </Paso>
            <Paso n={2} titulo="Cargar la sesión 1 y generar" img="13-generar.webp">
              Cargar la primera sesión con el mismo procedimiento de la biblioteca y seleccionar{' '}
              <B>Generar sesiones</B>. El motor completa el resto de la rutina.
            </Paso>
            <Paso n={3} titulo="Abrir una estación" img="14a-editar-estacion.webp">
              Para mantener otra modalidad en una estación, seleccionar el lápiz de esa estación en la
              sesión cargada por el coach.
            </Paso>
            <Paso n={4} titulo="Fijar la modalidad" img="14b-fijar-modalidad.webp" angosta>
              Seleccionar el alfiler junto a la modalidad. El motor conserva esa modalidad y la
              cantidad de ejercicios en todas las sesiones generadas.
            </Paso>
            <Paso n={5} titulo="Revisar las sesiones generadas" img="15-sesion-motor.webp">
              Cada sesión generada muestra sus 5 estaciones en Tabata con 3 ejercicios. <B>Vista previa</B>{' '}
              presenta la semana completa. Para extender la vigencia sin modificar las sesiones ya
              realizadas, utilizar <B>+1 sem</B>, <B>+2 sem</B> o <B>+4 sem</B>.
            </Paso>
          </Pasos>
        </div>
      </TwoColumnSection>

      <TwoColumnSection title="Confirmación de turnos" id="sala">
        <div className="space-y-8">
          <Pasos>
            <Paso n={1} titulo="Confirmar desde el admin" img="16-confirmar-turno.webp">
              Cuando se libera un box, el primer socio de la lista de espera figura como{' '}
              <B>"Le toca"</B>, con la línea asignada y 2 minutos para confirmar. La confirmación se
              realiza desde la app del socio o desde el admin, con el botón <B>Confirmar</B> en Hoy o en
              el Monitor. La rutina comienza en ese momento. Sin confirmación dentro del plazo, el
              socio pasa al final de la lista.
            </Paso>
          </Pasos>
        </div>
      </TwoColumnSection>

      <div className="mb-20 md:mb-28 scroll-mt-28" id="implementacion">
        <Timeline
          title="Implementación"
          steps={[
            { label: 'Etapa 1 · Biblioteca', items: ['Una plantilla completa por categoría', '5 estaciones de 3 ejercicios', 'Revisión en la TV de una línea'] },
            { label: 'Etapa 2 · Clase del día', items: ['Asignación a un grupo de socios por día', 'Control en la app y en la TV', 'Nuevas plantillas por categoría'] },
            { label: 'Etapa 3 · Rutinas', items: ['Rutinas de socios generadas por el motor', 'Revisión con Vista previa', 'Modalidades fijadas donde corresponda'] },
          ]}
        />
      </div>

      <ContentBox title="Responsables" id="responsables">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="border border-[var(--marco-border)] rounded-lg p-6 bg-white">
            <p className="font-thunder uppercase text-[var(--marco-accent)] text-lg mb-3">TecnoFit</p>
            <ul className="space-y-2 text-black/80 text-[15px]">
              <li>— Equipo de coaches: carga de plantillas y de la primera sesión de cada rutina.</li>
              <li>— Recepción: asignación de la clase del día y confirmación de turnos.</li>
              <li>— Coordinación: prioridad de los ejercicios a filmar.</li>
            </ul>
          </div>
          <div className="border border-[var(--marco-border)] rounded-lg p-6 bg-white">
            <p className="font-thunder uppercase text-[var(--marco-accent)] text-lg mb-3">Marco Polo</p>
            <ul className="space-y-2 text-black/80 text-[15px]">
              <li>— Acompañamiento en sala durante las primeras semanas.</li>
              <li>— Incorporación de los videos nuevos al catálogo.</li>
              <li>— Evaluación de nuevas modalidades junto al equipo.</li>
            </ul>
          </div>
        </div>
      </ContentBox>
    </>
  )
}
