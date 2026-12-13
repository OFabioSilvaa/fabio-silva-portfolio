const LINKS = {
  linkedin: "https://www.linkedin.com/in/fábio-andre-silva/",
  github: "https://github.com/OFabioSilvaa",
  email: "fabiosilvabh6@gmail.com",
  whatsapp: "https://wa.me/5531982071294",
  cv: "/assets/curriculo-fabio-silva.pdf",
};

const METRICS = [
  { value: "−87,5%", label: "no tempo do fechamento mensal do RCO", href: "#experiencia" },
  { value: "5", label: "relatórios diários que rodam com um clique", href: "#experiencia" },
  { value: "14/14", label: "ataques de SQL bloqueados pelo agente de IA com RAG", href: "#projetos" },
  { value: "1 h", label: "intervalo em que o Radar do Crédito se atualiza sozinho", href: "#ia" },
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
    type: "IA",
    name: "Agente de Dados de Crédito",
    what: "Agente de IA generativa com RAG: a pergunta em português vira SQL no PostgreSQL, com resposta explicada e as fontes citadas. O Gemini escreve a consulta a partir do dicionário de dados, das métricas oficiais e das regras de negócio.",
    findings: [
      "Busca acha o documento certo em 20 de 20 perguntas de avaliação (90% já entre os 3 primeiros).",
      "Três travas de segurança: 14 de 14 ataques de SQL bloqueados e banco só de leitura.",
      "Autocorreção, modo sem IA e avaliação automática no GitHub Actions a cada mudança.",
    ],
    image: "/assets/agente-dados.png",
    stack: ["Gemini", "RAG", "BM25 e embeddings", "PostgreSQL", "Python", "Streamlit"],
    links: [
      { label: "abrir demonstração", href: "https://ofabiosilvaa.github.io/agente-dados-credito/" },
      { label: "ver código", href: "https://github.com/OFabioSilvaa/agente-dados-credito" },
    ],
  },
  {
    n: "02",
    type: "IA",
    name: "Radar do Crédito",
    what: "Painel que se atualiza sozinho: juros do consignado, Selic, IPCA e dólar puxados da API do Banco Central de hora em hora nos dias úteis, com um boletim escrito pelo Gemini e o dólar ao vivo a cada 30 segundos.",
    findings: [
      "Sem servidor e sem custo: GitHub Actions agenda, Python busca, GitHub Pages publica.",
      "Se a IA falhar, o boletim é montado por regras e o painel continua no ar.",
      "Juro real, spread entre linhas e variação em 12 meses calculados a cada rodada.",
    ],
    image: "/assets/radar-credito.png",
    stack: ["Python", "API do BCB", "Gemini", "GitHub Actions", "Chart.js"],
    links: [
      { label: "abrir o radar", href: "https://ofabiosilvaa.github.io/radar-credito/" },
      { label: "ver código", href: "https://github.com/OFabioSilvaa/radar-credito" },
    ],
  },
  {
    n: "03",
    type: "dados",
    name: "Risco de crédito em SQL",
    what: "682 empréstimos e 1 milhão de transações de um banco real (dados públicos Berka) num modelo relacional em PostgreSQL. Nove análises em SQL, cada uma explicando por que foi feita assim e qual alternativa foi descartada.",
    findings: [
      "Contas no quartil de menor saldo antes do empréstimo inadimplem 31%; as demais, de 3% a 6%.",
      "Parcela acima de 21% da renda: 21,8% de inadimplência, contra 4,7%.",
      "Uma política simples recusaria 32% dos pedidos e pegaria 68% dos inadimplentes.",
    ],
    image: "/assets/credito-sql.png",
    stack: ["PostgreSQL", "SQL", "modelagem relacional", "Python", "Chart.js"],
    links: [
      { label: "abrir dashboard", href: "https://ofabiosilvaa.github.io/analise-credito-sql/dashboard/" },
      { label: "ver código", href: "https://github.com/OFabioSilvaa/analise-credito-sql" },
    ],
  },
  {
    n: "04",
    type: "dados",
    name: "Análise de vendas Olist",
    what: "98 mil pedidos de e-commerce, do CSV bruto ao insight: pipeline SQL em bronze, silver e gold, Excel com simulador de projeção de fechamento do mês e dashboard interativo.",
    findings: [
      "Atraso de mais de 7 dias derruba a nota média de 4,3 para 1,7.",
      "17 de 74 categorias fazem 80% da receita.",
    ],
    image: "/assets/olist-dashboard.png",
    stack: ["SQL", "Excel", "Python", "HTML"],
    links: [
      { label: "abrir dashboard", href: "https://ofabiosilvaa.github.io/olist-analise-vendas/dashboard/" },
      { label: "ver código", href: "https://github.com/OFabioSilvaa/olist-analise-vendas" },
    ],
  },
  {
    n: "05",
    type: "IA",
    name: "AI News Podcast",
    what: "Podcast diário de notícias de IA sem ninguém apertar o botão: coleta por RSS, roteiro escrito pelo Gemini, áudio gerado e entregue no Telegram.",
    stack: ["Python", "Gemini", "GitHub Actions"],
    links: [{ label: "ver código", href: "https://github.com/OFabioSilvaa/ai-news-podcast" }],
  },
];

