import { ArrowUpRight, Check, Phone } from 'lucide-react';
import Reveal from './Reveal';
import FormularioWhatsApp from './FormularioWhatsApp';
import { GARANTIAS, SITE, waLink } from '../data/site';

// Portada oscura a todo el ancho, con titular serif grande (al estilo de los grandes
// estudios) y los canales de contacto a la vista desde el primer segundo.
// No lleva fotografías de banco: si el estudio aporta fotos reales del equipo,
// pueden ir de fondo en esta misma sección.
export default function Hero() {
  return (
    <section id="inicio" className="bg-hero text-on-hero">

      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-28 sm:pt-32 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-24 lg:pt-44">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.28em] text-brass">
              Estudio jurídico · {SITE.city}
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-6 text-[2.75rem] font-light leading-[1.04] sm:text-6xl lg:text-[4.6rem]">
              Defendemos tu <em className="font-normal italic text-brass">libertad</em>,{' '}
              <br className="hidden sm:block" />
              tus derechos y tus intereses.
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-on-hero-2">
              Somos un estudio fundado por la familia Juipa. Llevamos casos penales, policiales,
              disciplinarios, constitucionales, civiles y laborales con trato directo. El abogado que
              estudia el expediente es el mismo que da la cara en cada audiencia.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink('Hola, quisiera realizar una consulta legal.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group"
              >
                Escribir por WhatsApp
                <ArrowUpRight size={16} strokeWidth={1.5} className="transition-transform group-hover:-translate-y-0.5" />
              </a>
              <a
                href={`tel:${SITE.phoneHref}`}
                className="inline-flex items-center justify-center gap-2 border border-on-hero/30 px-5 py-3 text-[0.9rem] font-medium text-on-hero transition-colors hover:border-on-hero"
              >
                <Phone size={15} strokeWidth={1.6} />
                Llamar al {SITE.phoneDisplay}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <ul className="mt-10 grid gap-3 border-t border-on-hero/15 pt-7 text-[0.88rem] text-on-hero-2 sm:grid-cols-3 sm:gap-6">
              {GARANTIAS.map((g) => (
                <li key={g} className="flex gap-2.5 leading-snug">
                  <Check size={15} strokeWidth={1.8} className="mt-[0.15em] shrink-0 text-brass" />
                  {g}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-5 lg:pl-6">
          <div className="bg-card p-7 text-ink shadow-2xl shadow-black/30 sm:p-8">
            <p className="font-serif text-[1.6rem] font-light leading-tight">
              Cuéntenos <em className="italic text-accent">qué pasó.</em>
            </p>
            <p className="mt-2 text-[0.9rem] text-ink-2">
              Un abogado del estudio revisa su mensaje y le responde por WhatsApp.
            </p>
            <FormularioWhatsApp rapida className="mt-6 !border-0 !bg-transparent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
