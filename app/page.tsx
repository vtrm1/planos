const navigation = [
  { label: "Serviços", href: "#servicos" },
  { label: "Planos", href: "#planos" },
  { label: "Clientes", href: "#clientes" },
  { label: "Contato", href: "#contato" },
];

const services = [
  {
    title: "Planejamento Estratégico",
    description:
      "Diagnóstico completo, definição de objetivos e criação de planos de ação para acelerar resultados.",
  },
  {
    title: "Operação Data-Driven",
    description:
      "Dashboards, KPIs e rotinas de acompanhamento que transformam dados em decisões diárias.",
  },
  {
    title: "Experiência do Cliente",
    description:
      "Mapeamento de jornadas, treinamento e estruturação de playbooks para encantamento em escala.",
  },
  {
    title: "Go-to-market",
    description:
      "Estratégias de aquisição, posicionamento e ofertas sob medida para cada estágio do negócio.",
  },
];

const plans = [
  {
    name: "Essencial",
    price: "R$ 890",
    periodicity: "por mês",
    highlight: false,
    features: [
      "Sessão inicial de diagnóstico",
      "Plano de ação bimestral",
      "Acesso a templates exclusivos",
      "Suporte por e-mail em 48h",
    ],
  },
  {
    name: "Crescimento",
    price: "R$ 1.490",
    periodicity: "por mês",
    highlight: true,
    features: [
      "Workshops mensais com a liderança",
      "Squad sob demanda até 12h/mês",
      "Revisões quinzenais de indicadores",
      "Canal direto via Slack",
    ],
  },
  {
    name: "Scale",
    price: "Sob consulta",
    periodicity: "",
    highlight: false,
    features: [
      "OKRs e governança completa",
      "Sprints semanais com time dedicado",
      "Suporte 24/7 e war room",
      "Integrações personalizadas",
    ],
  },
];

const testimonials = [
  {
    quote:
      "Redesenhamos nossos processos comerciais e dobramos a taxa de conversão em 5 meses.",
    name: "Marina Torres",
    role: "Head de Vendas, FluxoPay",
  },
  {
    quote:
      "Os dashboards entregues trouxeram clareza absoluta ao planejamento. Hoje executamos com foco e ritmo.",
    name: "Lucas Rezende",
    role: "COO, Habitat Labs",
  },
  {
    quote:
      "O time entendeu rapidamente nosso contexto e nos guiou na construção de uma operação escalável.",
    name: "Ana Paula Rocha",
    role: "CEO, NovaMente",
  },
];

export default function HomePage() {
  return (
    <>
      <header className="navbar">
        <div className="container">
          <span className="logo">planos.</span>
          <nav>
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <a className="primary-link" href="#contato">
            Fale com a gente
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="container hero-content">
            <div className="hero-copy">
              <p className="eyebrow">Consultoria para empresas ambiciosas</p>
              <h1>
                Planos estratégicos que conectam visão, execução e resultados reais.
              </h1>
              <p className="lead">
                Conduzimos times de marketing, vendas e operações com rituais, indicadores e
                experimentos que liberam crescimento sustentável.
              </p>
              <div className="hero-actions">
                <a className="primary-link" href="#planos">
                  Ver planos
                </a>
                <a className="ghost-link" href="#servicos">
                  Entenda nossa abordagem
                </a>
              </div>
              <ul className="hero-highlights">
                <li>+80 projetos concluídos</li>
                <li>Equipe multidisciplinar</li>
                <li>Metodologia proprietária</li>
              </ul>
            </div>
            <div className="hero-card">
              <div className="card-header">
                <span>Roadmap dos próximos 90 dias</span>
                <span className="status">atualizado</span>
              </div>
              <ul className="roadmap">
                <li>
                  <strong>Semana 1</strong>
                  <span>Imersão com lideranças e coleta de dados</span>
                </li>
                <li>
                  <strong>Semana 3</strong>
                  <span>Modelagem de oportunidades e metas trimestrais</span>
                </li>
                <li>
                  <strong>Semana 6</strong>
                  <span>Implementação dos rituais e dashboards</span>
                </li>
                <li>
                  <strong>Semana 9</strong>
                  <span>Revisão de resultados e ajustes de rota</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="servicos">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Como ajudamos</p>
              <h2>Consultoria hands-on para acelerar decisões</h2>
              <p>
                Atuamos lado a lado com o seu time, construindo frameworks claros, metas mensuráveis e
                cadências que mantêm todos alinhados ao crescimento.
              </p>
            </div>
            <div className="grid">
              {services.map((service) => (
                <article className="card" key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section accent" id="planos">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Planos</p>
              <h2>Escolha o formato ideal para o seu momento</h2>
              <p>
                Do diagnóstico ágil à estruturação completa de operações, nossos planos se adaptam à
                maturidade e ao ritmo do seu negócio.
              </p>
            </div>
            <div className="pricing">
              {plans.map((plan) => (
                <article
                  className={`pricing-card${plan.highlight ? " highlight" : ""}`}
                  key={plan.name}
                >
                  <header>
                    <h3>{plan.name}</h3>
                    <p>
                      <span className="price">{plan.price}</span>
                      {plan.periodicity && <span className="period">{plan.periodicity}</span>}
                    </p>
                  </header>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <a className="primary-link" href="#contato">
                    Quero este plano
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="clientes">
          <div className="container testimonials">
            <div className="section-heading">
              <p className="eyebrow">Resultados reais</p>
              <h2>Parceiros que confiam na nossa metodologia</h2>
            </div>
            <div className="testimonial-grid">
              {testimonials.map((testimonial) => (
                <figure key={testimonial.name}>
                  <blockquote>{testimonial.quote}</blockquote>
                  <figcaption>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section cta" id="contato">
          <div className="container cta-content">
            <div>
              <p className="eyebrow">Pronto para dar o próximo passo?</p>
              <h2>Vamos construir o plano que sua empresa precisa.</h2>
              <p>
                Envie uma mensagem e receba um diagnóstico gratuito para entender como acelerar seus
                resultados nas próximas semanas.
              </p>
            </div>
            <form className="cta-form">
              <label htmlFor="nome">Nome</label>
              <input id="nome" name="nome" placeholder="Seu nome" required />

              <label htmlFor="email">E-mail corporativo</label>
              <input id="email" type="email" name="email" placeholder="voce@empresa.com" required />

              <label htmlFor="mensagem">Mensagem</label>
              <textarea
                id="mensagem"
                name="mensagem"
                placeholder="Conte-nos sobre seus desafios e metas"
                rows={4}
                required
              />

              <button type="submit">Receber diagnóstico</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <span className="logo">planos.</span>
          <p>
            © {new Date().getFullYear()} Planos. Consultoria estratégica para negócios que desejam
            crescer com previsibilidade.
          </p>
        </div>
      </footer>
    </>
  );
}
