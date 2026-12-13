const LINKS = {
  linkedin: "https://www.linkedin.com/in/fábio-andre-silva/",
  github: "https://github.com/OFabioSilvaa",
  email: "fabiosilvabh6@gmail.com",
  whatsapp: "https://wa.me/5531982071294",
  cv: "/assets/curriculo-fabio-silva.pdf",
};

const METRICS = [
  { value: "−87,5%", label: "no tempo do fechamento mensal do RCO", href: "#impacto" },
  { value: "5", label: "relatórios diários que rodam com um clique", href: "#impacto" },
  { value: "21", label: "tabelas documentadas para um agente de IA", href: "#experiencia" },
  { value: "98 mil", label: "pedidos analisados no projeto Olist", href: "#projetos" },
];

const RESULTS = [
  { processo: "Fechamento mensal do RCO", antes: "1h20", depois: "10 min", ganho: "−87,5%" },
  { processo: "Processamento de consultas no Snowflake", antes: "40 min", depois: "26 min", ganho: "−35%" },
  { processo: "Rotinas de análise automatizadas", antes: "2 h", depois: "30 min", ganho: "−75%" },
  { processo: "5 relatórios diários de acompanhamento", antes: "manual", depois: "2–8 min cada", ganho: "1 clique" },
  { processo: "Bases do comitê mensal", antes: "manual", depois: "~2 min", ganho: "validado" },
];

const EXPERIENCE = [
  {
    n: "01",
    period: "jul/2026 — atual",
    role: "Assistente de Crédito",
    team: "Retenção e Portabilidade",
    place: "Banco Mercantil · Belo Horizonte · híbrido",
    badges: ["−87,5% no fechamento", "5 relatórios automatizados", "agente de IA em uso"],
    title: "Dados no dia a dia do crédito consignado",
    bullets: [
      "RPA em Python para o fechamento mensal do RCO, com conciliação automática por instituição financeira: de 1h20 para 10 minutos.",
      "5 relatórios diários que eram montados à mão agora rodam com um clique, com backup e log de cada execução.",
      "Bases do comitê mensal atualizadas direto do Snowflake em cerca de 2 minutos, com validação antes de gravar.",
      "Agente de IA feito com o Gemini que transforma perguntas de negócio em SQL, apoiado em 21 tabelas documentadas e nas métricas oficiais dos dashboards. Passou em 10 de 10 testes antes de entrar em uso.",
      "Projeção do fechamento do mês, acompanhamento de duas BPOs de retenção e preparação dos comitês da área.",
    ],
    stack: ["SQL", "Snowflake", "Python", "Excel", "Gemini"],
  },
  {
    n: "02",
    period: "jul/2025 — jun/2026",
    role: "Estagiário em Dados",
    team: "Precificação de Crédito",
    place: "Banco Mercantil · Belo Horizonte · híbrido",
    badges: ["−35% no Snowflake", "−75% nas rotinas"],
    title: "SQL, automação e dashboards para precificação",
    bullets: [
      "Otimização de consultas SQL: processamento de 40 para 26 minutos.",
      "Rotinas de análise automatizadas com Python (Pandas) e RPA: de 2 horas para 30 minutos.",
      "Dashboards em Power BI (DAX) e Google Sheets para os indicadores de precificação.",
      "Monitoramento e logs de execução para rastrear as rotinas de dados.",
    ],
    stack: ["SQL", "Snowflake", "Python", "Power BI", "DAX"],
  },
];

