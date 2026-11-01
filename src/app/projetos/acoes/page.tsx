import type { Metadata } from "next";
import { registrosDoc, type Grupo, type Registro } from "./projetos";
import { registrosSite } from "./historico";

export const metadata: Metadata = {
  title: "Projetos e Ações",
  description:
    "Projetos de pesquisa, ensino e extensão coordenados no laboratório ATRIVM/UFMS, com situação, equipe, fomento e protocolo.",
};

const registros: Registro[] = [...registrosDoc, ...registrosSite];

// A faixa de anos sai dos proprios dados. A versao anterior da pagina trazia
// "2021 a 2024" escrito a mao e ja estava errada havia dois anos.
const anos = registros
  .flatMap((r) => (r.periodo.match(/\b(19|20)\d{2}\b/g) ?? []).map(Number))
  .filter((a) => a >= 2000 && a <= 2100);
const anoMin = Math.min(...anos);
const anoMax = Math.max(...anos);

const anoFinal = (r: Registro) => {
  const encontrados = (r.periodo.match(/\b(19|20)\d{2}\b/g) ?? []).map(Number);
  return encontrados.length ? Math.max(...encontrados) : 0;
};

const GRUPOS: { chave: Grupo; titulo: string; desc: string }[] = [
  {
    chave: "pesquisa-extensao",
    titulo: "Projetos de Pesquisa e Extensão",
    desc: "Projetos plurianuais que abrigam as bolsas e as ações do laboratório.",
  },
  {
    chave: "bolsas",
    titulo: "Bolsas e Programas Institucionais",
    desc: "PIBIC, PIBIC-EM, PIBITI, PIBEXT, monitoria e bolsas de extensão.",
  },
  {
    chave: "eventos-cursos",
    titulo: "Eventos, Cursos e Ações de Ensino",
    desc: "Encontros, cursos de extensão, projetos de ensino e programas institucionais.",
  },
  {
    chave: "premios",
    titulo: "Prêmios, Certificações e Publicações",
    desc: "Reconhecimentos e produções derivadas dos projetos.",
  },
];

const corTipo: Record<string, string> = {
  Pesquisa: "var(--color-primary)",
  Extensão: "#2d6a4f",
  PIBIC: "#1a6b8a",
  "PIBIC-EM": "#5a3e7a",
  PIBITI: "#0d6b6b",
  PIBEXT: "#b7770d",
  PIVIC: "#6b7280",
  Monitoria: "#7a3e5a",
  Ensino: "#b7770d",
  Evento: "var(--color-gold)",
  Curso: "#2d6a4f",
  Programa: "#5a3e7a",
  Certificação: "#c0392b",
  Publicação: "#1a6b8a",
  Prêmio: "#c0392b",
};

const agencias = [...new Set(registros.flatMap((r) => r.agencias))].sort();
const vigentes = registros.filter((r) => r.situacao === "andamento").length;
const comBolsista = registros.filter((r) => r.bolsistas.length > 0 || r.bolsistasEM.length > 0).length;

const rotuloEstilo = {
  fontSize: "0.68rem",
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase" as const,
  fontFamily: "var(--font-sans)",
  padding: "0.15rem 0.55rem",
};