const AI = [
  {
    title: "Pergunta em português, SQL de volta",
    text: "O J.A.R.V.I.S. lê o dicionário de dados e as regras de negócio e devolve a consulta pronta e explicada. Feito no Gemini, que é a ferramenta liberada no meu trabalho. Passou em 10 de 10 testes antes de entrar em uso.",
    href: "https://www.linkedin.com/posts/f%C3%A1bio-andre-silva_dados-ia-sql-share-7455718522430775296-iw9Z",
    link: "ler o post",
  },
  {
    title: "Dados que se atualizam e se explicam",
    text: "No Radar do Crédito a IA não inventa número: os indicadores vêm calculados da API do Banco Central e o modelo só escreve o resumo. Se ele falhar, entra um texto por regras.",
    href: "#projetos",
    link: "ver o projeto",
  },
  {
    title: "Rotina que roda sozinha",
    text: "No AI News Podcast a coleta, o roteiro, o áudio e a entrega acontecem todo dia num agendamento gratuito. O trabalho humano fica em revisar o que a máquina produziu.",
    href: "https://github.com/OFabioSilvaa/ai-news-podcast",
    link: "ver código",
  },
  {
    title: "RAG com fonte citada",
    text: "No Agente de Dados de Crédito a IA consulta a documentação antes de escrever o SQL e mostra quais documentos usou. Três travas impedem qualquer escrita no banco, e 20 perguntas de referência medem a qualidade.",
    href: "https://ofabiosilvaa.github.io/agente-dados-credito/",
    link: "abrir demonstração",
  },
];

const GOALS = [
  { n: "01", when: "1º semestre", text: "Modelos de previsão com machine learning aplicados a risco e retenção de crédito." },
  { n: "02", when: "1º semestre", text: "Dashboards em Power BI com modelo dimensional e medidas DAX documentadas." },
  { n: "03", when: "2º semestre", text: "Levar o agente de dados para os dashboards: perguntas em linguagem natural dentro do Power BI e do Looker." },
  { n: "04", when: "2º semestre", text: "Conclusão da Pós Tech em Data Analytics na FIAP." },
];

const SKILLS = [
  { step: "Análise e negócio", items: ["KPIs e indicadores", "estatística", "projeção de resultados", "storytelling com dados", "Excel"] },
  { step: "Dados e SQL", items: ["SQL avançado", "Snowflake", "PostgreSQL", "modelagem relacional e dimensional", "qualidade de dados"] },
  { step: "Python e ML", items: ["Pandas", "automação e RPA", "APIs", "scikit-learn"] },
  { step: "BI e entrega", items: ["Power BI e DAX", "dashboards web", "GitHub Actions", "documentação"] },
  { step: "IA generativa", items: ["Gemini", "engenharia de prompt", "texto para SQL", "RAG e agentes"] },
];

const EDUCATION = [
  { what: "Pós-graduação em Data Analytics", where: "FIAP", when: "em andamento · conclusão em dez/2027" },
  { what: "Graduação em Análise e Desenvolvimento de Sistemas", where: "Centro Universitário UNA", when: "concluída em jul/2026" },
];

const CERTS = [
  "Data Analyst Associate · DataCamp",
  "IA Generativa do Zero ao Avançado · Udemy",
  "SQL para Análise de Dados · Udemy",
];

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


const NAV = [
  ["experiencia", "Experiência"],
  ["projetos", "Projetos"],
  ["ia", "IA"],
  ["competencias", "Competências"],
  ["formacao", "Formação"],
  ["metas", "Metas 2027"],
  ["contato", "Contato"],
];

const BETWEEN = ["Antes disso, a base: SQL e automação na precificação."];

