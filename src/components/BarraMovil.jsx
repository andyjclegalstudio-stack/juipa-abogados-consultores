import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, Phone } from 'lucide-react';
import { SITE, waLink } from '../data/site';

// En celular, al pasar la portada, deja siempre a mano «Llamar» y «WhatsApp».
// Quien tiene un familiar detenido no debe buscar el número.
export default function BarraMovil() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-paper/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden"
        >
          <a href={`tel:${SITE.phoneHref}`} className="btn-ghost !px-3">
            <Phone size={16} strokeWidth={1.6} />
            Llamar
          </a>
          <a
            href={waLink('Hola, quisiera realizar una consulta legal.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !px-3"
          >
            <MessageCircle size={16} strokeWidth={1.6} />
            WhatsApp
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
