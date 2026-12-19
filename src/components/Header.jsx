import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, Sun, Moon, Phone } from 'lucide-react';
import { SITE, waLink } from '../data/site';
import { useTheme } from '../hooks/useTheme';

const NAV = [
  { label: 'Enfoque', href: '#enfoque', soloMovil: true },
  { label: 'Áreas de práctica', href: '#areas' },
  { label: 'Cómo trabajamos', href: '#proceso' },
  { label: 'Preguntas', href: '#preguntas' },
  { label: 'Contacto', href: '#contacto' },
];

// Logotipo horizontal del kit de marca: denominación en Fraunces, filete vertical
// y bajada en Inter con el «&» en Fraunces cursiva (burdeos, o latón sobre fondo oscuro).
// Se compone con texto para que respete el modo día/noche. En pantallas angostas
// se muestra solo la denominación, porque la bajada no se lee a ese tamaño.
export function Wordmark({ className = '', sobreOscuro = false }) {
  return (
    <a
      href="#inicio"
      className={`inline-flex shrink-0 items-center gap-4 whitespace-nowrap leading-none ${
        sobreOscuro ? 'text-on-hero' : 'text-ink'
      } ${className}`}
      aria-label={`${SITE.name} ${SITE.tagline}, ir al inicio`}
    >
      <span className="font-serif text-[1.7rem] font-normal tracking-tight">{SITE.name}</span>
      <span
        aria-hidden="true"
        className={`hidden h-7 w-px sm:block ${sobreOscuro ? 'bg-on-hero/30' : 'bg-line'}`}
      />
      <span
        className={`hidden text-[0.56rem] font-medium uppercase tracking-[0.32em] sm:inline ${
          sobreOscuro ? 'text-on-hero-2' : 'text-muted'
        }`}
      >
        Abogados{' '}
        <span
          className={`font-serif text-[0.85rem] normal-case italic tracking-normal ${
            sobreOscuro ? 'text-brass' : 'text-accent'
          }`}
        >
          &amp;
        </span>{' '}
        Consultores
      </span>
    </a>
  );
}

function ThemeButton({ theme, onToggle, sobreOscuro }) {
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`grid h-10 w-10 place-items-center rounded-full border transition-colors ${
        sobreOscuro
          ? 'border-on-hero/25 text-on-hero-2 hover:border-on-hero/60 hover:text-on-hero'
          : 'border-line text-ink-2 hover:border-ink/40 hover:text-ink'
      }`}
      aria-label={dark ? 'Cambiar a modo día' : 'Cambiar a modo noche'}
      title={dark ? 'Modo día' : 'Modo noche'}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.22 }}
          className="grid place-items-center"
        >
          {dark ? <Sun size={17} strokeWidth={1.5} /> : <Moon size={17} strokeWidth={1.5} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export default function Header() {
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  // Arriba de todo la cabecera flota sobre la portada oscura; al bajar toma el fondo papel.
  const oscuro = !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          oscuro ? 'bg-transparent' : 'border-b border-line bg-paper/95 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <Wordmark sobreOscuro={oscuro} />

          <nav
            className={`hidden items-center gap-6 whitespace-nowrap text-[0.88rem] xl:flex ${
              oscuro ? 'text-on-hero-2' : 'text-ink-2'
            }`}
            aria-label="Principal"
          >
            {NAV.filter((n) => !n.soloMovil).map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`link-underline transition-colors ${oscuro ? 'hover:text-on-hero' : 'hover:text-ink'}`}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeButton theme={theme} onToggle={toggleTheme} sobreOscuro={oscuro} />
            {/* El teléfono es la acción principal de la cabecera, como en los estudios de defensa de personas */}
            <a href={`tel:${SITE.phoneHref}`} className="btn-primary hidden whitespace-nowrap !py-2.5 sm:inline-flex">
              <Phone size={15} strokeWidth={1.6} />
              {SITE.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={`grid h-10 w-10 place-items-center xl:hidden ${oscuro ? 'text-on-hero' : 'text-ink'}`}
              aria-label="Abrir menú"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-paper xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <Wordmark />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center text-ink"
                aria-label="Cerrar menú"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col px-6 pt-4" aria-label="Móvil">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                  className="flex items-baseline gap-4 border-b border-line py-4 font-serif text-[1.7rem] font-light text-ink"
                >
                  <span className="text-sm italic text-muted">0{i + 1}</span>
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <div className="space-y-3 px-6 pb-8">
              <a
                href={waLink('Hola, quisiera agendar una consulta.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Escribir por WhatsApp
              </a>
              <a href={`tel:${SITE.phoneHref}`} className="btn-ghost w-full">
                <Phone size={15} strokeWidth={1.5} /> Llamar al {SITE.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
