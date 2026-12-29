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
- `src/lib/catalogo.ts`: categorías y productos. Para ponerle foto a un producto, guarda la imagen en `public/fotos/` y agrega `foto: "/fotos/archivo.jpg"`.
- `src/app/`: textos de cada página.

## Formulario

No guarda datos ni usa servidor: arma el mensaje y abre WhatsApp para que la persona lo envíe.

## Publicación

Define `NEXT_PUBLIC_SITE_URL` con el dominio final. Mientras no exista, el sitio lleva `noindex` para que los buscadores no publiquen una versión sin terminar.
