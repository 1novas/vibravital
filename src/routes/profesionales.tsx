import { createFileRoute, Link } from "@tanstack/react-router";
import { btnPrimary, btnSecondary, Card, Section } from "../components/ui-kit";

export const Route = createFileRoute("/profesionales")({
  head: () => ({
    meta: [
      { title: "Profesionales sanitarios · NeuroActiva" },
      { name: "description", content: "Metodología clínica, criterios de derivación y contacto interdisciplinar para profesionales sanitarios." },
      { property: "og:title", content: "Profesionales sanitarios · NeuroActiva" },
      { property: "og:description", content: "Derivación de pacientes y metodología clínica." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Profesionales,
});

function Profesionales() {
  return (
    <>
      <section className="bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">Ejercicio terapéutico neurológico basado en la evidencia.</h1>
          <p className="mt-6 max-w-2xl text-xl text-secondary-foreground">Continuidad asistencial tras la fase hospitalaria y rehabilitadora, con objetivos funcionales medibles e informes periódicos.</p>
          <div className="mt-10 flex flex-col gap-5 sm:flex-row">
            <Link to="/solicitar" search={{ perfil: "derivacion" }} className={btnPrimary}>Derivar un paciente</Link>
            <a href="mailto:clinica@neuroactiva.es" className={btnSecondary}>Contacto clínico directo</a>
          </div>
        </div>
      </section>
      <Section title="Metodología">
        <div className="grid gap-6 md:grid-cols-3">
          <Card title="Valoración estandarizada">Escalas validadas (Berg, 10MWT, TUG, 6MWT, MDS-UPDRS III, EDSS funcional) al inicio y cada 8–12 semanas.</Card>
          <Card title="Objetivos funcionales">Metas SMART vinculadas a AVD y participación (CIF), consensuadas con paciente y familia.</Card>
          <Card title="Comunicación interdisciplinar">Informe de evolución al profesional derivante y coordinación con neurología, fisioterapia, TO y logopedia.</Card>
        </div>
      </Section>
      <Section title="Criterios de derivación">
        <div className="grid gap-6 md:grid-cols-2">
          <Card title="Perfil indicado">
            <ul className="list-disc space-y-2 pl-6">
              <li>ACV en fase subaguda o crónica</li>
              <li>Enfermedad de Parkinson (Hoehn &amp; Yahr I–IV)</li>
              <li>Esclerosis múltiple (EDSS ≤ 7)</li>
              <li>DCA, TCE y lesión medular incompleta</li>
              <li>Estabilidad clínica y hemodinámica</li>
            </ul>
          </Card>
          <Card title="Precauciones / exclusión">
            <ul className="list-disc space-y-2 pl-6">
              <li>Inestabilidad cardiovascular no controlada</li>
              <li>Fase aguda o brote activo reciente</li>
              <li>Deterioro cognitivo severo sin acompañante</li>
              <li>Contraindicación médica al ejercicio</li>
            </ul>
          </Card>
        </div>
        <Link to="/solicitar" search={{ perfil: "derivacion" }} className={`${btnPrimary} mt-12`}>Iniciar derivación</Link>
      </Section>
    </>
  );
}
