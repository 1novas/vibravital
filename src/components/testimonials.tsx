import { useEffect, useState } from "react";

const items = [
  { q: "Después del ictus pensé que no volvería a caminar sola. Aquí me han devuelto la confianza.", n: "Carmen", r: "67 años · paciente neurológica" },
  { q: "Durante la quimioterapia el ejercicio me ayudó a tener energía para mi día a día. Me sentí cuidada en todo momento.", n: "Lucía", r: "52 años · paciente oncológica" },
  { q: "Mi padre tiene Parkinson. Nos ayudaron con el transporte y nos explican cada avance. Es un alivio para toda la familia.", n: "Javier", r: "hijo de paciente" },
  { q: "Recibo informes claros y periódicos de mis pacientes derivados. La coordinación es excelente.", n: "Dra. Martín", r: "neuróloga" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setI((x) => (x + 1) % items.length), 8000);
    return () => clearInterval(id);
  }, [playing]);

  const pick = (n: number) => { setPlaying(false); setI((n + items.length) % items.length); };
  const btn = "inline-flex min-h-14 min-w-14 items-center justify-center rounded-2xl border-2 border-primary bg-card px-5 text-lg font-bold text-primary hover:bg-accent";

  return (
    <section aria-roledescription="carrusel" aria-label="Opiniones" className="mx-auto max-w-6xl px-5">
      <p className="text-lg font-bold text-primary">La voz de nuestra comunidad</p>
      <h2 className="mb-10 mt-2 text-3xl font-bold md:text-4xl">Lo que dicen de nosotros</h2>
      <div className="relative overflow-hidden rounded-[2rem] bg-primary p-1">
        <div className="rounded-[1.8rem] bg-card p-8 md:p-14">
          <div className="overflow-hidden">
            <ul className="flex motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
              {items.map((t, n) => (
                <li key={t.n} aria-hidden={n !== i} className="w-full shrink-0 px-1">
                  <figure className="grid gap-8 md:grid-cols-[auto_1fr] md:items-start [&>*]:min-w-0">
                    <span aria-hidden className="text-8xl font-bold leading-none text-accent">“</span>
                    <div>
                      <p aria-label="Valoración: 5 de 5" className="text-2xl text-primary">★★★★★</p>
                      <blockquote className="mt-4 text-2xl leading-relaxed md:text-3xl">{t.q}</blockquote>
                      <figcaption className="mt-8 flex items-center gap-4">
                        <span aria-hidden className="flex size-16 shrink-0 items-center justify-center rounded-full bg-secondary text-2xl font-bold text-secondary-foreground">{t.n.replace("Dra. ", "")[0]}</span>
                        <span><span className="block text-xl font-bold">{t.n}</span><span className="block text-muted-foreground">{t.r}</span></span>
                      </figcaption>
                    </div>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3" role="group" aria-label="Elegir opinión">
              {items.map((t, n) => (
                <button key={t.n} type="button" onClick={() => pick(n)} aria-label={`Opinión ${n + 1} de ${items.length}`} aria-current={n === i}
                  className="flex min-h-11 items-center px-1">
                  <span className={`block h-3 rounded-full motion-safe:transition-all ${n === i ? "w-10 bg-primary" : "w-3 bg-border"}`} />
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <button type="button" onClick={() => setPlaying((p) => !p)} className={btn}>{playing ? "❚❚ Pausar" : "▶ Reproducir"}</button>
              <button type="button" onClick={() => pick(i - 1)} className={btn} aria-label="Opinión anterior">←</button>
              <button type="button" onClick={() => pick(i + 1)} className={btn} aria-label="Opinión siguiente">→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