const PROJECTS = [
  {
    n: "01",
    type: "dados",
    name: "Análise de vendas Olist",
    what: "98 mil pedidos de e-commerce, do CSV bruto ao insight: pipeline SQL em bronze, silver e gold, Excel com simulador de projeção de fechamento do mês e dashboard interativo.",
    findings: [
      "Atraso de mais de 7 dias derruba a nota média de 4,3 para 1,7.",
      "17 de 74 categorias fazem 80% da receita.",
      "No dia 15, a projeção de fechamento erra 5% a 6% em meses sem evento.",
    ],
    image: "/assets/olist-dashboard.png",
    stack: ["SQL", "DuckDB", "Excel", "Python", "HTML"],
    links: [
      { label: "abrir dashboard", href: "https://ofabiosilvaa.github.io/olist-analise-vendas/dashboard/" },
      { label: "ver código", href: "https://github.com/OFabioSilvaa/olist-analise-vendas" },
    ],
  },
  {
    n: "02",
    type: "dados",
    name: "Aurora Bank Enterprise Data Lab",
    what: "Um banco fictício com dados sintéticos, montado como um ambiente analítico de verdade: data marts de contratação, portabilidade, CRM, cobrança e churn, visão Cliente 360 e checagens de qualidade.",
    stack: ["PostgreSQL", "DuckDB", "SQL", "modelagem dimensional"],
    links: [{ label: "ver código", href: "https://github.com/OFabioSilvaa/aurora-bank-enterprise-data-lab" }],
  },
  {
    n: "03",
    type: "IA",
    name: "AI News Podcast",
    what: "Um podcast diário de notícias de IA que ninguém precisa apertar o botão: coleta por RSS, evita repetidas com DuckDB, escreve o roteiro com o Gemini, gera o áudio e entrega no Telegram.",
    stack: ["Python", "Gemini", "DuckDB", "GitHub Actions"],
    links: [{ label: "ver código", href: "https://github.com/OFabioSilvaa/ai-news-podcast" }],
  },
  {
    n: "04",
    type: "IA",
    name: "J.A.R.V.I.S., agente de IA para dados",
    what: "Um assistente que responde perguntas de negócio com SQL pronto e explicado, a partir do dicionário de dados e das regras de negócio. Apresentado de forma conceitual, sem dados internos.",
    stack: ["Gemini", "SQL", "engenharia de prompt"],
    links: [{ label: "ler o post", href: "https://www.linkedin.com/posts/f%C3%A1bio-andre-silva_dados-ia-sql-share-7455718522430775296-iw9Z" }],
  },
];

const TOOLS = [
  { step: "Coletar", items: ["SQL", "Snowflake", "Python", "APIs e RSS", "Selenium"] },
  { step: "Modelar", items: ["DuckDB", "PostgreSQL", "camadas bronze, silver, gold", "testes de qualidade"] },
  { step: "Analisar", items: ["Excel", "Pandas", "estatística", "projeção de resultados"] },
  { step: "Entregar", items: ["Power BI e DAX", "dashboards em HTML", "agentes de IA", "GitHub Actions"] },
];

const EDUCATION = [
  { what: "Pós-graduação em Data Analytics", where: "FIAP", when: "nov/2026 — dez/2027" },
  { what: "Tecnólogo em Análise e Desenvolvimento de Sistemas", where: "Centro Universitário UNA", when: "concluído em jul/2026" },
  { what: "Data Analyst Associate", where: "DataCamp", when: "2026" },
  { what: "CPA-ANBIMA", where: "ANBIMA", when: "" },
];

const READING = ["Storytelling com Dados", "Fluência em Dados e IA"];

const ext = { target: "_blank", rel: "noopener noreferrer" };

function SectionHead({ n, title, id }) {
  return (
    <header className="sec-head" id={id}>
      <span className="sec-n">{n}</span>
      <h2>{title}</h2>
    </header>
  );
}

