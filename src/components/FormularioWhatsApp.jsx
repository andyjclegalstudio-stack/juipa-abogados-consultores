import { useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import { PRACTICE_AREAS, waLink } from '../data/site';

const OTRO = 'Otro / no estoy seguro';

// Formulario que no envía nada a ningún servidor: arma el mensaje y abre WhatsApp.
// La versión «rapida» va en la portada (tres campos); la completa, en Contacto.
export default function FormularioWhatsApp({ rapida = false, className = '' }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    area: PRACTICE_AREAS[0].title,
    message: '',
  });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const id = rapida ? 'fr' : 'fc';

  const onSubmit = (e) => {
    e.preventDefault();
    const text =
      `Hola, les escribe ${form.name}.\n` +
      (form.phone ? `Teléfono: ${form.phone}\n` : '') +
      `Materia: ${form.area}\n\n` +
      (form.message || 'Quisiera agendar una consulta.');
    window.open(waLink(text), '_blank', 'noopener,noreferrer');
  };

  const etiqueta = 'text-[0.7rem] uppercase tracking-[0.22em] text-muted';

  const materia = (
    <label className="block" htmlFor={`${id}-area`}>
      <span className={etiqueta}>Materia</span>
      <select id={`${id}-area`} value={form.area} onChange={set('area')} className="field cursor-pointer">
        {PRACTICE_AREAS.map((a) => (
          <option key={a.id} value={a.title} className="bg-card text-ink">
            {a.title}
          </option>
        ))}
        <option value={OTRO} className="bg-card text-ink">
          {OTRO}
        </option>
      </select>
    </label>
  );

  const resumen = (
    <label className="block" htmlFor={`${id}-msg`}>
      <span className={etiqueta}>{rapida ? '¿Qué ocurrió?' : 'Resumen del caso'}</span>
      <textarea
        id={`${id}-msg`}
        rows={rapida ? 3 : 4}
        value={form.message}
        onChange={set('message')}
        placeholder="¿Recibió alguna notificación o tiene algún plazo?"
        className="field resize-none"
      />
    </label>
  );

  const nombre = (
    <label className="block" htmlFor={`${id}-name`}>
      <span className={etiqueta}>Nombre</span>
      <input
        id={`${id}-name`}
        required
        value={form.name}
        onChange={set('name')}
        autoComplete="name"
        placeholder="Nombre y apellido"
        className="field"
      />
    </label>
  );

  return (
    <form onSubmit={onSubmit} className={`border border-line bg-card text-ink ${className}`}>
      {rapida ? (
        <div className="space-y-6">
          {materia}
          {resumen}
          {nombre}
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid gap-8 sm:grid-cols-2">
            {nombre}
            <label className="block" htmlFor={`${id}-tel`}>
              <span className={etiqueta}>Teléfono</span>
              <input
                id={`${id}-tel`}
                type="tel"
                value={form.phone}
                onChange={set('phone')}
                autoComplete="tel"
                placeholder="999 999 999"
                className="field"
              />
            </label>
          </div>
          {materia}
          {resumen}
        </div>
      )}

      <button type="submit" className={`btn-primary group w-full ${rapida ? 'mt-8' : 'mt-10'}`}>
        Enviar por WhatsApp
        <ArrowRight size={16} strokeWidth={1.5} className="transition-transform group-hover:translate-x-0.5" />
      </button>
      <p className="mt-4 flex items-start justify-center gap-2 text-center text-[0.76rem] leading-relaxed text-muted">
        <Lock size={12} strokeWidth={1.6} className="mt-[0.2em] shrink-0" />
        <span>
          Se abrirá WhatsApp con su mensaje listo. Esta página no guarda sus datos y lo que nos cuente
          queda bajo secreto profesional.
        </span>
      </p>
    </form>
  );
}
