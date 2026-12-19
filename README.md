# Legisvalia · Abogados & Consultores

Sitio web del estudio jurídico **Legisvalia** (antes Juipa & Asociados). La marca sigue la guía oficial de diciembre de 2026: «Legisvalia» en una sola palabra, sin tilde, con la bajada «Abogados & Consultores».

## Áreas de práctica
- Derecho Penal y Procesal Penal
- Derecho Policial
- Derecho Constitucional
- Derecho Sancionador y Disciplinario
- Derecho Civil y Procesal Civil
- Derecho Laboral
- Litigación Oral

## Stack
- React 19 + Vite
- Tailwind CSS v4 (tema día/noche con variables CSS)
- Motion (animaciones discretas, respeta "reducir movimiento")
- Fuentes autoalojadas: Fraunces (serif) e Inter (sans)
- Lucide (iconos)

## Editar contenidos
Todo el texto, teléfonos y áreas están en `src/data/site.js`.
Si el estudio tiene un correo oficial, se escribe en `email` y aparece solo en Contacto.

## Desarrollo
```bash
npm install
npm run dev
```

Cada `git push` a `main` vuelve a desplegar en Vercel automáticamente.
