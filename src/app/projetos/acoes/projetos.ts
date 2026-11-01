// GERADO a partir do .docx "Projetos_Carlos_Eduardo_da_Costa_Campos.docx"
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

export const registrosDoc: Registro[] = [
  {
    "id": "YTGRE.171225-0",
    "origem": "doc",
    "grupo": "pesquisa-extensao",
    "tipo": "Pesquisa",
    "tipoCompleto": "Projeto de Pesquisa",
    "titulo": "As moedas romanas do Museu Histórico Nacional: catalogação e descrição visando a popularização científica do patrimônio numismático através das bases de dados (Parte 2)",
    "protocolo": "YTGRE.171225",
    "periodo": "janeiro de 2026 a janeiro de 2031",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "Bolsa de Produtividade em Pesquisa (PQ-2) Fundect/CNPq, Chamada Especial nº 16/2026, processo CNPq nº 312699/2026-3, outubro de 2026 a setembro de 2029 (36 × R$ 1.100,00 = R$ 39.600,00)",
    "agencias": [
      "CNPq",
      "Fundect-MS"
    ],
    "valor": "R$ 39.600,00",
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=583135"
      },
      {
        "label": "Edital / fomento",
        "url": "https://www.fundect.ms.gov.br/wp-content/uploads/2026/09/Fundect_CNPq_Bolsa_Produtividade_Estadual_Resultado_Final-1-1.pdf"
      }
    ],
    "extras": []
  },
  {
    "id": "51142.775.27653.31012025-1",
    "origem": "doc",
    "grupo": "pesquisa-extensao",
    "tipo": "Pesquisa",
    "tipoCompleto": "Projeto de Pesquisa",
    "titulo": "Digitalização do material lítico da exposição de longa duração do Museu de Arqueologia da Universidade Federal de Mato Grosso do Sul",
    "protocolo": "51142.775.27653.31012025",
    "periodo": "maio de 2026 a janeiro de 2028",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "Fundect-MS, Chamada nº 50/2024 – Humanidades MS 2024, Faixa B (R$ 90.000,00)",
    "agencias": [
      "Fundect-MS"
    ],
    "valor": "R$ 90.000,00",
    "bolsistas": [
      "Pedro Paulo Pereira Lacerda – Extensão e Inovação Tecnológica EXT-A, junho de 2026 a janeiro de 2028 (20 × R$ 700,00 = R$ 14.000,00)"
    ],
    "bolsistasEM": [],
    "equipe": [
      "Germano Torres Neto",
      "João Guilherme Vieira Poiati",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Natália de Souza Varone",
      "Robert Alexandre Gonzaga Padilha (mestrado, UEMS)"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Edital / fomento",
        "url": "https://www.fundect.ms.gov.br/wp-content/uploads/2024/11/DO11826_13_05_2025-.pdf"
      }
    ],
    "extras": []
  },
  {
    "id": "MYESL.310526-2",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBEXT",
    "tipoCompleto": "PIBEXT (Programa Institucional de Bolsas de Extensão)",
    "titulo": "Processos de Conservação Preventiva, Catalogação e Divulgação Científica da Coleção Científica de Numismática do Laboratório ATRIVM / UFMS",
    "protocolo": "MYESL.310526",
    "periodo": "2026",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "UFMS/PAEXT 2026 – bolsas R$ 2.800,00",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 2.800,00",
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Eduardo Tomazini de Andrade João"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=600581"
      }
    ],
    "extras": []
  },
  {
    "id": "NZVNB.050626-3",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBEXT",
    "tipoCompleto": "PIBEXT (Programa Institucional de Bolsas de Extensão)",
    "titulo": "Centro de Estudos Arqueológicos e Tecnológicos de Mato Grosso do Sul (CEAT-MS): ações de inovação e sustentabilidade",
    "protocolo": "NZVNB.050626",
    "periodo": "2026",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "UFMS/PAEXT 2026 – bolsas R$ 2.100,00",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 2.100,00",
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Henrique Borge Figueiró"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=600581"
      }
    ],
    "extras": []
  },
  {
    "id": "BV6SU.070825-4",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBEXT",
    "tipoCompleto": "PIBEXT (Programa Institucional de Bolsas de Extensão)",
    "titulo": "Processos de Conservação Preventiva, Catalogação e Divulgação Científica da Coleção Científica de Numismática do Laboratório ATRIVM / UFMS",
    "protocolo": "BV6SU.070825",
    "periodo": "agosto a novembro de 2025",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "UFMS/PAEXT 2025 – bolsas R$ 2.800,00 + auxílio a pesquisador extensionista R$ 1.000,00 = R$ 3.800,00",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 3.800,00",
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Cauã Martins Malafaia"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=569933"
      }
    ],
    "extras": []
  },
  {
    "id": "BKGGM.150324-5",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBEXT",
    "tipoCompleto": "PIBEXT (Programa Institucional de Bolsas de Extensão)",
    "titulo": "Análise Laboratorial e Educação Patrimonial no Laboratório de Estudos Interdisciplinares da Antiguidade - ATRIVM / UFMS",
    "protocolo": "BKGGM.150324",
    "periodo": "agosto a novembro de 2024",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "UFMS (R$ 3.500,00)",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 3.500,00",
    "bolsistas": [
      "João Guilherme Poiati"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=524533"
      }
    ],
    "extras": []
  },
  {
    "id": "PJRID.050626-6",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC",
    "tipoCompleto": "PIBIC (Programa Institucional de Bolsas de Iniciação Científica)",
    "titulo": "Identificação e sistematização dos dados sobre os Triúnvios Monetários no acervo das moedas romanas do Museu Histórico Nacional: divulgação científica e redes de colaborações políticas no Principado de Augusto (27 AEC - 14 EC)",
    "protocolo": "PJRID.050626",
    "periodo": "12 meses (2026-2027)",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "CNPq (12 × R$ 700,00 = R$ 8.400,00)",
    "agencias": [
      "CNPq"
    ],
    "valor": "R$ 8.400,00",
    "bolsistas": [
      "Alexandre Araujo Meiado de Souza"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": "As moedas romanas do Museu Histórico Nacional (Parte 2) (YTGRE.171225)",
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=603792"
      }
    ],
    "extras": []
  },
  {
    "id": "DJ2KA.060626-7",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC",
    "tipoCompleto": "PIBIC (Programa Institucional de Bolsas de Iniciação Científica)",
    "titulo": "Humanidades Digitais, Divulgação Científica e Salvaguarda Patrimonial: Sistematização da Catalogação Digital Aplicada às Moedas Gregas do Laboratório ATRIVM/UFMS",
    "protocolo": "DJ2KA.060626",
    "periodo": "12 meses (2026-2027)",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "Fundect-MS (12 × R$ 700,00 = R$ 8.400,00)",
    "agencias": [
      "Fundect-MS"
    ],
    "valor": "R$ 8.400,00",
    "bolsistas": [
      "Anna Vitória Ghizarde Barbosa"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": "Centro de Estudos Arqueológicos e Tecnológicos de Mato Grosso do Sul (CEAT-MS) (NU8YY.250326)",
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=603792"
      }
    ],
    "extras": []
  },
  {
    "id": "MMUOD.100825-8",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC",
    "tipoCompleto": "PIBIC (Programa Institucional de Bolsas de Iniciação Científica)",
    "titulo": "O acervo de numismática do Museu Histórico Nacional e as cunhagens romanas do princeps Tibério Cláudio César Augusto Germânico (41 - 54 EC): análise de dados e produção de materiais para divulgação científica e Ensino de História Antiga",
    "protocolo": "MMUOD.100825",
    "periodo": "setembro de 2025 a agosto de 2026",
    "situacao": "concluido",
    "situacaoTexto": "Concluído",
    "coordenacao": null,
    "fomento": "Fundect-MS (12 × R$ 700,00 = R$ 8.400,00)",
    "agencias": [
      "Fundect-MS"
    ],
    "valor": "R$ 8.400,00",
    "bolsistas": [
      "Natália de Souza Varone"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": "As moedas Júlio-Claudianas do Museu Histórico Nacional (NL1K0.250522)",
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=570179"
      }
    ],
    "extras": []
  },
  {
    "id": "OQ4XM.090825-9",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC",
    "tipoCompleto": "PIBIC (Programa Institucional de Bolsas de Iniciação Científica)",
    "titulo": "Pesquisa e Ensino de História Antiga da África: análises a partir da cultura material e dos discursos literários sobre a cidade afro-romana de Volubilis (I AEC - II EC)",
    "protocolo": "OQ4XM.090825",
    "periodo": "setembro de 2025 a agosto de 2026",
    "situacao": "concluido",
    "situacaoTexto": "Concluído",
    "coordenacao": null,
    "fomento": "CNPq (12 × R$ 700,00 = R$ 8.400,00)",
    "agencias": [
      "CNPq"
    ],
    "valor": "R$ 8.400,00",
    "bolsistas": [
      "João Gabriel da Silva Sanches"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": "As moedas Júlio-Claudianas do Museu Histórico Nacional (NL1K0.250522)",
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=570179"
      }
    ],
    "extras": []
  },
  {
    "id": "EEUGD.260524-10",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC",
    "tipoCompleto": "PIBIC (Programa Institucional de Bolsas de Iniciação Científica)",
    "titulo": "A província da Mauritânia e a cidade romano-africana de Volubilis (I AEC - II EC): levantamento histórico-arqueológico para a Divulgação Científica e Ensino de História Antiga da África",
    "protocolo": "EEUGD.260524",
    "periodo": "setembro de 2024 a agosto de 2025",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "CNPq (R$ 8.400,00)",
    "agencias": [
      "CNPq"
    ],
    "valor": "R$ 8.400,00",
    "bolsistas": [
      "João Gabriel da Silva Sanches"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=531613"
      }
    ],
    "extras": []
  },
  {
    "id": "GHVDB.260524-11",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC",
    "tipoCompleto": "PIBIC (Programa Institucional de Bolsas de Iniciação Científica)",
    "titulo": "Pesquisa e divulgação científica das cunhagens da deusa Hécate no contexto romano dos imperadores Severos (II - III EC): moedas, iconografia, circulação e legitimidade do poder imperial no Mediterrâneo Romano",
    "protocolo": "GHVDB.260524",
    "periodo": "setembro de 2024 a agosto de 2025",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "Fundect-MS (R$ 8.400,00)",
    "agencias": [
      "Fundect-MS"
    ],
    "valor": "R$ 8.400,00",
    "bolsistas": [
      "Germano Torres Neto"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=531613"
      }
    ],
    "extras": []
  },
  {
    "id": "U0VHX.260524-12",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC",
    "tipoCompleto": "PIBIC (Programa Institucional de Bolsas de Iniciação Científica)",
    "titulo": "O acervo de numismática do Museu Histórico Nacional e as cunhagens romanas do princeps Tibério Cláudio César Augusto Germânico (41 - 54 EC): coleta de dados e sistematização para divulgação científica",
    "protocolo": "U0VHX.260524",
    "periodo": "setembro de 2024 a agosto de 2025",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "UFMS (R$ 8.400,00)",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 8.400,00",
    "bolsistas": [
      "Natália de Souza Varone"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=531613"
      }
    ],
    "extras": []
  },
  {
    "id": "XTHV7.260524-13",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC",
    "tipoCompleto": "PIBIC (Programa Institucional de Bolsas de Iniciação Científica)",
    "titulo": "Pesquisa e Divulgação científica do acervo de numismática do Museu Histórico Nacional: um levantamento das cunhagens do princeps Nero Cláudio César Augusto Germânico (54 - 68 EC)",
    "protocolo": "XTHV7.260524",
    "periodo": "setembro de 2024 a agosto de 2025",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "UFMS (R$ 8.400,00)",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 8.400,00",
    "bolsistas": [
      "Vinícius Rotheman Felipe Ortega"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=531613"
      }
    ],
    "extras": []
  },
  {
    "id": "1MKL4.260523-14",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC",
    "tipoCompleto": "PIBIC (Programa Institucional de Bolsas de Iniciação Científica)",
    "titulo": "História e Arqueologia Digital em Estudos da Antiguidade: uma proposta de reconstrução 3d do sítio romano de Miróbriga.",
    "protocolo": "1MKL4.260523",
    "periodo": "setembro de 2023 a agosto de 2024",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "CNPq (R$ 8.400,00)",
    "agencias": [
      "CNPq"
    ],
    "valor": "R$ 8.400,00",
    "bolsistas": [
      "Miguel Ângelo Oliveira de Almeida"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=494202"
      }
    ],
    "extras": []
  },
  {
    "id": "ERB6C.260523-15",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC",
    "tipoCompleto": "PIBIC (Programa Institucional de Bolsas de Iniciação Científica)",
    "titulo": "As moedas do Imperador Tibério no Museu Histórico Nacional (14 - 37EC): fotogrametria e catalogação para o banco de dados do MHN visando a popularização científica do patrimônio numismático",
    "protocolo": "ERB6C.260523",
    "periodo": "setembro de 2023 a agosto de 2024",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "Fundect-MS (R$ 8.400,00)",
    "agencias": [
      "Fundect-MS"
    ],
    "valor": "R$ 8.400,00",
    "bolsistas": [
      "João Guilherme Vieira Poiati"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=494202"
      }
    ],
    "extras": []
  },
  {
    "id": "NBRAD.280523-16",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC",
    "tipoCompleto": "PIBIC (Programa Institucional de Bolsas de Iniciação Científica)",
    "titulo": "Análise numismática das cunhagens sobre a deusa Hécate no Mediterrâneo Antigo (V AEC - V EC): levantamento e sistematização de dados",
    "protocolo": "NBRAD.280523",
    "periodo": "setembro de 2023 a agosto de 2024",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "UFMS (R$ 8.400,00)",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 8.400,00",
    "bolsistas": [
      "Germano Torres Neto"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=494202"
      }
    ],
    "extras": []
  },
  {
    "id": "334OT.270622-17",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC",
    "tipoCompleto": "PIBIC (Programa Institucional de Bolsas de Iniciação Científica)",
    "titulo": "Deuses e Heróis nas Moedas Augustanas do MHN",
    "protocolo": "334OT.270622",
    "periodo": "setembro de 2022 a agosto de 2023",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "CNPq (12 × R$ 400,00 = R$ 4.800,00)",
    "agencias": [
      "CNPq"
    ],
    "valor": "R$ 4.800,00",
    "bolsistas": [
      "Luis Miguel Pereira Lacerda"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=466925"
      }
    ],
    "extras": []
  },
  {
    "id": "7VMMA.060622-18",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC",
    "tipoCompleto": "PIBIC (Programa Institucional de Bolsas de Iniciação Científica)",
    "titulo": "Repertório temático e tradução das defixiones da Gália Romana (I AEC - V EC) em base de dados",
    "protocolo": "7VMMA.060622",
    "periodo": "setembro de 2022 a agosto de 2023",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "UFMS (12 × R$ 400,00 = R$ 4.800,00)",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 4.800,00",
    "bolsistas": [
      "Leonardo Arguello Alves"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=466925"
      }
    ],
    "extras": []
  },
  {
    "id": "PJUTG.050626-19",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBITI",
    "tipoCompleto": "PIBITI (Programa Institucional de Bolsas de Iniciação em Desenvolvimento Tecnológico e Inovação)",
    "titulo": "Humanidades Digitais e Gestão de Acervos: Desenvolvimento do Sistema de Catalogação de Moedas da Coleção Numismática do Laboratório ATRIVM/UFMS no contexto da Antiguidade Tardia",
    "protocolo": "PJUTG.050626",
    "periodo": "12 meses (2026-2027)",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "CNPq (12 × R$ 700,00 = R$ 8.400,00)",
    "agencias": [
      "CNPq"
    ],
    "valor": "R$ 8.400,00",
    "bolsistas": [
      "Nelson Davi Sonoda Patelli"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": "Centro de Estudos Arqueológicos e Tecnológicos de Mato Grosso do Sul (CEAT-MS) (NU8YY.250326)",
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=603792"
      }
    ],
    "extras": []
  },
  {
    "id": "NZPYV.100825-20",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBITI",
    "tipoCompleto": "PIBITI (Programa Institucional de Bolsas de Iniciação em Desenvolvimento Tecnológico e Inovação)",
    "titulo": "Digitalização e Modelagem 3d do Acervo de Numismática do Laboratório ATRIVM UFMS para Divulgação Científica com Escolas de Mato Grosso do Sul",
    "protocolo": "NZPYV.100825",
    "periodo": "setembro de 2025 a agosto de 2026",
    "situacao": "concluido",
    "situacaoTexto": "Concluído",
    "coordenacao": null,
    "fomento": "CNPq (12 × R$ 700,00 = R$ 8.400,00)",
    "agencias": [
      "CNPq"
    ],
    "valor": "R$ 8.400,00",
    "bolsistas": [
      "Vinícius Rotheman Felipe Ortega"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": "As moedas Júlio-Claudianas do Museu Histórico Nacional (NL1K0.250522)",
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=570179"
      }
    ],
    "extras": []
  },
  {
    "id": "QOICO.100726-21",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC-EM",
    "tipoCompleto": "PIBIC-EM (Programa Institucional de Bolsas de Iniciação Científica no Ensino Médio)",
    "titulo": "Levantamento iconográfico nas cédulas brasileiras com elementos de fauna e flora para Educação Ambiental",
    "protocolo": "QOICO.100726",
    "periodo": "setembro de 2026 a agosto de 2027",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "CNPq (12 × R$ 300,00 = R$ 3.600,00)",
    "agencias": [
      "CNPq"
    ],
    "valor": "R$ 3.600,00",
    "bolsistas": [],
    "bolsistasEM": [
      {
        "nome": "Ana Luiza Bononi do Nascimento",
        "fomento": null
      }
    ],
    "equipe": [
      "João Guilherme Vieira Poiati",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Tamaris Huerta Garcia"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=607247"
      }
    ],
    "extras": []
  },
  {
    "id": "CEGZI.100726-22",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC-EM",
    "tipoCompleto": "PIBIC-EM (Programa Institucional de Bolsas de Iniciação Científica no Ensino Médio)",
    "titulo": "Estudos sobre Usos do Passado nas Cédulas e Moedas Brasileiras no Acervo do Lab. ATRIVM / UFMS",
    "protocolo": "CEGZI.100726",
    "periodo": "setembro de 2026 a agosto de 2027",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "UFMS (12 × R$ 300,00 = R$ 3.600,00)",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 3.600,00",
    "bolsistas": [],
    "bolsistasEM": [
      {
        "nome": "Clara Araujo Fernandes",
        "fomento": null
      }
    ],
    "equipe": [
      "João Guilherme Vieira Poiati",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Tamaris Huerta Garcia"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=607247"
      }
    ],
    "extras": []
  },
  {
    "id": "OKM9M.070825-23",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC-EM",
    "tipoCompleto": "PIBIC-EM (Programa Institucional de Bolsas de Iniciação Científica no Ensino Médio)",
    "titulo": "Pesquisa e Divulgação Científica do Acervo Numismático do Laboratório ATRIVM / UFMS: Estudos sobre a recepção da Antiguidade nas Cédulas Brasileiras",
    "protocolo": "OKM9M.070825",
    "periodo": "setembro de 2025 a agosto de 2026",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "CNPq (12 × R$ 300,00 = R$ 3.600,00)",
    "agencias": [
      "CNPq"
    ],
    "valor": "R$ 3.600,00",
    "bolsistas": [],
    "bolsistasEM": [
      {
        "nome": "Karoline Esther Kurtz dos Santos",
        "fomento": null
      }
    ],
    "equipe": [
      "João Guilherme Vieira Poiati",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Tamaris Huerta Garcia"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=570659"
      }
    ],
    "extras": []
  },
  {
    "id": "OKM9M.070825-24",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC-EM",
    "tipoCompleto": "PIBIC-EM (Programa Institucional de Bolsas de Iniciação Científica no Ensino Médio)",
    "titulo": "Pesquisa e Divulgação Científica do Acervo Numismático do Laboratório ATRIVM / UFMS: levantamento da iconografia das cédulas estrangeiras e brasileiras com figuras de cientistas e intelectuais",
    "protocolo": "OKM9M.070825",
    "periodo": "setembro de 2025 a agosto de 2026",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "UFMS (12 × R$ 300,00 = R$ 3.600,00)",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 3.600,00",
    "bolsistas": [],
    "bolsistasEM": [
      {
        "nome": "Ana Luiza Bononi do Nascimento",
        "fomento": null
      }
    ],
    "equipe": [
      "João Guilherme Vieira Poiati",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Tamaris Huerta Garcia"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=570659"
      }
    ],
    "extras": []
  },
  {
    "id": "OKM9M.070825-25",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC-EM",
    "tipoCompleto": "PIBIC-EM (Programa Institucional de Bolsas de Iniciação Científica no Ensino Médio)",
    "titulo": "Pesquisa e Divulgação Científica do Acervo Numismático do Laboratório ATRIVM / UFMS: levantamento da iconografia das cédulas estrangeiras e brasileiras com elementos de fauna e flora para Educação Ambiental",
    "protocolo": "OKM9M.070825",
    "periodo": "setembro de 2025 a agosto de 2026",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "UFMS (12 × R$ 300,00 = R$ 3.600,00)",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 3.600,00",
    "bolsistas": [],
    "bolsistasEM": [
      {
        "nome": "Janaina Gonzalez Gimenez",
        "fomento": null
      }
    ],
    "equipe": [
      "João Guilherme Vieira Poiati",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Tamaris Huerta Garcia"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=570659"
      }
    ],
    "extras": []
  },
  {
    "id": "OKM9M.070825-26",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC-EM",
    "tipoCompleto": "PIBIC-EM (Programa Institucional de Bolsas de Iniciação Científica no Ensino Médio)",
    "titulo": "Pesquisa e Divulgação Científica do Acervo Numismático do Laboratório ATRIVM / UFMS: Levantamento e identificação da iconografia das cédulas brasileiras com personagens subalternizados",
    "protocolo": "OKM9M.070825",
    "periodo": "setembro de 2025 a agosto de 2026",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "UFMS (12 × R$ 300,00 = R$ 3.600,00)",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 3.600,00",
    "bolsistas": [],
    "bolsistasEM": [
      {
        "nome": "Carlos Eduardo de Campos Abreu",
        "fomento": null
      }
    ],
    "equipe": [
      "João Guilherme Vieira Poiati",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Tamaris Huerta Garcia"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=570659"
      }
    ],
    "extras": []
  },
  {
    "id": "ONTFX.190824-27",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "PIBIC-EM",
    "tipoCompleto": "PIBIC-EM (Programa Institucional de Bolsas de Iniciação Científica no Ensino Médio)",
    "titulo": "Um dia no Museu: divulgação científica de conteúdos arqueológicos nas escolas de Mato Grosso do Sul",
    "protocolo": "ONTFX.190824",
    "periodo": "setembro de 2024 a agosto de 2025",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "CNPq (R$ 10.800,00) + UFMS (R$ 18.000,00) = R$ 28.800,00",
    "agencias": [
      "CNPq",
      "UFMS"
    ],
    "valor": "R$ 28.800,00",
    "bolsistas": [],
    "bolsistasEM": [
      {
        "nome": "Dener Correa de Bessa",
        "fomento": "CNPq"
      },
      {
        "nome": "Mateus Santos Brandão",
        "fomento": "CNPq"
      },
      {
        "nome": "Thiago da Costa Faustino",
        "fomento": "CNPq"
      },
      {
        "nome": "Ana Laura Silva Lima",
        "fomento": "UFMS"
      },
      {
        "nome": "Ana Luíza Tábuas Oliveira",
        "fomento": "UFMS"
      },
      {
        "nome": "Emilly Platero Amorim",
        "fomento": "UFMS"
      },
      {
        "nome": "Glaisa Emylly Pereira da Costa",
        "fomento": "UFMS"
      },
      {
        "nome": "Ryan da Silva Lima",
        "fomento": "UFMS"
      }
    ],
    "equipe": [
      "João Guilherme Vieira Poiati",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Tamaris Huerta Garcia"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Edital / fomento",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=534317"
      }
    ],
    "extras": []
  },
  {
    "id": "0JIYG.130426-28",
    "origem": "doc",
    "grupo": "eventos-cursos",
    "tipo": "Ensino",
    "tipoCompleto": "Projeto de Ensino de Graduação",
    "titulo": "Ensino e Pesquisa sobre Antiguidades Mediterrâneas e Brasileiras: Um dia no Museu (Parte VII)",
    "protocolo": "0JIYG.130426",
    "periodo": "maio a dezembro de 2026",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "UFMS – auxílio financeiro para serviço de terceiros na montagem de exposição didática itinerante (R$ 4.999,00)",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 4.999,00",
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Germano Torres Neto",
      "João Guilherme Vieira Poiati",
      "Lara Karinina Viana de Almeida",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Natália de Souza Varone (monitora)"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=594588"
      },
      {
        "label": "Edital / fomento",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=611920"
      }
    ],
    "extras": []
  },
  {
    "id": "HMEZM.150224-29",
    "origem": "doc",
    "grupo": "eventos-cursos",
    "tipo": "Ensino",
    "tipoCompleto": "Projeto de Ensino de Graduação",
    "titulo": "Ensino e Pesquisa sobre Antiguidade Mediterrânea e Brasileira: Um dia no Museu (Parte VI)",
    "protocolo": "HMEZM.150224",
    "periodo": "março a novembro de 2024",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "UFMS (bolsa R$ 3.500,00 + material de consumo R$ 430,00 = R$ 3.930,00)",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 3.930,00",
    "bolsistas": [
      "Miguel Ângelo Oliveira de Almeida (Agosto a Novembro de 2024)"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=516958"
      },
      {
        "label": "Edital / fomento",
        "url": "https://boletimoficial.ufms.br/publicacao?id=520918"
      }
    ],
    "extras": []
  },
  {
    "id": "ZQDZC.110924-30",
    "origem": "doc",
    "grupo": "bolsas",
    "tipo": "Monitoria",
    "tipoCompleto": "Monitoria (Programa Institucional de Monitoria de Ensino - PIM)",
    "titulo": "História Antiga II",
    "protocolo": "ZQDZC.110924",
    "periodo": "outubro a dezembro de 2024",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "UFMS (2 × R$ 700,00 = R$ 1.400,00)",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 1.400,00",
    "bolsistas": [
      "Lara Karinina Viana de Almeida"
    ],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=535187"
      },
      {
        "label": "Edital / fomento",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=533961"
      }
    ],
    "extras": []
  },
  {
    "id": "XMZN2.040125-31",
    "origem": "doc",
    "grupo": "eventos-cursos",
    "tipo": "Evento",
    "tipoCompleto": "Evento de Extensão",
    "titulo": "III Encontro Internacional e V Nacional do ATRIVM / UFMS - Diálogos ibero-americanos sobre Patrimônio Cultural, Acervos Museológicos e Humanidades Digitais",
    "protocolo": "XMZN2.040125",
    "periodo": "fevereiro a agosto de 2025",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "Fundect-MS, PAE-MS 2023 (Chamada nº 22/2023), Termo de Outorga nº 53/2024 (R$ 75.755,80)",
    "agencias": [
      "Fundect-MS"
    ],
    "valor": "R$ 75.755,80",
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "João Guilherme Vieira Poiati"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=545541"
      },
      {
        "label": "Edital / fomento",
        "url": "https://www.fundect.ms.gov.br/pae-2023/"
      }
    ],
    "extras": []
  },
  {
    "id": "ZVYTL.140625-32",
    "origem": "doc",
    "grupo": "pesquisa-extensao",
    "tipo": "Extensão",
    "tipoCompleto": "Projeto de Extensão",
    "titulo": "Escola de Verão Luso-Brasileira sobre Cultura Material e Educação Patrimonial",
    "protocolo": "ZVYTL.140625",
    "periodo": "julho de 2025 a julho de 2030",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "CAPES/PROAP - PPGAS/UFMS, trabalho de campo (R$ 3.664,65)",
    "agencias": [
      "CAPES",
      "UFMS"
    ],
    "valor": "R$ 3.664,65",
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "João Guilherme Vieira Poiati",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Natália de Souza Varone"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=564608"
      },
      {
        "label": "Edital / fomento",
        "url": "https://ppgas.ufms.br/edital-proap-resultado-final/"
      }
    ],
    "extras": []
  },
  {
    "id": "FHE3M.070225-33",
    "origem": "doc",
    "grupo": "pesquisa-extensao",
    "tipo": "Extensão",
    "tipoCompleto": "Projeto de Extensão",
    "titulo": "Processos de Conservação Preventiva, Catalogação e Divulgação Científica da Coleção Científica de Numismática do Laboratório ATRIVM / UFMS",
    "protocolo": "FHE3M.070225",
    "periodo": "março de 2025 a março de 2030",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "UFMS/PAEXT 2025 – bolsas R$ 2.800,00 + auxílio a pesquisador extensionista R$ 1.000,00 = R$ 3.800,00",
    "agencias": [
      "UFMS"
    ],
    "valor": "R$ 3.800,00",
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Cauã Martins Malafaia (2025)",
      "Eduardo de Souza Santos (2025)",
      "Natália de Souza Varone (2025)",
      "João Gabriel da Silva Sanches (2025)",
      "Vinícius Rotheman Felipe Ortega (2025)"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=550124"
      },
      {
        "label": "Edital / fomento",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=569933"
      }
    ],
    "extras": []
  },
  {
    "id": "NU8YY.250326-34",
    "origem": "doc",
    "grupo": "pesquisa-extensao",
    "tipo": "Pesquisa",
    "tipoCompleto": "Projeto de Pesquisa",
    "titulo": "Centro de Estudos Arqueológicos e Tecnológicos de Mato Grosso do Sul (CEAT-MS): ações de inovação e sustentabilidade",
    "protocolo": "NU8YY.250326",
    "periodo": "junho de 2026 a junho de 2031",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [
      "MAE/USP",
      "UFRJ",
      "UFRN",
      "Unicamp",
      "Fiocruz",
      "IPHAN"
    ],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=593210"
      }
    ],
    "extras": []
  },
  {
    "id": "BF2LD.260226-35",
    "origem": "doc",
    "grupo": "pesquisa-extensao",
    "tipo": "Pesquisa",
    "tipoCompleto": "Projeto de Pesquisa",
    "titulo": "Pesquisa e Divulgação Científica sobre o passado romano do Vale do Junco em Mação - PT: ações de cooperação internacional",
    "protocolo": "BF2LD.260226",
    "periodo": "junho de 2026 a junho de 2031",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Germano Torres Neto",
      "João Guilherme Vieira Poiati",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Natália de Souza Varone",
      "Pedro Paulo Pereira Lacerda"
    ],
    "parcerias": [
      "Instituto Politécnico de Tomar e Instituto Terra e Memória de Mação (co-executores)",
      "Universidade Autónoma de Lisboa",
      "Câmara Municipal de Mação"
    ],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=590292"
      }
    ],
    "extras": []
  },
  {
    "id": "2ZPTS.250326-36",
    "origem": "doc",
    "grupo": "pesquisa-extensao",
    "tipo": "Extensão",
    "tipoCompleto": "Projeto de Extensão",
    "titulo": "Centro de Estudos Arqueológicos e Tecnológicos de Mato Grosso do Sul (CEAT-MS)",
    "protocolo": "2ZPTS.250326",
    "periodo": "maio de 2026 a maio de 2031",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": "Carlos Eduardo da Costa Campos; Lia Raquel Toledo Brambilla Gasques; Luana Cristina da Silva Campos; Patricia Colombo Mescolotti",
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Germano Torres Neto",
      "João Guilherme Vieira Poiati",
      "Lara Karinina Viana de Almeida",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Natália de Souza Varone",
      "Pedro Paulo Pereira Lacerda"
    ],
    "parcerias": [
      "Universidade do Minho",
      "Universidade de Évora",
      "Instituto Politécnico de Tomar",
      "Universidade Autónoma de Lisboa",
      "Instituto Terra e Memória",
      "Fiocruz",
      "UFRJ",
      "IPHAN"
    ],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=593096"
      }
    ],
    "extras": []
  },
  {
    "id": "TJRCQ.080326-37",
    "origem": "doc",
    "grupo": "pesquisa-extensao",
    "tipo": "Extensão",
    "tipoCompleto": "Projeto de Extensão",
    "titulo": "Entre Mitos, Estrelas e Constelações: Imaginários e Representações sobre os corpos celestes para o Ensino de História Antiga no Planetário da UFMS",
    "protocolo": "TJRCQ.080326",
    "periodo": "abril de 2026 a fevereiro de 2031",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": "Carlos Eduardo da Costa Campos; Alem Mar Bernardes Gonçalves",
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Germano Torres Neto",
      "João Guilherme Vieira Poiati",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Natália de Souza Varone"
    ],
    "parcerias": [
      "Planetário da UFMS"
    ],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=589864"
      }
    ],
    "extras": []
  },
  {
    "id": "V4NHX.030326-38",
    "origem": "doc",
    "grupo": "pesquisa-extensao",
    "tipo": "Extensão",
    "tipoCompleto": "Projeto de Extensão",
    "titulo": "Trilha Rupestre UFMS: Educação Patrimonial, Arqueologia e Participação Social para o Fortalecimento da Cidadania nos Territórios",
    "protocolo": "V4NHX.030326",
    "periodo": "abril de 2026 a dezembro de 2030",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": "Carlos Eduardo da Costa Campos; Lia Raquel Toledo Brambilla Gasques",
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "João Guilherme Vieira Poiati",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Natália de Souza Varone",
      "Pedro Paulo Pereira Lacerda"
    ],
    "parcerias": [
      "Universidade do Minho",
      "Instituto Politécnico de Tomar",
      "Instituto Terra e Memória"
    ],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=589864"
      }
    ],
    "extras": []
  },
  {
    "id": "3UQFN.230625-39",
    "origem": "doc",
    "grupo": "pesquisa-extensao",
    "tipo": "Extensão",
    "tipoCompleto": "Projeto de Extensão",
    "titulo": "Curso de Aperfeiçoamento em Técnicas e Métodos Arqueológicos na cooperação entre a Unidade de Arqueologia da UMinho e o Laboratório de Estudos Interdisciplinares da Antiguidade ATRIVM / UFMS",
    "protocolo": "3UQFN.230625",
    "periodo": "julho de 2025 a maio de 2030",
    "situacao": "andamento",
    "situacaoTexto": "Em andamento",
    "coordenacao": null,
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Germano Torres Neto",
      "João Guilherme Vieira Poiati",
      "Lara Karinina Viana de Almeida",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Natália de Souza Varone",
      "Pedro Paulo Pereira Lacerda"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=563046"
      }
    ],
    "extras": []
  },
  {
    "id": "ZSVE5.150224-40",
    "origem": "doc",
    "grupo": "pesquisa-extensao",
    "tipo": "Extensão",
    "tipoCompleto": "Projeto de Extensão",
    "titulo": "Imago: animações para divulgação científica",
    "protocolo": "ZSVE5.150224",
    "periodo": "março de 2024 a março de 2026",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Germano Torres Neto",
      "João Gabriel da Silva Sanches",
      "João Guilherme Vieira Poiati",
      "Julia Roberta Melo Ribeiro",
      "Lara Karinina Viana de Almeida",
      "Leonardo Arguello Alves",
      "Miguel Ângelo Oliveira de Almeida",
      "Pedro Paulo Pereira Lacerda",
      "Pietra Ida Leone Sol",
      "Vinícius Rotheman Felipe Ortega"
    ],
    "parcerias": [
      "Universidade do Minho e Museu Histórico Nacional (cooperação científica)",
      "UFSC e Universidade de Vassouras (divulgação)"
    ],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=516073"
      }
    ],
    "extras": []
  },
  {
    "id": "53U9O.150224-41",
    "origem": "doc",
    "grupo": "pesquisa-extensao",
    "tipo": "Extensão",
    "tipoCompleto": "Projeto de Extensão",
    "titulo": "Os Ludi: jogando nas escolas e aprendendo história",
    "protocolo": "53U9O.150224",
    "periodo": "março de 2024 a março de 2026",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Cauã Martins Malafaia",
      "Germano Torres Neto",
      "João Gabriel da Silva Sanches",
      "João Guilherme Vieira Poiati",
      "Julia Roberta Melo Ribeiro",
      "Lara Karinina Viana de Almeida",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Pietra Ida Leone Sol",
      "Vinícius Rotheman Felipe Ortega"
    ],
    "parcerias": [
      "Universidade do Minho (troca de conhecimento científico)",
      "Universidade de Vassouras e Museu Histórico Nacional (divulgação científica)"
    ],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=516084"
      }
    ],
    "extras": []
  },
  {
    "id": "CIXJ4.150224-42",
    "origem": "doc",
    "grupo": "pesquisa-extensao",
    "tipo": "Extensão",
    "tipoCompleto": "Projeto de Extensão",
    "titulo": "Lectio: produção de materiais didáticos para divulgação científica",
    "protocolo": "CIXJ4.150224",
    "periodo": "março de 2024 a fevereiro de 2026",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Germano Torres Neto",
      "João Gabriel da Silva Sanches",
      "João Guilherme Vieira Poiati",
      "Lara Karinina Viana de Almeida",
      "Leonardo Arguello Alves",
      "Miguel Ângelo Oliveira de Almeida",
      "Pedro Paulo Pereira Lacerda",
      "Vinícius Rotheman Felipe Ortega"
    ],
    "parcerias": [
      "Universidade do Minho, Museu Histórico Nacional e Universidade de Vassouras (cooperação científica)",
      "UFSC, UERJ, PROFHIST/UEMS e UPE (divulgação)"
    ],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=516070"
      }
    ],
    "extras": []
  },
  {
    "id": "GHQVP.080425-43",
    "origem": "doc",
    "grupo": "eventos-cursos",
    "tipo": "Curso",
    "tipoCompleto": "Curso de Extensão",
    "titulo": "Cultura Material e Ensino de História: possibilidades pedagógicas",
    "protocolo": "GHQVP.080425",
    "periodo": "maio de 2025 a março de 2026",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Cauã Martins Malafaia",
      "Germano Torres Neto",
      "João Gabriel da Silva Sanches",
      "João Guilherme Vieira Poiati",
      "Lara Karinina Viana de Almeida",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Natália de Souza Varone",
      "Pietra Ida Leone Sol",
      "Vinícius Rotheman Felipe Ortega"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=557415"
      }
    ],
    "extras": []
  },
  {
    "id": "BVF9U.270426-44",
    "origem": "doc",
    "grupo": "eventos-cursos",
    "tipo": "Evento",
    "tipoCompleto": "Evento de Extensão",
    "titulo": "(Re)conexões Mato Grosso do Sul",
    "protocolo": "BVF9U.270426",
    "periodo": "maio a agosto de 2026 (evento em 1º e 2 de junho de 2026)",
    "situacao": "concluido",
    "situacaoTexto": "Concluído",
    "coordenacao": "Carlos Eduardo da Costa Campos; Douglas Alves da Silva; Laura Roseli Pael Duarte; Lia Raquel Toledo Brambilla Gasques; Luana Cristina da Silva Campos; Melly Fátima Goes Sena; Patricia Colombo Mescolotti",
    "fomento": "Sem fomento financeiro",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Eduardo de Souza Santos",
      "Germano Torres Neto",
      "João Gabriel da Silva Sanches",
      "João Guilherme Vieira Poiati",
      "Luis Miguel Pereira Lacerda",
      "Natália de Souza Varone",
      "Pietra Ida Leone Sol",
      "Vinícius Rotheman Felipe Ortega"
    ],
    "parcerias": [
      "IBRAM (co-executor)"
    ],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=596355"
      }
    ],
    "extras": [
      {
        "label": "Apoio",
        "valor": "ProKits UFMS 2026 (Edital PROECE nº 271/2026, protocolo D5KRC.220526) – 100 kits institucionais + 15 uniformes – Concedido"
      }
    ]
  },
  {
    "id": "TBP4F.251024-45",
    "origem": "doc",
    "grupo": "eventos-cursos",
    "tipo": "Evento",
    "tipoCompleto": "Evento de Extensão",
    "titulo": "II Encontros Transatlânticos – Recepção, Educação e Patrimonialização",
    "protocolo": "TBP4F.251024",
    "periodo": "novembro de 2024 a fevereiro de 2025",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Germano Torres Neto",
      "João Gabriel da Silva Sanches",
      "João Guilherme Vieira Poiati",
      "Lara Karinina Viana de Almeida",
      "Luis Miguel Pereira Lacerda",
      "Miguel Ângelo Oliveira de Almeida",
      "Natália de Souza Varone",
      "Pietra Ida Leone Sol",
      "Vinícius Rotheman Felipe Ortega"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=539712"
      }
    ],
    "extras": []
  },
  {
    "id": "FRKJ7.020924-46",
    "origem": "doc",
    "grupo": "eventos-cursos",
    "tipo": "Evento",
    "tipoCompleto": "Evento de Extensão",
    "titulo": "VII Encontro Nacional de Arqueologia do MuArq / UFMS: Trilha e Arte Rupestre em debate",
    "protocolo": "FRKJ7.020924",
    "periodo": "novembro de 2024",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/publicacao?id=536480"
      }
    ],
    "extras": []
  },
  {
    "id": "IYG9F.250426-47",
    "origem": "doc",
    "grupo": "eventos-cursos",
    "tipo": "Programa",
    "tipoCompleto": "Participação em Programa Institucional de Extensão",
    "titulo": "Coleção Científica de Numismática do ATRIVM / UFMS – Programa \"Vem pra UFMS: Ciência nas Escolas 2026\"",
    "protocolo": "IYG9F.250426",
    "periodo": "maio de 2026 (atividade em 12/05/2026, das 13h às 17h, Cidade Universitária)",
    "situacao": "concluido",
    "situacaoTexto": "Finalizado",
    "coordenacao": null,
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [
      "Germano Torres Neto",
      "Pietra Ida Leone Sol"
    ],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=593707"
      }
    ],
    "extras": []
  },
  {
    "id": "FHE3M.070225-48",
    "origem": "doc",
    "grupo": "premios",
    "tipo": "Certificação",
    "tipoCompleto": "Prêmio / Certificação",
    "titulo": "Selo ODS Educação 2025 – Instituto Selo Social",
    "protocolo": "FHE3M.070225",
    "periodo": "dezembro de 2024 a dezembro de 2025",
    "situacao": "outro",
    "situacaoTexto": "Certificado",
    "coordenacao": null,
    "fomento": null,
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://selosocial.org/iniciativas/6311"
      },
      {
        "label": "Seleção UFMS",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=564234"
      }
    ],
    "extras": [
      {
        "label": "Iniciativa",
        "valor": "Processos de Conservação Preventiva, Catalogação e Divulgação Científica da Coleção Científica de Numismática do Laboratório ATRIVM / UFMS"
      },
      {
        "label": "ODS",
        "valor": "4 – Educação de Qualidade"
      },
      {
        "label": "Público beneficiado",
        "valor": "60 adolescentes e 250 adultos"
      },
      {
        "label": "Período avaliado",
        "valor": "dezembro de 2024 a dezembro de 2025"
      }
    ]
  },
  {
    "id": "9LKLJ.201225-49",
    "origem": "doc",
    "grupo": "premios",
    "tipo": "Publicação",
    "tipoCompleto": "Publicação (E-book – Editora UFMS)",
    "titulo": "Crianças e Arqueologia: registos do Património Vivo para a Infância",
    "protocolo": "9LKLJ.201225",
    "periodo": "submetido em dezembro de 2025; aprovado em abril de 2026",
    "situacao": "outro",
    "situacaoTexto": "Aprovado para publicação (22º lugar)",
    "coordenacao": null,
    "fomento": "Editora UFMS – Edital Agecom nº 05/2025 (Publica UFMS)",
    "agencias": [
      "Editora UFMS",
      "UFMS"
    ],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Boletim Oficial",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=583385"
      },
      {
        "label": "Resultado",
        "url": "https://boletimoficial.ufms.br/bse/publicacao?id=595224"
      }
    ],
    "extras": [
      {
        "label": "Coautores",
        "valor": "Dhemy de Brito; Fernanda Eugénia Puga Magalhães; José Gabriel Andrade (Universidade do Minho)"
      }
    ]
  },
  {
    "id": "premio-literario-florisvaldo-dos-santos-trigueir",
    "origem": "doc",
    "grupo": "premios",
    "tipo": "Prêmio",
    "tipoCompleto": "Prêmio Produção Historiográfica (Sociedade Numismática Brasileira)",
    "titulo": "Prêmio Literário Florisvaldo dos Santos Trigueiros – Melhor Publicação Numismática (Sociedade Numismática Brasileira – SNB)",
    "protocolo": null,
    "periodo": "XXIX Congresso Brasileiro de Numismática da SNB, 2025",
    "situacao": "outro",
    "situacaoTexto": "Premiado",
    "coordenacao": null,
    "fomento": "Sem fomento",
    "agencias": [],
    "valor": null,
    "bolsistas": [],
    "bolsistasEM": [],
    "equipe": [],
    "parcerias": [],
    "vinculadoA": null,
    "links": [
      {
        "label": "Divulgação",
        "url": "https://www.instagram.com/p/DSPeBkJkTrF/"
      },
      {
        "label": "Texto integral",
        "url": "https://editora.univassouras.edu.br/index.php/PT/issue/view/377"
      }
    ],
    "extras": [
      {
        "label": "Obra premiada",
        "valor": "Uma moeda de cada vez: animações, alfabetização e popularização científica do patrimônio numismático do Museu Histórico Nacional pelo ATRIVM/UFMS para o ensino de Antiguidade Romana"
      },
      {
        "label": "Coautores",
        "valor": "Luís Miguel Pereira Lacerda; João Guilherme Vieira Poiati; Miguel Ângelo Oliveira de Almeida; Pedro Paulo Pereira Lacerda"
      }
    ]
  }
];
