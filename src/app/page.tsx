import type { ReactNode } from "react";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ChevronDown } from "lucide-react";
import Logo from "@/components/ui/Logo";

export const runtime = "edge";

// Comisiones 1K1 de primer año, primer cuatrimestre (db/seed_reales_final.sql).
// `short` se muestra en pantallas angostas cuando el nombre no entra en la columna.
const EXAMPLE_DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie"];
const EXAMPLE_CLASSES: { name: string; short?: string; day: number; start: string; end: string }[] = [
  { name: "Análisis I", day: 0, start: "08:00", end: "10:25" },
  { name: "Álgebra", day: 0, start: "10:25", end: "12:50" },
  { name: "Inglés I", day: 0, start: "13:15", end: "14:45" },
  { name: "Análisis I", day: 1, start: "08:00", end: "09:30" },
  { name: "Física I", day: 1, start: "09:40", end: "11:10" },
  { name: "Algoritmos", short: "AED", day: 1, start: "11:20", end: "14:00" },
  { name: "Algoritmos", short: "AED", day: 2, start: "08:00", end: "09:30" },
  { name: "Física I", day: 2, start: "09:40", end: "12:05" },
  { name: "Álgebra", day: 2, start: "12:05", end: "14:00" },
  { name: "Lógica", day: 3, start: "08:00", end: "10:25" },
  { name: "Sistemas y Procesos", short: "SPN", day: 3, start: "10:25", end: "12:50" },
  { name: "Sistemas y Procesos", short: "SPN", day: 4, start: "08:00", end: "10:25" },
  { name: "Lógica", day: 4, start: "10:25", end: "12:50" },
];
const FIRST_HOUR = 8;
const LAST_HOUR = 15;
// Columna de horas + cinco días. La comparten el encabezado y el cuerpo de la grilla.
const WEEK_COLUMNS = "grid-cols-[2.75rem_repeat(5,minmax(0,1fr))]";

const FEATURES: { title: string; text: ReactNode }[] = [
  {
    title: "Armar el horario",
    text: "Elegís una comisión por materia y te avisa si se superpone con otra que ya tenés.",
  },
  {
    title: "Ver las correlativas",
    text: (
      <>
        El plan entero como grafo: qué necesitás para cursar cada materia y qué te habilita aprobarla.{" "}
        <Link href="/plan" className="font-medium text-accent underline underline-offset-4 hover:no-underline">
          Probalo sin cuenta
        </Link>
      </>
    ),
  },
  {
    title: "Seguir tu avance",
    text: "Marcás las materias aprobadas y regulares y ves cuánto te falta, incluidos los créditos de electivas por nivel.",
  },
  {
    title: "Compartir con compañeros",
    text: "Generás un QR para que otra persona vea tu horario y tu situación. Vos ves los de quienes te compartieron el suyo.",
  },
  {
    title: "Exportar tu grilla",
    text: "La bajás en PNG, JPG o PDF para tenerla en el celular.",
  },
];

const FAQ = [
  {
    question: "¿Es oficial de la UTN?",
    answer: "No. Es un proyecto de estudiantes y no reemplaza a Autogestión ni a la información oficial de la FRC.",
  },
  {
    question: "¿Necesito la contraseña de Autogestión?",
    answer: "No te la pedimos. Entrás con tu cuenta de Google y cargás vos tus materias y tu situación.",
  },
  {
    question: "¿Qué carrera y plan cubre?",
    answer: "Ingeniería en Sistemas de Información, plan 2023. Por ahora no hay otras carreras ni planes.",
  },
  {
    question: "¿De dónde salen los horarios?",
    answer:
      "De la publicación oficial de comisiones de la FRC. Pueden cambiar durante el cuatrimestre, así que confirmá aulas y horarios en Autogestión.",
  },
  {
    question: "¿Cuesta algo?",
    answer: "No, es gratis.",
  },
];

