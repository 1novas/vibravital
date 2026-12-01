import { useState } from "react";

const items = [
  { q: "Después del ictus pensé que no volvería a caminar sola. Aquí me han devuelto la confianza.", a: "Carmen, 67 años · paciente neurológica" },
  { q: "Durante la quimioterapia el ejercicio me ayudó a tener energía para mi día a día. Me sentí cuidada en todo momento.", a: "Lucía, 52 años · paciente oncológica" },
  { q: "Mi padre tiene Parkinson. Nos ayudaron con el transporte y nos explican cada avance. Es un alivio para toda la familia.", a: "Javier · hijo de paciente" },
  { q: "Recibo informes claros y periódicos de mis pacientes derivados. La coordinación es excelente.", a: "Dra. Martín · neuróloga" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = items[i]!;
  const go = (d: number) => setI((i + d + items.length) % items.length);
  const btn = "inline-flex min-h-14 min-w-14 items-center justify-center rounded-2xl border-2 border-primary bg-card px-5 text-lg font-bold text-primary hover:bg-accent";
  return (
    <section aria-roledescription="carrusel" aria-label="Opiniones" className="mx-auto max-w-6xl px-5">
      <h2 className="mb-8 text-3xl font-bold md:text-4xl">Lo que dicen de nosotros</h2>
      <div className="rounded-3xl bg-secondary p-8 md:p-14">
        <blockquote aria-live="polite" className="min-h-48">
          <p className="text-2xl leading-relaxed text-secondary-foreground md:text-3xl">“{t.q}”</p>
          <footer className="mt-6 text-lg font-bold">{t.a}</footer>
        </blockquote>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex gap-3" role="group" aria-label="Elegir opinión">
            {items.map((_, n) => (
              <button key={n} type="button" onClick={() => setI(n)} aria-label={`Opinión ${n + 1} de ${items.length}`} aria-current={n === i}
                className={`size-11 rounded-full border-2 border-primary ${n === i ? "bg-primary" : "bg-card"}`} />
            ))}
          </div>
          <div className="flex gap-4">
            <button type="button" onClick={() => go(-1)} className={btn}>← Anterior</button>
            <button type="button" onClick={() => go(1)} className={btn}>Siguiente →</button>
          </div>
        </div>
      </div>
    </section>
  );
}
