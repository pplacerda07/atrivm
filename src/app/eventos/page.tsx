import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Eventos",
  description: "Eventos, cursos, webinários e informes do laboratório ATRIVM UFMS.",
};

const destaque = {
  kicker: "★ Destaque · Próximo evento",
  tags: ["Programado", "Escola de Verão"],
  panelIcon: "🏛️",
  panelLabel: "Escola de Verão",
  panelBig: "2027",
  title: "I Escola Internacional de Verão em Patrimônio Cultural e Humanidades Digitais (EIPAD/UFMS)",
  desc: "Primeira edição da escola do ATRIVM/UFMS: conferências e oficinas sobre Arqueologia, Arte Rupestre, Paleontologia, Patrimônio Cultural e Humanidades Digitais, com convidados do Brasil, da Espanha, de Portugal e da França. Carga horária de 40 horas. Inscrições em breve. Apoio: Fundect-MS · CNPq.",
  infos: [
    ["📅 Data", "15 a 19 fev. 2027"],
    ["🕗 Horário", "a partir das 13h30 (MS)"],
    ["📍 Formato", "Híbrido · canal do ATRIVM UFMS no YouTube"],
  ],
  cta: "Saiba mais →",
  link: "https://www.instagram.com/p/DhFsJXaHfNr/",
};

type Evento = {
  title: string;
  desc: string;
  date: string;
  type: string;
  // Informes (avisos, prêmios, bolsas) não têm situação.
  status?: string;
  link: string | null;
};

