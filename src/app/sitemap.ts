import type { MetadataRoute } from "next";
import { SITE_URL } from "./site";

// /entrar fica de fora: e painel administrativo, nao e linkado em lugar
// nenhum do site e nao deve ser indexado (ver tambem robots.ts).
const rotas: { caminho: string; prioridade: number }[] = [
  { caminho: "/", prioridade: 1 },
  { caminho: "/sobre", prioridade: 0.8 },
  { caminho: "/equipe", prioridade: 0.7 },
  { caminho: "/linhas-de-pesquisa", prioridade: 0.7 },
  { caminho: "/projetos", prioridade: 0.9 },
  { caminho: "/projetos/acoes", prioridade: 0.8 },
  { caminho: "/projetos/numismatica", prioridade: 0.8 },
  { caminho: "/projetos/animacoes", prioridade: 0.7 },
  { caminho: "/projetos/modelos-3d", prioridade: 0.7 },
  { caminho: "/projetos/podcast", prioridade: 0.6 },
  { caminho: "/projetos/um-dia-no-museu", prioridade: 0.7 },
  { caminho: "/publicacoes", prioridade: 0.9 },
  { caminho: "/eventos", prioridade: 0.9 },
  { caminho: "/encontro", prioridade: 0.6 },
  { caminho: "/sites-periodicos", prioridade: 0.5 },
  { caminho: "/contato", prioridade: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date();
  return rotas.map(({ caminho, prioridade }) => ({
    url: `${SITE_URL}${caminho}`,
    lastModified: agora,
    changeFrequency: "monthly",
    priority: prioridade,
  }));
}
