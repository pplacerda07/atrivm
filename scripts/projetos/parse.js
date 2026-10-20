// Parse do .docx do Prof. Carlos Eduardo em JSON estruturado.
// Deterministico de proposito: 48 registros com protocolos, valores e URLs,
// transcrever a mao (ou via modelo) convida a erro silencioso.
const fs = require('fs');

const raw = fs.readFileSync(process.argv[2], 'utf8');

// doc.txt vem numerado ("12| texto") pelo extrator anterior
const paras = raw
  .split('\n')
  .map((l) => l.replace(/^\d+\|\s?/, ''))
  .filter((l) => l.trim() && !/^PARAGRAFOS:/.test(l));

const SECOES = {
  'PROJETOS COM FOMENTO (32)': 'com-fomento',
  'PROJETOS SEM FOMENTO (14)': 'sem-fomento',
  'OUTROS REGISTROS (2)': 'outros',
};

const TIPOS = [
  'Projeto de Pesquisa',
  'PIBEXT (Programa Institucional de Bolsas de Extensão)',
  'PIBIC (Programa Institucional de Bolsas de Iniciação Científica)',
  'PIBITI (Programa Institucional de Bolsas de Iniciação em Desenvolvimento Tecnológico e Inovação)',
  'PIBIC-EM (Programa Institucional de Bolsas de Iniciação Científica no Ensino Médio)',
  'Projeto de Ensino de Graduação',
  'Monitoria (Programa Institucional de Monitoria de Ensino - PIM)',
  'Evento de Extensão',
  'Projeto de Extensão',
  'Curso de Extensão',
  'Participação em Programa Institucional de Extensão',
  'Prêmio / Certificação',
  'Publicação (E-book – Editora UFMS)',
  'Prêmio Produção Historiográfica (Sociedade Numismática Brasileira)',
];

// Rotulos de campo. Ordem importa: o mais especifico primeiro, senao
// "Link:" casa dentro de "Link do fomento:".
const CAMPOS = [
  'Projeto de pesquisa vinculado',
  'Link do fomento',
  'Link de divulgação',
  'Link do resultado',
  'Link do texto',
  'Seleção institucional UFMS',
  'Período avaliado',
  'Público beneficiado',
  'Obra premiada',
  'Coordenadores',
  'Coordenador',
  'Protocolo',
  'Período',
  'Situação',
  'Discentes (equipe UFMS)',
  'Discentes (equipe)',
  'Discente (equipe)',
  'Discentes (PIBEXT)',
  'Discentes (PIVEXT)',
  'Discentes',
  'Discente',
  'Bolsistas do Ensino Médio (CNPq)',
  'Bolsistas do Ensino Médio (UFMS)',
  'Bolsista do Ensino Médio',
  'Bolsistas',
  'Bolsista',
  'Fomento',
  'Parcerias',
  'Parceria',
  'Apoio',
  'Coautores',
  'Iniciativa',
  'ODS',
  'Link',
];

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Quebra paragrafos "grudados" (ex.: titulo+Protocolo+Período numa linha so)
const splitter = new RegExp('(?=(?:' + CAMPOS.map(escape).join('|') + ')\\s*:)', 'g');

const linhas = [];
for (const p of paras) {
  for (const pedaco of p.split(splitter)) {
    const t = pedaco.trim();
    if (t) linhas.push(t);
  }
}

const ehCampo = (l) => CAMPOS.some((c) => l.startsWith(c + ':'));

const registros = [];
let secao = null;
let tipo = null;
let atual = null;

const fechar = () => {
  if (atual) registros.push(atual);
  atual = null;
};

for (const linha of linhas) {
  if (SECOES[linha]) {
    fechar();
    secao = SECOES[linha];
    tipo = null;
    continue;
  }
  if (TIPOS.includes(linha)) {
    fechar();
    tipo = linha;
    continue;
  }
  if (/^Projetos coordenados$/.test(linha) || /^Prof\. Dr\. Carlos Eduardo/.test(linha)) continue;

  if (ehCampo(linha)) {
    if (!atual) continue; // campo orfao, sem titulo antes
    // uma linha pode trazer varios campos separados por " | "
    for (const parte of linha.split(' | ')) {
      const m = parte.match(/^([^:]+):\s*([\s\S]*)$/);
      if (!m) continue;
      const chave = m[1].trim();
      // o splitter corta antes do proximo rotulo e deixa o separador pendurado
      // ("|" na maioria das linhas, "/" num dos links do premio literario)
      let valor = m[2].replace(/^\s*[|/]\s*/, '').replace(/\s*[|]\s*$/, '').trim();
      if (/^https?:\/\//.test(valor)) valor = valor.replace(/\s+\/\s*$/, '').trim();
      if (!valor) continue;
      if (atual.campos[chave]) atual.campos[chave] += '; ' + valor;
      else atual.campos[chave] = valor;
    }
  } else {
    // linha que nao e campo nem cabecalho => titulo de um novo registro
    fechar();
    atual = { secao, tipo, titulo: linha, campos: {} };
  }
}
fechar();

// --- relatorio de sanidade ---
const porSecao = {};
for (const r of registros) porSecao[r.secao] = (porSecao[r.secao] || 0) + 1;

const semProtocolo = registros.filter((r) => !r.campos['Protocolo']);
const protocolos = registros.map((r) => r.campos['Protocolo']).filter(Boolean);
const dupes = protocolos.filter((p, i) => protocolos.indexOf(p) !== i);

const relatorio = {
  total: registros.length,
  porSecao,
  esperado: { 'com-fomento': 32, 'sem-fomento': 14, outros: 2 },
  semProtocolo: semProtocolo.map((r) => r.titulo.slice(0, 70)),
  protocolosDuplicados: [...new Set(dupes)],
  situacoes: [...new Set(registros.map((r) => r.campos['Situação']).filter(Boolean))],
  tiposVistos: [...new Set(registros.map((r) => r.tipo))],
};

fs.writeFileSync(process.argv[3], JSON.stringify(registros, null, 2));
console.log(JSON.stringify(relatorio, null, 2));