function Icon({ name }) {
  if (name === "linkedin")
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/></svg>
    );
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className="top">
        <div className="shell top-inner">
          <a href="#inicio" className="mark">Fábio Silva <span>analista de dados · Belo Horizonte (UTC−3)</span></a>
          <nav aria-label="Seções">
            {NAV.map(([id, label], i) => (
              <a key={id} href={`#${id}`}><i>{String(i + 1).padStart(2, "0")}</i> {label}</a>
            ))}
          </nav>
          <a className="top-cta" href={LINKS.linkedin} {...ext}>LinkedIn ↗</a>
        </div>
      </header>

      <main id="conteudo">
        <section id="inicio" className="hero shell">
          <div className="hero-grid">
            <div>
              <p className="kicker">
                <span className="dot" aria-hidden="true"></span> Belo Horizonte, Brasil
                <a className="ico" href={LINKS.github} {...ext} aria-label="GitHub"><Icon name="github" /></a>
                <a className="ico" href={LINKS.linkedin} {...ext} aria-label="LinkedIn"><Icon name="linkedin" /></a>
              </p>
              <h1>Fábio Silva<span className="role">Data Analyst & IA</span></h1>
              <p className="lede">
                Trabalho com dados e IA aplicados ao crédito: SQL, modelagem, automação de rotinas, projeção de
                resultados e agentes de IA que transformam dados em decisão de negócio.
              </p>
              <ul className="chips">
                {["SQL", "Python", "Snowflake", "PostgreSQL", "Power BI", "Machine Learning", "IA generativa"].map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
            <img className="portrait" src="/assets/profile.jpg" alt="Foto de Fábio Silva" width="400" height="400" />
          </div>
          <a className="live" href="https://ofabiosilvaa.github.io/radar-credito/" {...ext}>
            <span className="live-tag"><span className="dot" aria-hidden="true"></span> ao vivo</span>
            <span><b>Radar do Crédito:</b> juros do consignado, Selic e dólar atualizados sozinhos, com resumo escrito por IA.</span>
            <span className="arrow" aria-hidden="true">→</span>
          </a>
          <div className="actions">
            <a className="btn primary" href="#experiencia">ir direto ao trabalho</a>
            <a className="btn" href={LINKS.github} {...ext}>ver código no GitHub</a>
            <a className="btn" href={LINKS.cv} download>baixar currículo</a>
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
          <p className="metrics-note">O contexto de cada número está mais abaixo.</p>
        </section>

        <section className="block shell">
          <SectionHead n="01" title="Experiência" id="experiencia" />
          <p className="sec-lead">Trabalho que roda todo mês, não só no dia da apresentação.</p>
          <ResultsQuery />
          <div className="cards stack">
            {EXPERIENCE.map((job, j) => (
              <div key={job.role}>
                {j > 0 && BETWEEN[j - 1] && <p className="between">{BETWEEN[j - 1]}</p>}
                <article className="card job">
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
                  <ol className="sub">
                    {job.bullets.map((b, i) => (
                      <li key={b}><span>{Number(job.n)}.{i + 1}</span>{b}</li>
                    ))}
                  </ol>
                  <ul className="tags">
                    {job.stack.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </article>
              </div>
            ))}
          </div>
        </section>

        <section className="block shell">
          <SectionHead n="02" title="Projetos" id="projetos" />
          <p className="sec-lead">Feitos fora do expediente, só com dados públicos. Cada um tem o código e o porquê das decisões.</p>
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
                    <img src={p.image} alt={`Tela do projeto ${p.name}`} loading="lazy" />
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
          <p className="all-repos"><a href={`${LINKS.github}?tab=repositories`} {...ext}>todos os repositórios no GitHub →</a></p>
        </section>

        <section className="block shell">
          <SectionHead n="03" title="IA aplicada a dados" id="ia" />
          <p className="sec-lead">IA entra onde economiza tempo e o resultado pode ser conferido. O número vem do dado; o modelo ajuda a perguntar e a explicar.</p>
          <div className="grid2">
            {AI.map((a) => (
              <div key={a.title} className="card service">
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                <a href={a.href} {...(a.href.startsWith("#") ? {} : ext)}>{a.link} →</a>
              </div>
            ))}
          </div>
        </section>

        <section className="block shell">
          <SectionHead n="04" title="Competências" id="competencias" />
          <p className="sec-lead">Do dado bruto à decisão: o que uso no trabalho e nos projetos.</p>
          <div className="tools">
            {SKILLS.map((t) => (
              <div key={t.step}>
                <h3>{t.step}</h3>
                <ul>{t.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="block shell">
          <SectionHead n="05" title="Formação" id="formacao" />
          <div className="edu">
            <ul className="degrees">
              {EDUCATION.map((e) => (
                <li key={e.what}>
                  <b>{e.what}</b>
                  <span>{e.where} · {e.when}</span>
                </li>
              ))}
            </ul>
            <div>
              <h3>Certificações</h3>
              <ul>{CERTS.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="block shell">
          <SectionHead n="06" title="Metas 2027" id="metas" />
          <p className="sec-lead">Onde quero aprofundar no próximo ano.</p>
          <ol className="goals">
            {GOALS.map((g) => (
              <li key={g.n}>
                <span className="g-n">{g.n}</span>
                <span className="g-when">{g.when}</span>
                <p>{g.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="block shell contact">
          <SectionHead n="07" title="Contato" id="contato" />
          <p className="sec-lead">Quer conversar sobre dados de crédito, SQL ou IA aplicada? Escolha o canal.</p>
          <div className="actions">
            <a className="btn primary" href={`mailto:${LINKS.email}`}>e-mail</a>
            <a className="btn" href={LINKS.linkedin} {...ext}>LinkedIn</a>
            <a className="btn" href={LINKS.github} {...ext}>GitHub</a>
            <a className="btn" href={LINKS.whatsapp} {...ext}>WhatsApp</a>
            <a className="btn" href={LINKS.cv} download>currículo (PDF)</a>
          </div>
          <a className="email" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
        </section>
      </main>

      <footer className="foot shell">
        <p>Site feito com ajuda de IA. O trabalho descrito nele foi feito por mim.</p>
        <p>© 2026 Fábio Silva · Belo Horizonte</p>
      </footer>
    </>
  );
}
