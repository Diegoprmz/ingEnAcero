import type { MetadataRoute } from "next";
import { urlSitio } from "@/lib/negocio";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/nosotros", "/catalogo", "/contacto"].map((ruta) => ({ url: `${urlSitio}${ruta}` }));
}
