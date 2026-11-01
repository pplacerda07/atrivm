import type { MetadataRoute } from "next";
import { SITE_URL } from "./site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Painel administrativo: nao linkado no site e sem autenticacao.
      disallow: "/entrar",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
