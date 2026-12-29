import type { MetadataRoute } from "next";
import { urlSitio } from "@/lib/negocio";

// El bloqueo previo al dominio va por meta robots (layout.tsx): si se prohibiera
// el rastreo aquí, los buscadores no podrían leer ese noindex.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${urlSitio}/sitemap.xml` };
}