export default async function Home() {
  const cookieStore = await cookies();
  if (cookieStore.get("session_token")?.value) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:text-sm"
      >
        Saltar al contenido
      </a>

      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
          <Link href="/" className="rounded-md">
            <Logo size="md" showText />
          </Link>
          {/* Botones más compactos que los del contenido para que entren junto al logo en 375px. */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/plan"
              className="inline-flex h-10 items-center rounded-md px-3 text-sm font-medium text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
            >
              Ver el plan
            </Link>
            <a
              href="/api/auth/google"
              className="inline-flex h-10 items-center rounded-md border border-line-strong px-3 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
            >
              Ingresar
            </a>
          </nav>
        </div>
      </header>

      <main id="contenido" className="flex-1">
        <section className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-12 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-fg sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              Armá tu horario de la FRC sin que se te pisen las materias
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-lg text-fg-muted">
              Elegís una comisión por materia, ves tu semana completa y sabés qué podés cursar según tus correlativas.
              Para Ingeniería en Sistemas, plan 2023.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <GoogleSignIn />
              <Link
                href="/plan"
                className="inline-flex h-11 items-center justify-center rounded-md border border-line-strong bg-surface px-5 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
              >
                Ver el plan sin cuenta
              </Link>
            </div>
            <p className="mt-4 text-sm text-fg-muted">
              Entrás con tu cuenta de Google. No te pedimos la contraseña de Autogestión.
            </p>
          </div>

          <ExampleWeek />
        </section>

        <Section id="que-podes-hacer" title="Qué podés hacer">
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="border-t border-line py-5">
                <dt className="font-semibold text-fg">{feature.title}</dt>
                <dd className="mt-1.5 text-pretty text-fg-muted">{feature.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="preguntas" title="Preguntas frecuentes">
          <div className="divide-y divide-line border-y border-line">
            {FAQ.map((item) => (
              <details key={item.question} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium text-fg [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown
                    aria-hidden
                    className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-150 group-open:rotate-180"
                  />
                </summary>
                <p className="max-w-prose pb-4 text-fg-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </Section>

        <section className="border-t border-line bg-surface">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-fg">Empezá con tu cuenta de Google</h2>
              <p className="mt-2 text-fg-muted">Cargás lo que ya aprobaste y elegís tus comisiones.</p>
            </div>
            <GoogleSignIn />
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-6 text-sm text-fg-muted sm:px-8">
          Horarios FRC. Proyecto de estudiantes, no es un sistema oficial de la UTN.
        </p>
      </footer>
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:py-24">
        <h2 id={id} className="text-2xl font-semibold tracking-tight text-fg">
          {title}
        </h2>
        <div className="mt-8 lg:mt-0">{children}</div>
      </div>
    </section>
  );
}

function GoogleSignIn() {
  return (
    <a
      href="/api/auth/google"
      className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-on-accent transition-colors hover:bg-accent/90"
    >
      <svg aria-hidden className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
      Continuar con Google
    </a>
  );
}

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

// Posición vertical (en %) de una hora dentro de la grilla de ejemplo.
const toPercent = (minutes: number) =>
  ((minutes - FIRST_HOUR * 60) / ((LAST_HOUR - FIRST_HOUR) * 60)) * 100;

function ExampleWeek() {
  const hours = Array.from({ length: LAST_HOUR - FIRST_HOUR }, (_, i) => FIRST_HOUR + i);

  return (
    <figure>
      <div className="overflow-hidden rounded-lg border border-line bg-surface">
        <div className={`grid ${WEEK_COLUMNS} border-b border-line`}>
          <span />
          {EXAMPLE_DAYS.map((day) => (
            <span key={day} className="border-l border-line py-2 text-center text-xs font-medium text-fg-muted">
              {day}
            </span>
          ))}
        </div>

        <div className={`relative grid h-[26rem] ${WEEK_COLUMNS} sm:h-[30rem]`}>
          {hours.map((hour) => (
            <div
              key={hour}
              aria-hidden
              className="pointer-events-none absolute inset-x-0 border-t border-line"
              style={{ top: `${toPercent(hour * 60)}%` }}
            />
          ))}

          <div className="relative">
            {hours.map((hour) => (
              <span
                key={hour}
                className="absolute inset-x-0 pt-0.5 text-center text-xs tabular-nums text-fg-muted"
                style={{ top: `${toPercent(hour * 60)}%` }}
              >
                {String(hour).padStart(2, "0")}
              </span>
            ))}
          </div>

          {EXAMPLE_DAYS.map((day, dayIndex) => (
            <div key={day} className="relative border-l border-line">
              {EXAMPLE_CLASSES.filter((block) => block.day === dayIndex).map((block) => {
                const start = toMinutes(block.start);
                const end = toMinutes(block.end);
                return (
                  <div
                    key={block.start}
                    className="absolute inset-x-0.5 overflow-hidden rounded-md border border-line-strong bg-surface-2 px-1 py-1 sm:px-1.5"
                    // 2px menos de alto para que las clases seguidas no se toquen.
                    style={{ top: `${toPercent(start)}%`, height: `calc(${toPercent(end) - toPercent(start)}% - 2px)` }}
                  >
                    <p className="text-xs font-medium leading-tight text-fg">
                      <span className="sm:hidden">{block.short ?? block.name}</span>
                      <span className="hidden sm:inline">{block.name}</span>
                    </p>
                    <p className="mt-0.5 hidden text-xs tabular-nums text-fg-muted sm:block">
                      {block.start}–{block.end}
                    </p>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-fg-muted">
        Ejemplo: las comisiones 1K1 de primer año, primer cuatrimestre.
      </figcaption>
    </figure>
  );
}
