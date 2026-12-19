import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import FormularioWhatsApp from './FormularioWhatsApp';
import Reveal from './Reveal';
import { SITE, waLink } from '../data/site';

export default function Contacto() {
  const info = [
    {
      icon: Phone,
      label: 'WhatsApp / Teléfono',
      value: SITE.phoneDisplay,
      href: waLink('Hola, quisiera realizar una consulta legal.'),
    },
    // El correo solo aparece cuando el estudio tenga uno oficial (SITE.email).
    ...(SITE.email
      ? [{ icon: Mail, label: 'Correo', value: SITE.email, href: `mailto:${SITE.email}` }]
      : []),
    { icon: MapPin, label: 'Sede', value: SITE.address },
    { icon: Clock, label: 'Horario', value: SITE.hours },
  ];

  return (
    <section id="contacto" className="scroll-mt-20 border-b border-line bg-paper-2">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:gap-16 sm:py-24 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">05 — Contacto</p>
            <h2 className="mt-6 text-4xl font-light leading-[1.1] text-ink sm:text-5xl">
              Cuéntenos <em className="italic">su caso.</em>
            </h2>
            <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-ink-2">
              Complete el formulario y se abrirá WhatsApp con su mensaje listo para enviar. Nada se
              guarda en esta página. Le responderá directamente uno de nuestros abogados.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <dl className="mt-12 divide-y divide-line border-y border-line">
              {info.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-5 py-5">
                  <Icon size={18} strokeWidth={1.4} className="mt-0.5 shrink-0 text-accent" />
                  <div>
                    <dt className="text-[0.7rem] uppercase tracking-[0.24em] text-muted">{label}</dt>
                    <dd className="mt-1 text-[0.98rem] text-ink">
                      {href ? (
                        <a href={href} className="link-underline">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <FormularioWhatsApp className="p-7 sm:p-10" />
        </Reveal>
      </div>
    </section>
  );
}
