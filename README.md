# Ingeniería en Acero Inoxidable

Sitio web oficial. Next.js, TypeScript y Tailwind CSS.

## Desarrollo

```bash
npm install
npm run dev
```

Antes de subir cambios: `npm run lint`, `npm run type-check` y `npm run build`.

## Dónde se edita cada cosa

- `src/lib/negocio.ts`: teléfono, correo, dirección, horario y menú.
- `src/lib/catalogo.ts`: categorías y productos.
- `src/lib/fotos.ts`: qué foto lleva cada producto. Las imágenes están en `src/img/` y hoy son ilustrativas, hechas con IA o en 3D.
- `src/app/`: textos de cada página.

## Formulario

No guarda datos ni usa servidor: arma el mensaje y abre WhatsApp para que la persona lo envíe.

## Publicación

Define `NEXT_PUBLIC_SITE_URL` con el dominio final. Mientras no exista, el sitio lleva `noindex` para que los buscadores no publiquen una versión sin terminar.