function Cartao({ r }: { r: Registro }) {
  const temDetalhe =
    r.fomento || r.equipe.length > 0 || r.parcerias.length > 0 || r.links.length > 0 || r.extras.length > 0 || r.vinculadoA;

  return (
    <div
      id={r.protocolo ?? r.id}
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 130px) minmax(0, 1fr)",
        gap: "1.5rem",
        borderBottom: "1px solid var(--color-border)",
        padding: "1.5rem 0",
        alignItems: "start",
      }}
    >
      <div>
        <div
          style={{
            ...rotuloEstilo,
            background: corTipo[r.tipo] ?? "var(--color-primary)",
            color: "var(--color-white)",
            textAlign: "center",
            marginBottom: "0.4rem",
          }}
        >
          {r.tipo}
        </div>
        <p style={{ fontSize: "0.78rem", color: "var(--color-text-muted)", lineHeight: 1.4 }}>{r.periodo}</p>
      </div>

      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "baseline", flexWrap: "wrap", marginBottom: "0.4rem" }}>
          <h3
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.02rem",
              color: "var(--color-primary)",
              lineHeight: 1.35,
            }}
          >
            {r.titulo}
          </h3>
          <span
            style={{
              ...rotuloEstilo,
              color: r.situacao === "andamento" ? "#c0392b" : "var(--color-text-muted)",
              border: `1px solid ${r.situacao === "andamento" ? "#c0392b" : "var(--color-border)"}`,
            }}
          >
            {r.situacaoTexto}
          </span>
        </div>

        <p style={{ fontSize: "0.82rem", color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: temDetalhe ? "0.5rem" : 0 }}>
          {r.protocolo && (
            <>
              <strong>Protocolo:</strong> <code style={{ fontSize: "0.8rem" }}>{r.protocolo}</code>
            </>
          )}
          {r.agencias.length > 0 && (
            <>
              {r.protocolo && " · "}
              <strong>Fomento:</strong> {r.agencias.join(", ")}
              {r.valor && ` — ${r.valor}`}
            </>
          )}
          {r.bolsistas.length > 0 && (
            <>
              {" · "}
              <strong>{r.bolsistas.length > 1 ? "Bolsistas" : "Bolsista"}:</strong> {r.bolsistas.join("; ")}
            </>
          )}
          {r.bolsistasEM.length > 0 && (
            <>
              {" · "}
              <strong>{r.bolsistasEM.length > 1 ? "Bolsistas do Ensino Médio" : "Bolsista do Ensino Médio"}:</strong>{" "}
              {r.bolsistasEM.map((b) => (b.fomento ? `${b.nome} (${b.fomento})` : b.nome)).join("; ")}
            </>
          )}
        </p>

        {temDetalhe && (
          <details>
            <summary
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "var(--color-gold)",
                fontFamily: "var(--font-sans)",
                cursor: "pointer",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Detalhes
            </summary>
            <div style={{ fontSize: "0.82rem", color: "var(--color-text-muted)", lineHeight: 1.75, paddingTop: "0.5rem" }}>
              {r.coordenacao && (
                <p>
                  <strong>Coordenação:</strong> {r.coordenacao}
                </p>
              )}
              {r.vinculadoA && (
                <p>
                  <strong>Projeto vinculado:</strong> {r.vinculadoA}
                </p>
              )}
              {r.fomento && (
                <p>
                  <strong>Fomento:</strong> {r.fomento}
                </p>
              )}
              {r.equipe.length > 0 && (
                <p>
                  <strong>Equipe:</strong> {r.equipe.join("; ")}
                </p>
              )}
              {r.parcerias.length > 0 && (
                <p>
                  <strong>Parcerias:</strong> {r.parcerias.join("; ")}
                </p>
              )}
              {r.extras.map((e) => (
                <p key={e.label}>
                  <strong>{e.label}:</strong> {e.valor}
                </p>
              ))}
              {r.links.length > 0 && (
                <p style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "0.25rem" }}>
                  {r.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--color-gold)", textDecoration: "underline", fontWeight: 600 }}
                    >
                      {l.label} →
                    </a>
                  ))}
                </p>
              )}
            </div>
          </details>
        )}
      </div>
    </div>
  );
}

