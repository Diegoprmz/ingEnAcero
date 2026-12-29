export const negocio = {
  nombre: "Ingeniería en Acero Inoxidable",
  descripcion:
    "Fabricamos e instalamos muebles y equipos de acero inoxidable a la medida para restaurantes, clínicas, comercios y hogares. Medición gratis en CDMX y área metropolitana.",
  telefono: "+52 55 1448 7015",
  whatsapp: "525514487015",
  correo: "dirvana_30@hotmail.com",
  direccion: "Av. Camino a Las Minas, Mz. 1 Lt. 2, Col. Xalpa, Iztapalapa",
  // PENDIENTE: confirmar los días de atención.
  horario: "8:00 a 16:00",
} as const;

export const enlaces = [
  { href: "/", texto: "Inicio" },
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/catalogo", texto: "Catálogo" },
  { href: "/galeria", texto: "Galería" },
  { href: "/contacto", texto: "Contacto" },
] as const;

export const urlTelefono = `tel:+${negocio.whatsapp}`;
export const urlCorreo = `mailto:${negocio.correo}`;
export const urlMapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${negocio.direccion}, Ciudad de México`,
)}`;

export function urlWhatsApp(mensaje?: string) {
  const base = `https://wa.me/${negocio.whatsapp}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}

const dominio = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
const urlVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Solo se permite indexar cuando ya hay un dominio definitivo. */
export const indexable = Boolean(dominio);
export const urlSitio =
  dominio || (urlVercel ? `https://${urlVercel}` : "http://localhost:3000");
