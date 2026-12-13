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
  { value: "1 mi", label: "transações modeladas em PostgreSQL no projeto de risco", href: "#projetos" },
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
    n: "02",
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
    n: "03",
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
    n: "04",
    type: "dados",
    name: "Aurora Bank Enterprise Data Lab",
    what: "Um banco fictício com dados sintéticos: data marts de contratação, portabilidade, CRM, cobrança e churn, visão Cliente 360 e checagens de qualidade.",
    stack: ["PostgreSQL", "SQL", "modelagem dimensional"],
    links: [{ label: "ver código", href: "https://github.com/OFabioSilvaa/aurora-bank-enterprise-data-lab" }],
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
    title: "Próximo: RAG sobre documentação de dados",
    text: "Um assistente que responde com base nos documentos da área, citando a fonte. É o projeto do segundo semestre de 2027, junto com a fase de IA generativa da pós.",
    href: "#metas",
    link: "ver as metas",
  },
];

const FIAP = [
  { n: "1", name: "Data Analytics", items: "storytelling, KPIs, modelagem dimensional, estatística", status: "cursando" },
  { n: "2", name: "Machine learning para negócios", items: "Python, scikit-learn, modelos de previsão", status: "próxima" },
  { n: "3", name: "Big Data para Analytics", items: "bancos relacionais e NoSQL, SQL, Spark, lakehouse", status: "" },
  { n: "4", name: "Soluções analíticas", items: "análise de negócio, dashboards avançados, ML em produção", status: "" },
  { n: "5", name: "Dashboards com IA generativa", items: "prompts, IA generativa no Power BI e Looker, agentes", status: "" },
];

const GOALS = [
  { n: "01", when: "T1 2027", text: "Fechar a fase 2 da FIAP e publicar um projeto de previsão com scikit-learn em dados de crédito." },
  { n: "02", when: "T1 2027", text: "Terminar Storytelling com Dados e Fluência em Dados e IA e aplicar os dois nos comitês da área." },
  { n: "03", when: "T2 2027", text: "Um dashboard completo em Power BI, com modelo dimensional e medidas DAX documentadas." },
  { n: "04", when: "T3 2027", text: "Projeto de RAG: assistente que responde sobre documentação de dados citando a fonte." },
  { n: "05", when: "T4 2027", text: "Concluir a pós e manter o GitHub com um projeto novo por trimestre." },
  { n: "06", when: "2028", text: "Entrar no mercado como analista de dados, júnior ou pleno, com IA aplicada." },
];

const TOOLS = [
  { step: "Data Analytics", fase: "fase 1", items: ["Excel", "estatística", "KPIs", "storytelling com dados", "projeção de resultados"] },
  { step: "Machine learning", fase: "fase 2", items: ["Python", "Pandas", "scikit-learn (em estudo)"] },
  { step: "Big Data", fase: "fase 3", items: ["SQL", "PostgreSQL", "Snowflake", "modelo relacional", "bronze, silver, gold"] },
  { step: "Soluções analíticas", fase: "fase 4", items: ["Power BI e DAX", "dashboards em HTML", "atualização automática", "GitHub Actions"] },
  { step: "IA generativa", fase: "fase 5", items: ["Gemini", "engenharia de prompt", "agentes", "RAG (em estudo)"] },
];

const EDUCATION = [
  { what: "Pós Tech em Data Analytics", where: "FIAP", when: "nov/2026 — dez/2027" },
  { what: "Tecnólogo em Análise e Desenvolvimento de Sistemas", where: "Centro Universitário UNA", when: "concluído em jul/2026" },
  { what: "Data Analyst Associate", where: "DataCamp", when: "2026" },
  { what: "CPA-ANBIMA", where: "ANBIMA", when: "" },
];

const READING = [
  { book: "Storytelling com Dados", page: "p. 91" },
  { book: "Fluência em Dados e IA", page: "p. 13" },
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
  ["estudos", "Estudos"],
  ["metas", "Metas 2027"],
  ["ferramentas", "Ferramentas"],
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
                Trabalho com dados e inteligência artificial aplicados ao crédito. Minha formação segue a Pós Tech em
                Data Analytics da FIAP: análise e storytelling, machine learning para negócios, big data, soluções
                analíticas e dashboards com IA generativa.
              </p>
              <ul className="chips">
                {["Storytelling e KPIs", "Machine Learning", "SQL e Big Data", "Power BI", "IA generativa"].map((c) => <li key={c}>{c}</li>)}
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
          <SectionHead n="04" title="Estudos" id="estudos" />
          <p className="sec-lead">Comecei em novembro de 2026 a Pós Tech em Data Analytics da FIAP: cinco fases, 360 horas, com previsão de término em dezembro de 2027. Cada fase vira pelo menos um projeto aqui.</p>
          <ol className="phases">
            {FIAP.map((f) => (
              <li key={f.n} className={f.status === "cursando" ? "now" : ""}>
                <span className="ph-n">fase {f.n}</span>
                <div>
                  <b>{f.name}</b>
                  <p>{f.items}</p>
                </div>
                {f.status && <span className="ph-status">{f.status}</span>}
              </li>
            ))}
          </ol>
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
              <ul>{READING.map((r) => <li key={r.book}>{r.book} <span className="muted">· {r.page}</span></li>)}</ul>
              <h3 className="mt">Fora da pós</h3>
              <ul><li>SQL com professor particular</li><li>Trilhas da Alura e do DataCamp</li></ul>
            </div>
          </div>
        </section>

        <section className="block shell">
          <SectionHead n="05" title="Metas 2027" id="metas" />
          <p className="sec-lead">2027 é o ano de preparar; 2028, o de entrar no mercado. As metas ficam públicas para eu ser cobrado.</p>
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

        <section className="block shell">
          <SectionHead n="06" title="Ferramentas" id="ferramentas" />
          <p className="sec-lead">Organizadas pelas cinco fases da pós da FIAP: o que já uso no trabalho e nos projetos, e o que estou estudando.</p>
          <div className="tools">
            {TOOLS.map((t) => (
              <div key={t.step}>
                <span className="ph-n">{t.fase}</span>
                <h3>{t.step}</h3>
                <ul>{t.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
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