const events: Evento[] = [
  {
    title: "I Escola Internacional de Verão em Patrimônio Cultural e Humanidades Digitais (EIPAD/UFMS)",
    desc: "Primeira edição da escola, em formato híbrido, com transmissão pelo canal do ATRIVM UFMS no YouTube e carga horária de 40 horas. Conferências sobre Estudos Arqueológicos em Serranópolis, Geoparques e Paleontologia, Programa Trilha Rupestre UFMS, Arte Rupestre, Comunicação Científica do Patrimônio nas Filipinas e Humanidades Digitais aplicadas ao patrimônio arqueológico; oficinas de recursos digitais para Arte Rupestre, Latim em obras raras, manuscritos medievais e Patrimônio Vivo para a Infância. Nas manhãs de 16 e 17 de fevereiro, o projeto Um dia no Museu leva atividades a escolas de Campo Grande, Nova Andradina e Três Lagoas. Realização: ATRIVM/UFMS, Museu de Ciência e Tecnologia da UFMS, MuArq/UFMS, NEIHA e GLOSA, com CEAT-MS/UFMS e PPGAS/UFMS. Apoio: Fundect-MS e CNPq. Inscrições em breve.",
    date: "15–19 fev. 2027 · 13h30 (MS)",
    type: "Curso",
    status: "Programado",
    link: "https://www.instagram.com/p/DhFsJXaHfNr/",
  },
  {
    title: "Recesso de fim de ano e férias",
    desc: "O Laboratório e a Coleção Científica de Numismática do ATRIVM/UFMS ficam em recesso de 21 de dezembro de 2026 a 29 de janeiro de 2027. As atividades recomeçam com a EIPAD, em fevereiro.",
    date: "21 dez. 2026–29 jan. 2027",
    type: "Informe",
    link: "https://www.instagram.com/p/DhFwF8JndF3/",
  },
  {
    title: "Robert Padilha é aprovado no Doutorado Profissional em Ensino de História",
    desc: "O atriano Robert Padilha, egresso da licenciatura em História da FACH/UFMS, foi aprovado no Doutorado Profissional em Ensino de História (PROFHISTÓRIA).",
    date: "18 dez. 2026",
    type: "Informe",
    link: "https://www.instagram.com/p/DhG8L9rJsJ0/",
  },
  {
    title: "1ª Jornada de Estudos Arqueológicos do CEAT-MS e PPGAS/UFMS",
    desc: "Ciclo de webinários \"40 anos de Arqueologia a partir de Mato Grosso do Sul e suas parcerias internacionais\", promovido pelo CEAT-MS/UFMS com o ATRIVM/UFMS e a área de Arqueologia do PPGAS/UFMS, com apoio da Fundect e do CNPq. Conferências: Comunicação Científica do Patrimônio Cultural, com José Gabriel Andrade (UMinho), em 27/11; Patrimônio Vivo para a Infância, com Dhemy Brito, Fernanda Magalhães e Maria do Carmo Ribeiro (UMinho), em 28/11; Tecnologias aplicadas ao estudo do patrimônio numismático, com Ana Vico (Universidad Rey Juan Carlos), em 14/12; e Património Arqueológico, Paisagens, Humanidades Digitais e IA, com Luiz Oosterbeek (Universidade Politécnica de Tomar), em 16/12. As gravações estão no canal do ATRIVM UFMS no YouTube.",
    date: "27 nov.–16 dez. 2026",
    type: "Conferência",
    status: "Realizado",
    link: "https://www.youtube.com/@CANALATRIVMUFMS",
  },
  {
    title: "XXX Congresso Brasileiro de Numismática — SP Coin Show",
    desc: "Participação do ATRIVM no congresso da Sociedade Numismática Brasileira (SNB), realizado de 10 a 12 de dezembro em São Paulo. No dia 11, no Itaú Cultural (Av. Paulista, 149), Carlos Campos apresentou \"Da reserva técnica ao modelo 3D: organização, conservação e divulgação científica de acervos numismáticos pelo Lab. ATRIVM / UFMS\" no painel \"Organização e conservação de acervos numismáticos\", ao lado de Edson Martins e Bruno Pellizzari. A equipe também esteve na mesa de abertura, apresentou pôsteres dos mestrandos João Guilherme Vieira Poiati, Miguel Ângelo Oliveira de Almeida e Luis Miguel Pereira Lacerda e visitou o Museu Numismático Julius Meili.",
    date: "11 dez. 2026 · 14h30",
    type: "Congresso",
    status: "Realizado",
    link: "https://www.instagram.com/p/DhAlEgOnfI6/",
  },
  {
    title: "Um dia no Museu na Escola Estadual Blanche dos Santos Pereira",
    desc: "Na feira da escola, o mestrando Miguel Ângelo Oliveira de Almeida (PPGAS/UFMS, bolsista CAPES) apresentou a exposição \"O uso da tecnologia no campo da Arqueologia e da História\": os estudantes manusearam réplicas de moedas e cerâmicas, viram modelos 3D feitos por fotogrametria e conheceram a coleção científica do ATRIVM.",
    date: "28 nov. 2026",
    type: "Extensão",
    status: "Realizado",
    link: "https://www.instagram.com/p/DgVkvXaiUVU/",
  },
  {
    title: "V Congresso da Associação dos Arqueólogos Portugueses",
    desc: "Na Universidade do Minho (Portugal), o ATRIVM apresentou a comunicação \"Para além da transmissão\", sobre a escuta e a participação de crianças em projetos de Educação Patrimonial, com Dhemy Brito, Fernanda Magalhães, Carlos Campos e José Gabriel Andrade. A ação integra o projeto Património Vivo para a Infância, da parceria UFMS × UMinho.",
    date: "18–21 nov. 2026",
    type: "Congresso",
    status: "Realizado",
    link: "https://www.instagram.com/p/Df9xiU1kabP/",
  },
  {
    title: "Conferência de encerramento dos 10 anos do PPGAS/UFMS",
    desc: "A equipe do ATRIVM acompanhou a conferência do Prof. Dr. Ângelo Correa (UFPI), coordenador de área em Antropologia e Arqueologia no CNPq, que encerrou a programação dos dez anos do Programa de Pós-Graduação em Antropologia Social da UFMS.",
    date: "nov. 2026",
    type: "Conferência",
    status: "Realizado",
    link: "https://www.instagram.com/p/Df9tzjSkUZN/",
  },
  {
    title: "Doação ao acervo bibliográfico do ATRIVM",
    desc: "O laboratório recebeu da Editora Contexto e dos professores Pedro Paulo Funari e Andrés Zarankin um exemplar do livro Arqueologia.",
    date: "nov. 2026",
    type: "Informe",
    link: "https://www.instagram.com/p/Df0PP3PpU6o/",
  },
  {
    title: "VII Seminário ProfHistória/UEMS",
    desc: "Com o tema \"Trajetórias e perspectivas na formação docente\" e a celebração dos 10 anos do ProfHistória em Mato Grosso do Sul, o seminário teve comunicações dos mestrandos Daniel Xavier de Campos e Luis Miguel Pereira Lacerda, ligando História Antiga, cultura material, patrimônio e ensino. Campo Grande (MS).",
    date: "5–7 nov. 2026",
    type: "Encontro",
    status: "Realizado",
    link: "https://www.instagram.com/p/DfXNDUJkUvX/",
  },
  {
    title: "Artigo no Journal of Education (SAGE)",
    desc: "Publicação de \"Heritage Education with Children: the Educational Project 'Living Heritage for Childhood'\", de Dhemy Brito, Fernanda Magalhães, Carlos Campos e José Gabriel Andrade, com as experiências do projeto Património Vivo para a Infância, resultado do Acordo de Cooperação UFMS × UMinho.",
    date: "nov. 2026",
    type: "Publicação",
    status: "Publicado",
    link: "https://doi.org/10.1177/00220574261504965",
  },
  {
    title: "Livro: Educação, Humanidades Digitais e Linguagens Alternativas",
    desc: "Obra coletiva organizada por Luis Filipe Bantim de Assumpção, Danilo Bantim Frambach e Carlos Eduardo da Costa Campos, com pesquisadores da UERJ, da Universidade de Vassouras e da UFMS e autores estrangeiros. E-book gratuito de 365 páginas, publicado pela Editora da Universidade de Vassouras.",
    date: "nov. 2026",
    type: "Publicação",
    status: "Publicado",
    link: "https://www.instagram.com/p/DfXI6cgkd5_/",
  },
  {
    title: "I Jornada dos Laboratórios de Estudos em Arqueologia da UFMS",
    desc: "Realizada em Corumbá (MS) junto com a I Jornada de Estudos Arqueológicos do CEAT-MS e PPGAS/UFMS. O ATRIVM esteve representado por Carlos Campos e pelos pesquisadores Luís Miguel Pereira Lacerda, João Guilherme Vieira Poiati, Miguel Ângelo Oliveira de Almeida e Germano Torres Neto, com trabalhos sobre Numismática Romana, Arqueologia Digital, Humanidades Digitais e Ensino de História.",
    date: "31 out.–2 nov. 2026",
    type: "Encontro",
    status: "Realizado",
    link: "https://www.instagram.com/p/Dfj6eMwET63/",
  },
  {
    title: "Oficina de Estudos em Humanidades Digitais e Ensino de História Antiga",
    desc: "Aulas dos mestrandos João Guilherme Vieira Poiati (numismática e poder no Principado de Tibério), Miguel Ângelo Oliveira de Almeida (Ciberarqueologia e Arqueologia Digital) e Luís Miguel Pereira Lacerda (Atenas e as Províncias Romanas no Mozaik3D), em parceria com as disciplinas de História Antiga II e Estudos em Arqueologia do curso de História da FACH/UFMS.",
    date: "out.–nov. 2026",
    type: "Oficina",
    status: "Realizado",
    link: "https://www.instagram.com/p/DfsWQKdnenA/",
  },
  {
    title: "Integra UFMS 2026",
    desc: "Na Sessão Técnica 28, on-line, João Guilherme Vieira Poiati, Miguel Ângelo Oliveira de Almeida e Natália de Souza Varone apresentaram as pesquisas que desenvolvem no ATRIVM.",
    date: "23 out. 2026",
    type: "Encontro",
    status: "Realizado",
    link: "https://www.instagram.com/p/DfXGv42kWVl/",
  },
  {
    title: "PIBIC-EM na FETEC-MS 2026",
    desc: "Estudantes da Escola Estadual Manoel Bonifácio Nunes da Cunha, bolsistas de Iniciação Científica para o Ensino Médio no ATRIVM, apresentaram suas pesquisas na Feira de Tecnologias, Engenharias e Ciências de Mato Grosso do Sul, entre elas \"Brasil na Carteira: Análise Iconográfica da Identidade Nacional nas Cédulas Brasileiras\".",
    date: "out. 2026",
    type: "Extensão",
    status: "Realizado",
    link: "https://www.instagram.com/p/DfW_SNlkV33/",
  },
  {
    title: "XVIII Semana de História e III Seminário Internacional da FACH/UFMS",
    desc: "No dia 5 de outubro, atrianos apresentaram comunicações sobre numismática romana a partir do acervo do Museu Histórico Nacional, entre eles Germano Torres Neto (Júlia Domna) e João Guilherme Vieira Poiati (Tibério).",
    date: "5–8 out. 2026",
    type: "Encontro",
    status: "Realizado",
    link: "https://www.instagram.com/p/DemN_ljka0A/",
  },
  {
    title: "Lançamento — Uma Moeda de Cada Vez! Episódio 7",
    desc: "Nova animação sobre um asse cunhado em Roma (22–30 EC) do acervo do Museu Histórico Nacional, catalogado no acordo de cooperação UFMS × MHN, que traz Augusto divinizado e o altar da Ara Providentiae Augusti.",
    date: "6 out. 2026",
    type: "Lançamento",
    status: "Realizado",
    link: "https://www.instagram.com/reel/DeJ2fKDJwka/",
  },
  {
    title: "Café com Arqueologia do PPGAS/UFMS",
    desc: "Encontro da Linha 3 (Arqueologia: Cultura Material, Patrimônio e Ambientes) do PPGAS/UFMS na Livraria da UFMS, com o Prof. Dr. Gilson Rodolfo Martins falando sobre a trajetória da Arqueologia em MS. Parceria entre o PPGAS/UFMS e seus laboratórios (ATRIVM, LAGIM, LABFOR, LAPAN e GLOSA), a FEFICH e o Congresso de Humanidades da FACH/UFMS.",
    date: "24 set. 2026",
    type: "Atividade",
    status: "Realizado",
    link: "https://www.instagram.com/p/DduOT0IHdS8/",
  },
  {
    title: "I Congresso da FACH e II Congresso de Ciências Humanas de MS",
    desc: "O ATRIVM apresentou o trabalho \"Humanidades Digitais e Patrimônio Arqueológico: experiências do ATRIVM/UFMS na digitalização, documentação 3D e divulgação científica de acervos científicos\", de Carlos Eduardo da Costa Campos, João Guilherme Vieira Poiati, Miguel Ângelo Oliveira de Almeida e Pedro Paulo Pereira Lacerda.",
    date: "21–25 set. 2026",
    type: "Congresso",
    status: "Realizado",
    link: "https://www.instagram.com/p/Ddq51wikamc/",
  },
  {
    title: "20ª Primavera dos Museus",
    desc: "O ATRIVM participou da programação do IBRAM em Mato Grosso do Sul com a atividade \"Arqueologia na Palma da Mão\", com modelos 3D e réplicas de objetos numismáticos e líticos, no MuArq e no Museu de Ciência e Tecnologia da UFMS (22/9), e com a oficina \"Conservação e Preservação de Acervos em Papel\", com a FCMS e o Arquivo Público Estadual, no MIS/MS (23/9).",
    date: "22 e 23 set. 2026",
    type: "Atividade",
    status: "Realizado",
    link: "https://www.instagram.com/p/DdokOO2ES8t/",
  },
  {
    title: "Bolsa de Produtividade CNPq/Fundect-MS para a coordenação",
    desc: "O Prof. Dr. Carlos Eduardo da Costa Campos, coordenador do ATRIVM/UFMS, recebeu a nova Bolsa de Produtividade em Pesquisa Estadual CNPq/Fundect-MS.",
    date: "set. 2026",
    type: "Informe",
    link: "https://www.instagram.com/p/DdbNtJRESgF/",
  },
  {
    title: "Menção Honrosa na ANPUH/MS para Natália de Souza Varone",
    desc: "A graduanda em História e bolsista de Iniciação Científica (Fundect-MS) recebeu a Menção Honrosa Fábio da Silva Sousa no XVIII Encontro Regional da ANPUH/MS, em Aquidauana, pela pesquisa sobre as cunhagens romanas de Cláudio no acervo do Museu Histórico Nacional, orientada por Carlos Campos.",
    date: "18–21 ago. 2026",
    type: "Informe",
    link: "https://www.instagram.com/p/DdFK4Rgnab-/",
  },
  {
    title: "ATRIVM no projeto El Pasado en 3D (Universidad Autónoma de Madrid)",
    desc: "O laboratório participou de duas etapas do projeto internacional \"El Pasado en 3D: Documentos Históricos, Arqueología, Arte e Iconografía\", coordenado pelo Prof. Dr. Diego Chapinal: INNOVA (2023/2024, equipe de 32 integrantes) e IMPLANTA (2025/2026, 15 integrantes).",
    date: "2023–2026",
    type: "Informe",
    link: "https://www.instagram.com/p/DcpSgqMEZvQ/",
  },
  {
    title: "Biossegurança e Conservação de Acervos",
    desc: "Formação para os bolsistas de Iniciação Científica e PIBEXT do ATRIVM, ministrada pela acadêmica Maria Luiza Brambilla Gasques (Farmácia/UFMS), sobre prevenção e segurança no trabalho com acervos históricos e arqueológicos.",
    date: "18 ago. 2026",
    type: "Curso",
    status: "Realizado",
    link: "https://www.instagram.com/p/DcKVrv5nZK8/",
  },
  {
    title: "Curso de Introdução à Fotografia de Materiais Arqueológicos",
    desc: "Abertura das atividades dos bolsistas de Iniciação Científica e PIBEXT, com o mestrando Miguel Ângelo Oliveira de Almeida (PPGAS/UFMS, CAPES): iluminação, enquadramento, tratamento de imagens e padronização da documentação científica. A formação integra o projeto de digitalização do material lítico do MuArq/UFMS.",
    date: "ago. 2026",
    type: "Curso",
    status: "Realizado",
    link: "https://www.instagram.com/p/DbtEgltETJ-/",
  },
  {
    title: "Coletânea: II Encontro Transatlântico — Recepção, Educação e Patrimonialização",
    desc: "Obra organizada por Luis Filipe Bantim de Assumpção (Universidade de Vassouras), César Fornis (Universidad de Sevilla) e Carlos Eduardo da Costa Campos (UFMS), publicada pela Editora da Universidade de Vassouras, com pesquisas sobre Recepção da Antiguidade, Educação e Patrimônio Cultural.",
    date: "jul. 2026",
    type: "Publicação",
    status: "Publicado",
    link: "https://www.instagram.com/p/DbEY9NHkWb7/",
  },
  {
    title: "Novas bolsas de Iniciação Científica e de Extensão",
    desc: "O ATRIVM conquistou quatro bolsas de Iniciação Científica e Tecnológica (duas do CNPq e duas da Fundect, Edital nº 252/2026-PROPP/UFMS) e duas bolsas de extensão PIBEXT, para pesquisas em numismática, conservação da Coleção de Numismática e atividades do CEAT-MS.",
    date: "jul. 2026",
    type: "Informe",
    link: "https://www.instagram.com/p/DbKwxR1Ib-C/",
  },
  {
    title: "5ª Missão Científica UFMS × Politécnico de Tomar e Instituto Terra e Memória",
    desc: "Em Tomar, Abrantes e Mação (Portugal), a missão reuniu encontros de planejamento de projetos conjuntos em Arqueologia Pré-Histórica, Mediterrâneo Antigo e Numismática. Carlos Campos participou do HERIT-AWARE Open Day (13/7), sobre gamificação e tecnologias digitais aplicadas ao patrimônio, e da visita técnica ao Museu Ibérico de Arqueologia e Arte de Abrantes, guiada pelo Prof. Dr. Luiz Oosterbeek.",
    date: "12–24 jul. 2026",
    type: "Missão",
    status: "Realizado",
    link: "https://www.instagram.com/p/DbeFs_WEVKQ/",
  },
  {
    title: "Coordenador do ATRIVM passa a integrar o Centro de Geociências da Universidade de Coimbra",
    desc: "Carlos Eduardo da Costa Campos torna-se Investigador Estrangeiro do centro, na Grande Temática 3 — Património e Gestão das Paisagens, coordenada pelo Prof. Dr. Luiz Oosterbeek.",
    date: "jul. 2026",
    type: "Informe",
    link: "https://www.instagram.com/p/Da4sNkOo9LQ/",
  },
  {
    title: "ATRIVM na imprensa: a Odisseia de Homero",
    desc: "Os professores Carlos Eduardo da Costa Campos e Carlos Prado (FACH/UFMS) falaram ao O Estado Online sobre a atualidade da Odisseia e a nova adaptação de Christopher Nolan para o cinema.",
    date: "jul. 2026",
    type: "Informe",
    link: "https://oestadoonline.com.br/arte-e-lazer/meu-nome-e-ninguem-adaptacao-de-christopher-nolan-odisseia/",
  },
  {
    title: "II Escola de Verão Luso-Brasileira: Cultura, Património e Território",
    desc: "A 2ª edição ocorreu entre 1 e 17 de julho de 2026, com foco em formação avançada, cooperação internacional e reflexão interdisciplinar sobre os desafios da cultura e do património. Reuniu investigadores e estudantes portugueses e brasileiros para partilha de conhecimentos e atividades práticas no Teatro Romano de Braga.",
    date: "1–17 jul. 2026",
    type: "Curso",
    status: "Realizado",
    link: null,
  },
  {
    title: "Projeto do ATRIVM aprovado em 1º lugar no Edital Patrimônio 67",
    desc: "A proposta de Carlos Campos ficou em 1º lugar no Lote 3 — Cartilha de Educação Patrimonial, com 90 pontos, no Edital de Seleção Pública nº 12/2026 da Fundação de Cultura de Mato Grosso do Sul (FCMS), com recursos da Política Nacional Aldir Blanc (PNAB). Resultado publicado no Diário Oficial de MS em 2 de julho de 2026.",
    date: "2 jul. 2026",
    type: "Informe",
    link: "https://www.instagram.com/p/DaTbyzaJNsz/",
  },
  {
    title: "Nasce o Ateliê GAL UFMS",
    desc: "ATRIVM (FACH/UFMS), GLOSA e LaPan (CPAN/UFMS), laboratórios ligados ao PPGAS/UFMS, criam um espaço conjunto de pesquisa, ensino e extensão em Arqueologia, Mudanças Climáticas, História Antiga e Medieval, Patrimônio Cultural e Humanidades Digitais.",
    date: "jul. 2026",
    type: "Informe",
    link: "https://www.instagram.com/p/DaSEbDmOSG4/",
  },
  {
    title: "Lançamento do Novo Site do ATRIVM / UFMS",
    desc: "O ATRIVM/UFMS apresenta seu novo site institucional como espaço de divulgação científica, reunindo projetos, acervo, eventos, publicações e parcerias em Arqueologia, História Antiga, Numismática e Humanidades Digitais.",
    date: "20 mai. 2026 · 10h",
    type: "Lançamento",
    status: "Realizado",
    link: "https://visite.museus.gov.br/24a-semana-nacional-de-museus/lancamento-do-novo-site-do-atrivm-ufms/",
  },
  {
    title: "Exposição: Um dia no Museu — do Escambo ao Pix",
    desc: "Exposição que utiliza moedas e cédulas como fontes históricas e culturais para explorar a história econômica, o patrimônio e a memória social — do escambo aos pagamentos digitais. FACH/UFMS, Corredor Central.",
    date: "18 e 19 mai. 2026 · 19h–20h30",
    type: "Exposição",
    status: "Realizado",
    link: "https://www.instagram.com/p/DYsIvyhESKi/",
  },
  {
    title: "Atividade Educacional: a Numismática na Sala de Aula",
    desc: "Atividade para estudantes do Ensino Fundamental utilizando moedas e cédulas como fontes históricas para explorar economia, patrimônio e memória social. FACH/UFMS, Sala 1.",
    date: "18 e 19 mai. 2026 · 8h–11h",
    type: "Atividade",
    status: "Realizado",
    link: "https://www.instagram.com/p/DYj2zPHET-P/",
  },
  {
    title: "Ciência nas Escolas 2026 — Vem pra UFMS",
    desc: "O ATRIVM leva sua Coleção Científica de Numismática para atividade educacional com estudantes da rede municipal, promovendo contato com moedas, réplicas arqueológicas e discussões sobre História Antiga e Patrimônio Cultural. E.M. Prof. Wilson Taveira Rosalino.",
    date: "12 mai. 2026",
    type: "Extensão",
    status: "Realizado",
    link: "https://www.instagram.com/p/DYFuGkrCer9/",
  },
  {
    title: "Curso de Aperfeiçoamento: Cultura Material e Ensino de História",
    desc: "Possibilidades pedagógicas para professores da educação básica e pesquisadores. Parceria entre ATRIVM, PPGAS/UFMS e PROFHIST/UEMS.",
    date: "2025",
    type: "Curso",
    status: "Realizado",
    link: null,
  },
  {
    title: "Sessão de Conferências 1: Projeto Bracara Augusta",
    desc: "Conferência da Profa. Dra. Fernanda Magalhães (Universidade do Minho) sobre o Projeto Bracara Augusta e a arqueologia urbana em Braga, Portugal.",
    date: "2025",
    type: "Conferência",
    status: "Realizado",
    link: null,
  },
  {
    title: "Webinários ATRIVM: Junho de 2025",
    desc: "Série de webinários online com pesquisadores nacionais e internacionais. Transmitidos ao vivo pelo YouTube.",
    date: "Jun. 2025",
    type: "Webinário",
    status: "Realizado",
    link: null,
  },
  {
    title: "III Encontro Internacional e V Nacional do ATRIVM",
    desc: "\"Diálogos ibero-americanos sobre patrimônio cultural, acervos museológicos e humanidades digitais\". Campo Grande, MS. Formato presencial + webinários.",
    date: "19–24 mai. 2025",
    type: "Encontro",
    status: "Realizado",
    link: null,
  },
  {
    title: "I Encontro da RECMA, Caicó/RN",
    desc: "Desdobramento do Encontro Nacional na UFRN-Ceres, Caicó, Rio Grande do Norte.",
    date: "26–29 mai. 2025",
    type: "Encontro",
    status: "Realizado",
    link: null,
  },
];

