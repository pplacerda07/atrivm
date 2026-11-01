// Gera src/app/projetos/acoes/projetos.ts a partir do JSON ja conferido.
// Gerado em vez de digitado: sao 51 registros com protocolo, valor e URL,
// e a verificacao do parse so vale se ninguem retranscrever no meio do caminho.
const fs = require('fs');

const doc = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const saida = process.argv[3];

const TIPO_CURTO = {
  'Projeto de Pesquisa': ['Pesquisa', 'pesquisa-extensao'],
  'Projeto de Extensão': ['Extensão', 'pesquisa-extensao'],
  'PIBIC (Programa Institucional de Bolsas de Iniciação Científica)': ['PIBIC', 'bolsas'],
  'PIBIC-EM (Programa Institucional de Bolsas de Iniciação Científica no Ensino Médio)': ['PIBIC-EM', 'bolsas'],
  'PIBITI (Programa Institucional de Bolsas de Iniciação em Desenvolvimento Tecnológico e Inovação)': ['PIBITI', 'bolsas'],
  'PIBEXT (Programa Institucional de Bolsas de Extensão)': ['PIBEXT', 'bolsas'],
  'Monitoria (Programa Institucional de Monitoria de Ensino - PIM)': ['Monitoria', 'bolsas'],
  'Projeto de Ensino de Graduação': ['Ensino', 'eventos-cursos'],
  'Evento de Extensão': ['Evento', 'eventos-cursos'],
  'Curso de Extensão': ['Curso', 'eventos-cursos'],
  'Participação em Programa Institucional de Extensão': ['Programa', 'eventos-cursos'],
  'Prêmio / Certificação': ['Certificação', 'premios'],
  'Publicação (E-book – Editora UFMS)': ['Publicação', 'premios'],
  'Prêmio Produção Historiográfica (Sociedade Numismática Brasileira)': ['Prêmio', 'premios'],
};

const situacaoNorm = (s) => {
  if (/^Em andamento/i.test(s)) return 'andamento';
  if (/^(Finalizado|Concluído)/i.test(s)) return 'concluido';
  return 'outro';
};

// Agencias citadas no campo Fomento. Ordem importa: "Editora UFMS" antes de "UFMS".
const AGENCIAS = [
  [/Editora UFMS/i, 'Editora UFMS'],
  [/CNPq|CNPQ/, 'CNPq'],
  [/Fundect/i, 'Fundect-MS'],
  [/CAPES/i, 'CAPES'],
  [/UFMS/, 'UFMS'],
];

const extrairAgencias = (fomento) => {
  if (!fomento || /^Sem fomento/i.test(fomento)) return [];
  const achadas = [];
  for (const [re, nome] of AGENCIAS) if (re.test(fomento) && !achadas.includes(nome)) achadas.push(nome);
  return achadas;
};

// Valor total do registro: prioriza o que vem depois de "=", senao o unico R$ presente.
const extrairValor = (fomento) => {
  if (!fomento) return null;
  const depoisIgual = [...fomento.matchAll(/=\s*(R\$\s*[\d.]+,\d{2})/g)].map((m) => m[1]);
  if (depoisIgual.length) return depoisIgual[depoisIgual.length - 1].replace(/\s+/g, ' ');
  const todos = [...fomento.matchAll(/R\$\s*[\d.]+,\d{2}/g)].map((m) => m[0].replace(/\s+/g, ' '));
  if (todos.length === 1) return todos[0];
  return null;
};

const listar = (v) =>
  !v
    ? []
    : v
        .split(';')
        .map((x) => x.trim().replace(/[;,]$/, '').trim())
        .filter(Boolean);

const ROTULOS_LINK = {
  Link: 'Boletim Oficial',
  'Link do fomento': 'Edital / fomento',
  'Link do resultado': 'Resultado',
  'Link de divulgação': 'Divulgação',
  'Link do texto': 'Texto integral',
  'Seleção institucional UFMS': 'Seleção UFMS',
};

const CAMPOS_EXTRA = ['Apoio', 'Iniciativa', 'ODS', 'Público beneficiado', 'Obra premiada', 'Coautores', 'Período avaliado'];

const slug = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);

