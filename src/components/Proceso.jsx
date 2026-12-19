import Reveal from './Reveal';
import { STEPS } from '../data/site';

export default function Proceso() {
  return (
    <section id="proceso" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24 lg:py-32">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">03 — Cómo trabajamos</p>
          <h2 className="mt-6 text-4xl font-light leading-[1.1] text-ink sm:text-5xl">
            Claridad desde <em className="italic">la primera reunión.</em>
          </h2>
        </Reveal>

        <ol className="mt-10 sm:mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="bg-paper">
              <Reveal
                delay={i * 0.07}
                className="grid h-full grid-cols-[3.25rem_1fr] gap-x-4 p-6 sm:flex sm:flex-col sm:p-8"
              >
                <span className="font-serif text-4xl font-extralight italic leading-none text-accent sm:text-5xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-xl font-normal text-ink sm:mt-8 sm:text-2xl">{s.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2 sm:mt-3">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