const typeColors: Record<string, string> = {
  Curso: "#2d6a4f",
  Conferência: "var(--color-primary)",
  Webinário: "#5a3e7a",
  Encontro: "var(--color-gold)",
  Lançamento: "#c0392b",
  Exposição: "#1a6b8a",
  Atividade: "#b7770d",
  Extensão: "#2d6a4f",
  Congresso: "#7a2e3b",
  Oficina: "#4a6b2d",
  Publicação: "#6b4f2d",
  Missão: "#1f4e79",
  Informe: "#4a5568",
};

// Status de eventos que ainda vão acontecer: recebem destaque em vermelho.
const statusFuturos = ["Em breve", "Programado"];

export default function EventosPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="tag" style={{ color: "var(--color-gold-light)" }}>Agenda</p>
          <h1>Eventos e Informes</h1>
          <div className="divider" />
          <p>Cursos, conferências, webinários e registros das atividades do laboratório.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">

          {/* ── DESTAQUE ── */}
          <div style={{ marginBottom: "3.5rem" }}>
            <p style={{
              fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.14em",
              textTransform: "uppercase", color: "#c0392b",
              fontFamily: "var(--font-sans)", marginBottom: "1rem",
            }}>
              {destaque.kicker}
            </p>
            <div style={{
              background: "var(--color-primary)",
              borderRadius: "6px",
              display: "grid",
              gridTemplateColumns: "auto 1fr",
              gap: "0",
              overflow: "hidden",
              boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
            }}>
              <div style={{
                background: "linear-gradient(135deg, #0d3b5e 0%, #007b7b 100%)",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                padding: "2rem 1.75rem", gap: "0.5rem", minWidth: "140px",
              }}>
                <span style={{ fontSize: "2.5rem" }}>{destaque.panelIcon}</span>
                <span style={{
                  fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.1em",
                  textTransform: "uppercase", color: "var(--color-gold)",
                  fontFamily: "var(--font-sans)", textAlign: "center",
                }}>{destaque.panelLabel}</span>
                <span style={{
                  fontSize: "2.8rem", fontWeight: 900, color: "#fff",
                  fontFamily: "var(--font-serif)", lineHeight: 1,
                }}>{destaque.panelBig}</span>
              </div>
              <div style={{ padding: "2rem 2rem" }}>
                <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
                  {destaque.tags.map((tag, i) => (
                    <span key={tag} style={{
                      ...(i === 0
                        ? { background: "#c0392b", color: "#fff" }
                        : { border: "1px solid var(--color-gold)", color: "var(--color-gold)" }),
                      fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.1em",
                      textTransform: "uppercase", padding: "0.2rem 0.6rem",
                      fontFamily: "var(--font-sans)",
                    }}>{tag}</span>
                  ))}
                </div>
                <h2 style={{
                  fontFamily: "var(--font-serif)", fontSize: "1.4rem",
                  color: "#fff", lineHeight: 1.3, marginBottom: "0.75rem",
                }}>
                  {destaque.title}
                </h2>
                <p style={{ fontSize: "0.9rem", color: "#a0aec0", lineHeight: 1.7, marginBottom: "1rem" }}>
                  {destaque.desc}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem", marginBottom: "1.25rem" }}>
                  {destaque.infos.map(([label, value]) => (
                    <span key={label} style={{ fontSize: "0.82rem", color: "#cbd5e0", fontFamily: "var(--font-sans)" }}>
                      <strong style={{ color: "var(--color-gold)" }}>{label}:</strong> {value}
                    </span>
                  ))}
                </div>
                <a
                  href={destaque.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ fontSize: "0.82rem" }}
                >
                  {destaque.cta}
                </a>
              </div>
            </div>
          </div>

          {/* ── LISTA DE EVENTOS ── */}
          <div style={{ maxWidth: "680px", marginBottom: "2rem" }}>
            <p style={{ fontSize: "1.05rem", color: "var(--color-text-muted)", lineHeight: "1.8" }}>
              O ATRIVM realiza e participa regularmente de eventos científicos, cursos de extensão,
              webinários e conferências. Veja abaixo os eventos mais recentes e em destaque.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {events.map((ev) => (
              <div key={ev.title} style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: "2rem",
                borderBottom: "1px solid var(--color-border)",
                padding: "2rem 0",
                alignItems: "start",
              }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{
                    background: typeColors[ev.type] || "var(--color-primary)",
                    color: "var(--color-white)",
                    padding: "0.4rem 0.5rem",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    fontFamily: "var(--font-sans)",
                    marginBottom: "0.5rem",
                    textAlign: "center",
                  }}>{ev.type}</div>
                  <p style={{ fontSize: "0.82rem", color: "var(--color-text-muted)", lineHeight: "1.4" }}>{ev.date}</p>
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem", flexWrap: "wrap" }}>
                    <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", color: "var(--color-primary)" }}>
                      {ev.title}
                    </h3>
                    {ev.status && (<span style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      color: statusFuturos.includes(ev.status) ? "#c0392b" : "var(--color-text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      fontFamily: "var(--font-sans)",
                      border: `1px solid ${statusFuturos.includes(ev.status) ? "#c0392b" : "var(--color-border)"}`,
                      padding: "0.15rem 0.6rem",
                    }}>{ev.status}</span>)}
                  </div>
                  <p style={{ fontSize: "0.95rem", color: "var(--color-text-muted)", lineHeight: "1.7", marginBottom: ev.link ? "0.75rem" : "0" }}>
                    {ev.desc}
                  </p>
                  {ev.link && (
                    <a
                      href={ev.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: "0.82rem", fontWeight: 700,
                        color: "var(--color-primary)", fontFamily: "var(--font-sans)",
                        textDecoration: "underline",
                      }}
                    >
                      Saiba mais →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="container" style={{ textAlign: "center" }}>
          <h2 className="section-title">Acompanhe o laboratório</h2>
          <div className="divider" style={{ margin: "0.75rem auto 1.5rem" }} />
          <p style={{ color: "var(--color-text-muted)", maxWidth: "480px", margin: "0 auto 2rem", fontSize: "1rem" }}>
            Siga nossas redes sociais para ficar por dentro dos próximos eventos, cursos e publicações.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://www.instagram.com/atrivmufms/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Instagram
            </a>
            <a href="https://www.youtube.com/@CANALATRIVMUFMS" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              YouTube
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