const registros = doc.map((r, i) => {
  const c = r.campos;
  const [tipoCurto, grupo] = TIPO_CURTO[r.tipo] || ['Outro', 'premios'];
  const protocolo = c['Protocolo'] || null;
  const fomento = c['Fomento'] || null;

  // Bolsistas de Ensino Medio, nominais, com a agencia que o documento informa.
  // Publicados mediante autorizacao da coordenacao; os mesmos nomes constam das
  // portarias do Boletim Oficial da UFMS ja linkadas em cada registro.
  const bolsistasEM = [
    ...listar(c['Bolsista do Ensino Médio']).map((nome) => ({ nome, fomento: null })),
    ...listar(c['Bolsistas do Ensino Médio (CNPq)']).map((nome) => ({ nome, fomento: 'CNPq' })),
    ...listar(c['Bolsistas do Ensino Médio (UFMS)']).map((nome) => ({ nome, fomento: 'UFMS' })),
  ];

  const bolsistas = [...listar(c['Discente']), ...listar(c['Bolsista'])];

  const equipe = [
    ...listar(c['Discentes (equipe)']),
    ...listar(c['Discente (equipe)']),
    ...listar(c['Discentes (equipe UFMS)']),
    ...listar(c['Discentes']),
    ...listar(c['Discentes (PIBEXT)']),
    ...listar(c['Discentes (PIVEXT)']),
  ];

  const links = [];
  for (const [campo, rotulo] of Object.entries(ROTULOS_LINK)) {
    if (!c[campo]) continue;
    for (const url of c[campo].split(/\s+/)) if (/^https?:\/\//.test(url)) links.push({ label: rotulo, url });
  }

  const extras = CAMPOS_EXTRA.filter((k) => c[k]).map((k) => ({ label: k, valor: c[k] }));

  return {
    id: protocolo ? `${protocolo}-${i}` : slug(r.titulo),
    origem: 'doc',
    grupo,
    tipo: tipoCurto,
    tipoCompleto: r.tipo,
    titulo: r.titulo,
    protocolo,
    periodo: c['Período'] || c['Período avaliado'] || '',
    situacao: situacaoNorm(c['Situação']),
    situacaoTexto: c['Situação'],
    coordenacao: c['Coordenadores'] || null,
    fomento,
    agencias: extrairAgencias(fomento),
    valor: extrairValor(fomento),
    bolsistas,
    bolsistasEM,
    equipe,
    parcerias: [...listar(c['Parcerias']), ...listar(c['Parceria'])],
    vinculadoA: c['Projeto de pesquisa vinculado'] || null,
    links,
    extras,
  };
});

const ts = `// GERADO a partir do .docx "Projetos_Carlos_Eduardo_da_Costa_Campos.docx"
// enviado pela coordenacao. Nao editar a mao: regerar a partir do documento.
//
// Os bolsistas de Ensino Medio sao publicados nominalmente mediante
// autorizacao da coordenacao. Os mesmos nomes constam das portarias do
// Boletim Oficial da UFMS linkadas em cada registro.

export type Situacao = "andamento" | "concluido" | "outro";
export type Grupo = "pesquisa-extensao" | "bolsas" | "eventos-cursos" | "premios";

export type Registro = {
  id: string;
  origem: "doc" | "site";
  grupo: Grupo;
  tipo: string;
  tipoCompleto: string;
  titulo: string;
  protocolo: string | null;
  periodo: string;
  situacao: Situacao;
  situacaoTexto: string;
  coordenacao: string | null;
  fomento: string | null;
  agencias: string[];
  valor: string | null;
  bolsistas: string[];
  bolsistasEM: { nome: string; fomento: string | null }[];
  equipe: string[];
  parcerias: string[];
  vinculadoA: string | null;
  links: { label: string; url: string }[];
  extras: { label: string; valor: string }[];
};

export const registrosDoc: Registro[] = ${JSON.stringify(registros, null, 2)};
`;

fs.writeFileSync(saida, ts);

const porGrupo = {};
registros.forEach((r) => (porGrupo[r.grupo] = (porGrupo[r.grupo] || 0) + 1));
console.log(
  JSON.stringify(
    {
      total: registros.length,
      porGrupo,
      comValor: registros.filter((r) => r.valor).length,
      semProtocolo: registros.filter((r) => !r.protocolo).length,
      idsDuplicados: registros.map((r) => r.id).filter((x, i, a) => a.indexOf(x) !== i),
      registrosComBolsistaEM: registros.filter((r) => r.bolsistasEM.length > 0).map((r) => `${r.protocolo} (${r.bolsistasEM.length})`),
      nomesEMPublicados: registros.reduce((s, r) => s + r.bolsistasEM.length, 0),
      totalLinks: registros.reduce((s, r) => s + r.links.length, 0),
      andamento: registros.filter((r) => r.situacao === 'andamento').length,
    },
    null,
    2
  )
);
