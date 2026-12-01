import type { ReactNode } from "react";

export const btnPrimary = "inline-flex min-h-16 items-center justify-center rounded-2xl bg-primary px-8 text-xl font-bold text-primary-foreground hover:bg-primary/90";
export const btnSecondary = "inline-flex min-h-16 items-center justify-center rounded-2xl border-2 border-primary bg-card px-8 text-xl font-bold text-primary hover:bg-accent";

export function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 pt-20">
      <h2 className="mb-8 text-3xl font-bold leading-tight md:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-8">
      <h3 className="mb-3 text-2xl font-bold">{title}</h3>
      <div className="text-lg text-muted-foreground">{children}</div>
    </div>
  );
}
