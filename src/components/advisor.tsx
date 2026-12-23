"use client";

import Link from "next/link";
import { useState } from "react";
import { advise, CROWD, SPACES, type Mode, type Space } from "@/lib/advisor";

const key = (on: boolean) =>
  `min-h-11 rounded-md px-3 text-[0.95rem] font-semibold transition-colors ${on ? "bg-ink text-white" : "bg-panel text-ink hover:bg-line"}`;

export function Advisor() {
  const [space, setSpace] = useState<Space>("iglesia");
  const [step, setStep] = useState(4);
  const [mode, setMode] = useState<Mode>("alquilar");
  const people = CROWD[step];
  const studio = space === "estudio";
  const plan = advise(space, people, mode);
  const modes: [Mode, string][] = studio
    ? [["alquilar", "Grabar con ustedes"], ["comprar", "Equipar el mío"]]
    : [["alquilar", "Alquilar"], ["comprar", "Comprar e instalar"]];

  return (
    <section aria-label="Encuentra tu sistema" className="overflow-hidden rounded-xl bg-white text-ink">
      <div className="space-y-5 p-5 sm:p-6">
        <fieldset>
          <legend className="mb-2 font-semibold">¿Dónde va a sonar?</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SPACES.map((s) => (
              <button key={s.id} type="button" aria-pressed={space === s.id} className={key(space === s.id)} onClick={() => setSpace(s.id)}>{s.label}</button>
            ))}
          </div>
        </fieldset>

        {!studio && (
          <div>
            <label htmlFor="crowd" className="flex items-baseline justify-between font-semibold">
              ¿Para cuántas personas?
              <output className="wide text-2xl tabular-nums">{people === 2000 ? "2.000 o más" : people.toLocaleString("es-CO")}</output>
            </label>
            <input id="crowd" type="range" min={0} max={CROWD.length - 1} step={1} value={step} onChange={(e) => setStep(Number(e.target.value))} aria-valuetext={`${people} personas`} className="fader mt-1" />
          </div>
        )}

        <fieldset>
          <legend className="sr-only">¿Qué prefieres?</legend>
          <div className="grid grid-cols-2 gap-2">
            {modes.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={mode === id} className={key(mode === id)} onClick={() => setMode(id)}>{label}</button>
            ))}
          </div>
        </fieldset>
      </div>

      <div aria-live="polite" className={`p-5 sm:p-6 ${studio && mode === "alquilar" ? "bg-servicios" : mode === "alquilar" ? "bg-alquiler" : "bg-equipos"}`}>
        <h2 className="text-xl">{plan.title}</h2>
        <ul className="mt-2 list-disc space-y-0.5 pl-5 text-[0.95rem]">
          {plan.items.map((i) => <li key={i}>{i}</li>)}
        </ul>
        <p className="mt-3">
          {plan.price && <strong className="wide block text-2xl">{plan.price}</strong>}
          <span className="text-sm">{plan.priceNote}</span>
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link href={plan.cta.href} className="btn bg-ink text-white hover:bg-ink-2">{plan.cta.label}</Link>
          {plan.alt && <Link href={plan.alt.href} className="link py-2 text-[0.95rem] font-semibold">{plan.alt.label}</Link>}
        </div>
      </div>
    </section>
  );
}