export default function AcoesPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="tag" style={{ color: "var(--color-gold-light)" }}>Prestação de contas</p>
          <h1>Projetos e Ações do ATRIVM</h1>
          <div className="divider" />
          <p>
            Projetos de pesquisa, ensino e extensão coordenados no laboratório entre {anoMin} e {anoMax}.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
              gap: "1.5rem",
              marginBottom: "3rem",
            }}
          >
            {[
              ["Registros", String(registros.length)],
              ["Em andamento", String(vigentes)],
              ["Com bolsista", String(comBolsista)],
              ["Agências de fomento", agencias.join(" · ")],
            ].map(([rotulo, valor]) => (
              <div key={rotulo} className="card" style={{ padding: "1.25rem" }}>
                <p
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-text-muted)",
                    fontFamily: "var(--font-sans)",
                    marginBottom: "0.35rem",
                  }}
                >
                  {rotulo}
                </p>
                <p style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", color: "var(--color-primary)", lineHeight: 1.3 }}>
                  {valor}
                </p>
              </div>
            ))}
          </div>

          <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", lineHeight: 1.8, maxWidth: "720px" }}>
            Salvo indicação em contrário, a coordenação é do Prof. Dr. Carlos Eduardo da Costa Campos
            (FACH/UFMS). Cada registro traz o protocolo institucional e o link para o Boletim Oficial
            da UFMS ou para o edital de fomento correspondente.
          </p>
        </div>
      </section>

      {GRUPOS.map((g, i) => {
        const doGrupo = registros
          .filter((r) => r.grupo === g.chave)
          .sort((a, b) => anoFinal(b) - anoFinal(a));
        if (doGrupo.length === 0) return null;
        return (
          <section key={g.chave} className={i % 2 === 0 ? "section-alt" : "section"}>
            <div className="container">
              <h2 className="section-title">{g.titulo}</h2>
              <div className="divider" />
              <p style={{ fontSize: "0.95rem", color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>
                {g.desc} <strong>{doGrupo.length}</strong> {doGrupo.length === 1 ? "registro" : "registros"}.
              </p>
              <div>
                {doGrupo.map((r) => (
                  <Cartao key={r.id} r={r} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="section">
        <div className="container">
          <h2 className="section-title">Acordos de Cooperação Técnica</h2>
          <div className="divider" />

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }}>
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)", marginBottom: "1rem" }}>Nacionais</h3>
              <div className="card">
                <p style={{ fontWeight: "bold", color: "var(--color-text)", marginBottom: "0.5rem" }}>• Museu Histórico Nacional</p>
                <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", lineHeight: "1.6" }}>
                  <strong>Acordo de Cooperação:</strong> nº 71/2022-UFMS<br/>
                  <strong>Processo:</strong> nº 23104.017568/2022-11<br/>
                  <strong>Partícipes:</strong> Fundação Universidade Federal de Mato Grosso do Sul - UFMS e o MUSEU HISTÓRICO NACIONAL<br/>
                  <strong>Vigência:</strong> 22.07.2022 a 22.07.2025
                </p>
              </div>
            </div>

            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)", marginBottom: "1rem" }}>Internacionais</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div className="card">
                  <p style={{ fontWeight: "bold", color: "var(--color-text)", marginBottom: "0.5rem" }}>• Departamento de História da UMinho</p>
                  <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", lineHeight: "1.6" }}>
                    Segundo Termo Aditivo ao Acordo de Cooperação nº 17/2022-UFMS. Processo nº. 23104.017863/2023-58.<br/>
                    <strong>Partícipes:</strong> Fundação Universidade Federal de Mato Grosso do Sul (UFMS) e a Universidade do Minho – Portugal.<br/>
                    <strong>Vigência:</strong> 31.10.2023 a 31.10.2028.
                  </p>
                </div>
                <div className="card">
                  <p style={{ fontWeight: "bold", color: "var(--color-text)", marginBottom: "0.5rem" }}>• Município de Alter do Chão (Portugal)</p>
                  <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", lineHeight: "1.6" }}>
                    Através do Campo Arqueológico Internacional de Alter do Chão (CIVITAS). Acordo de Cooperação nº 74/2023-UFMS.<br/>
                    <strong>Processo:</strong> nº. 23104.037805/2022-60.<br/>
                    <strong>Partícipes:</strong> Fundação Universidade Federal de Mato Grosso do Sul (UFMS) e o Município de Alter do Chão (Portugal).<br/>
                    <strong>Vigência:</strong> 28.07.2023 a 28.07.2025.
                  </p>
                </div>
                <div className="card">
                  <p style={{ fontWeight: "bold", color: "var(--color-text)", marginBottom: "0.5rem" }}>• Faculdade de Ciências Sociais e Humanas da Universidade Nova de Lisboa</p>
                  <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", lineHeight: "1.6" }}>
                    Acordo de Cooperação nº 08/2024-UFMS.<br/>
                    <strong>Processo:</strong> nº 23104.021268/2023-17.<br/>
                    <strong>Partícipes:</strong> Fundação Universidade Federal de Mato Grosso do Sul (UFMS) e a UNIVERSIDADE NOVA DE LISBOA (NOVA FCSH).<br/>
                    <strong>Vigência:</strong> 07/03/2024 a 07/03/2029.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="container">
          <h2 className="section-title">Bolsa de Produtividade, Estágios e Pós-Doutorado</h2>
          <div className="divider" />

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }}>
            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)", marginBottom: "1rem" }}>Bolsa de Produtividade CNPq – PQ-2 (ciclo 2023/2026)</h3>
              <div className="card">
                <p style={{ fontWeight: "bold", color: "var(--color-text)", marginBottom: "0.5rem" }}>• Popularização da ciência numismática romana através do Museu Histórico Nacional – RJ</p>
                <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", lineHeight: "1.6" }}>
                  <strong>Processo:</strong> 304732/2022-2 | <strong>Chamada:</strong> PQ – 2022 | <strong>Valor Total:</strong> R$ 39.600,00<br/>
                  <strong>Bolsista:</strong> Prof. Dr. Carlos Eduardo da Costa Campos (2023/2026)<br/>
                  <strong>Situação:</strong> Em andamento
                </p>
                <p style={{ fontSize: "0.82rem", color: "var(--color-text-muted)", lineHeight: "1.6", marginTop: "0.5rem", fontStyle: "italic" }}>
                  Ciclo anterior ao PQ-2 2026/2029 (protocolo YTGRE.171225), listado acima em Projetos de Pesquisa.
                  São concessões distintas, apesar do valor total coincidente.
                </p>
              </div>
            </div>

            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)", marginBottom: "1rem" }}>Estágio de Pesquisa no Exterior</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div className="card">
                  <p style={{ fontWeight: "bold", color: "var(--color-text)", marginBottom: "0.5rem" }}>• Departamento de Arqueologia de Alter-Chão, Portugal (07/2022)</p>
                  <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", lineHeight: "1.6" }}>
                    <strong>Discente:</strong> Lara Karinina Viana de Almeida<br/>
                    <strong>Recursos:</strong> Sem fomento, com recursos próprios.
                  </p>
                </div>
                <div className="card">
                  <p style={{ fontWeight: "bold", color: "var(--color-text)", marginBottom: "0.5rem" }}>• UMinho, Portugal (29/12/23 a 31/01/24)</p>
                  <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", lineHeight: "1.6" }}>
                    <strong>Egresso e Membro do Laboratório ATRIVM:</strong> Luis Miguel Pereira Lacerda<br/>
                    <strong>Recursos:</strong> Sem fomento, com recursos próprios.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)", marginBottom: "1rem" }}>Estágio de Pós-Doutorado</h3>
              <div className="card">
                <p style={{ fontWeight: "bold", color: "var(--color-text)", marginBottom: "0.5rem" }}>• O acervo de numismática romana do Museu Histórico Nacional (RJ): popularização científica das moedas augustanas</p>
                <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", lineHeight: "1.6" }}>
                  Universidade do Minho (Unidade de Arqueologia) – Portugal<br/>
                  <strong>Período:</strong> 01/10/23 – 31/03/24<br/>
                  <strong>Pesquisador:</strong> Prof. Dr. Carlos Eduardo da Costa Campos – UFMS<br/>
                  <strong>Supervisora:</strong> Profa. Dra. Fernanda Magalhães – UMinho
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Projetos Concluídos (2018 - 2021)</h2>
          <div className="divider" />
          <p style={{ fontSize: "0.95rem", color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>
            Registros anteriores à adoção do protocolo institucional atual.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
            {[
              "Catalogação de artefatos Pré-Históricos (Bolsa de Extensão 2021 - Clara Alice Nepomuceno)",
              "Descrição de artefatos Pré-Históricos (Bolsa de Extensão 2021 - João Pedro Nantes Carvalho)",
              "Repertório temático e tradução das defixiones (PIBIC 2021 - Leonardo Arguello Alves)",
              "Práticas de Ensino e Pesquisa no Museu de Arqueologia da UFMS (Extensão 2021)",
              "Estudos Interdisciplinares Parte II e Parte III (Ensino e Pesquisa - 2021)",
              "Ensino e Pesquisa em História Antiga: estudos de numismática (PIBIC 2020 - Luis Miguel Pereira Lacerda)",
              "Ensino e Pesquisa em História Antiga: interações entre China e Roma (Joalisson Souza)",
              "Desafios e novas perspectivas sobre a iconografia numismática (Pesquisa 2018)",
              "Base de dados para o repertório sobre a iconografia augustana (PIBIC CNPQ 2019-2020 - Emerson Ubinson)",
              "Ensino e Pesquisa em História Antiga através dos Memes (PIVIC 2018 - Martha Mandarino)",
              "Cursinho UFMS Polo CPCX (Extensão 2018)",
              "I Encontro Nacional do ATRIVM / UFMS e VIII Seminário de Pesquisa (Extensão 2019)",
            ].map((proj, idx) => (
              <div key={idx} style={{ padding: "0.75rem", borderLeft: "3px solid var(--color-gold)", background: "var(--color-bg-section)", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
                {proj}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