function ResultsQuery() {
  return (
    <figure className="query" aria-label="Resultados das automações que construí">
      <figcaption className="query-head">
        <span className="query-comment">-- impacto das automações que construí</span>
        <code>
          <b>select</b> processo, antes, depois, ganho <b>from</b> meu_trabalho;
        </code>
      </figcaption>
      <table>
        <thead>
          <tr>
            <th scope="col">processo</th>
            <th scope="col">antes</th>
            <th scope="col">depois</th>
            <th scope="col">ganho</th>
          </tr>
        </thead>
        <tbody>
          {RESULTS.map((r) => (
            <tr key={r.processo}>
              <td>{r.processo}</td>
              <td className="num">{r.antes}</td>
              <td className="num">{r.depois}</td>
              <td className="num gain">{r.ganho}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="query-foot">{RESULTS.length} linhas · Banco Mercantil, 2025–2026</p>
    </figure>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className="top">
        <div className="shell top-inner">
          <a href="#inicio" className="mark">Fábio Silva <span>dados · Belo Horizonte (UTC−3)</span></a>
          <nav aria-label="Seções">
            <a href="#impacto"><i>01</i> Impacto</a>
            <a href="#experiencia"><i>02</i> Experiência</a>
            <a href="#projetos"><i>03</i> Projetos</a>
            <a href="#ferramentas"><i>04</i> Ferramentas</a>
            <a href="#contato"><i>05</i> Contato</a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section id="inicio" className="hero shell">
          <div className="hero-grid">
            <div>
              <p className="kicker">analista de dados · crédito consignado</p>
              <h1>Fábio Silva trabalha com dados no crédito do Banco Mercantil.</h1>
              <p className="lede">
                Escrevo o SQL, automatizo em Python o que alguém fazia à mão toda semana e projeto quanto o mês vai
                fechar. Um número só serve se alguém consegue decidir com ele.
              </p>
              <div className="actions">
                <a className="btn primary" href="#projetos">ver os projetos</a>
                <a className="btn" href={LINKS.cv} download>baixar currículo</a>
                <a className="btn" href={LINKS.github} {...ext}>GitHub</a>
                <a className="btn" href={LINKS.linkedin} {...ext}>LinkedIn</a>
              </div>
            </div>
            <img className="portrait" src="/assets/profile.jpg" alt="Foto de Fábio Silva" width="400" height="400" />
          </div>
          <ul className="metrics">
            {METRICS.map((m) => (
              <li key={m.label}>
                <a href={m.href}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="block shell">
          <SectionHead n="01" title="Impacto" id="impacto" />
          <ResultsQuery />
        </section>

        <section className="block shell">
          <SectionHead n="02" title="Experiência" id="experiencia" />
          <div className="cards">
            {EXPERIENCE.map((job) => (
              <article key={job.role} className="card job">
                <div className="card-top">
                  <span className="card-n">{job.n}</span>
                  <div>
                    <h3>{job.role} <span>· {job.team}</span></h3>
                    <p className="meta">{job.period} · {job.place}</p>
                  </div>
                </div>
                <ul className="badges">
                  {job.badges.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <p className="card-title">{job.title}</p>
                <ul className="bullets">
                  {job.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <ul className="tags">
                  {job.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="block shell">
          <SectionHead n="03" title="Projetos" id="projetos" />
          <p className="sec-lead">Feitos fora do expediente, com dados públicos. Os de dados e os de IA ficam separados por enquanto; a ideia é juntar os dois.</p>
          <div className="cards">
            {PROJECTS.map((p) => (
              <article key={p.name} className={`card project ${p.image ? "featured" : ""}`}>
                <div className="card-top">
                  <span className="card-n">{p.n}</span>
                  <div>
                    <span className={`type type-${p.type === "IA" ? "ia" : "dados"}`}>{p.type}</span>
                    <h3>{p.name}</h3>
                  </div>
                </div>
                <p className="what">{p.what}</p>
                {p.findings && (
                  <ul className="bullets">
                    {p.findings.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                )}
                {p.image && (
                  <a href={p.links[0].href} {...ext} className="shot">
                    <img src={p.image} alt={`Dashboard do projeto ${p.name}`} loading="lazy" />
                  </a>
                )}
                <ul className="tags">
                  {p.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <p className="plinks">
                  {p.links.map((l) => <a key={l.href} href={l.href} {...ext}>{l.label} →</a>)}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="block shell">
          <SectionHead n="04" title="Ferramentas" id="ferramentas" />
          <div className="tools">
            {TOOLS.map((t) => (
              <div key={t.step}>
                <h3>{t.step}</h3>
                <ul>{t.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="edu">
            <div>
              <h3>Formação e certificações</h3>
              <ul>
                {EDUCATION.map((e) => (
                  <li key={e.what}><b>{e.what}</b> · {e.where}{e.when && ` · ${e.when}`}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Lendo agora</h3>
              <ul>{READING.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="block shell contact">
          <SectionHead n="05" title="Contato" id="contato" />
          <p className="sec-lead">Para falar de dados, crédito ou IA aplicada, o caminho mais rápido é o e-mail.</p>
          <a className="email" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          <p className="contact-links">
            <a href={LINKS.linkedin} {...ext}>LinkedIn</a>
            <a href={LINKS.github} {...ext}>GitHub</a>
            <a href={LINKS.whatsapp} {...ext}>WhatsApp</a>
            <a href={LINKS.cv} download>Currículo (PDF)</a>
          </p>
        </section>
      </main>

      <footer className="foot shell">© 2026 Fábio Silva · Belo Horizonte</footer>
    </>
  );
}
