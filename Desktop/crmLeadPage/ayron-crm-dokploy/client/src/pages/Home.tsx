import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  ChevronDown,
  CircleHelp,
  Infinity,
  LayoutDashboard,
  Menu,
  MessageCircle,
  MessagesSquare,
  Phone,
  Send,
  Sparkles,
  UsersRound,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion, type Variants } from "framer-motion";

const plans = [
  {
    name: "Pro",
    eyebrow: "Para começar com tudo",
    price: "179,90",
    description: "Organize suas conversas e coloque as automações para trabalhar.",
    featured: false,
    features: [
      { title: "Disparos ilimitados", description: "Envie campanhas sem limite de volume." },
      { title: "Contas de WhatsApp ilimitadas", description: "Conecte várias linhas à sua operação." },
      { title: "Usuários ilimitados", description: "Inclua toda a equipe sem limite de acessos." },
      { title: "CRM e automações", description: "Organize contatos e automatize tarefas repetitivas." },
    ],
    cta: "Quero esse plano",
  },
  {
    name: "Premium",
    eyebrow: "Mais inteligência no dia a dia",
    price: "249,90",
    description: "Tudo do Pro, com IA e controle mensal de gastos.",
    featured: true,
    features: [
      { title: "Tudo do Pro", description: "Inclui CRM, automações e recursos ilimitados do Pro." },
      { title: "IA Anthropic Claude Sonnet 5", description: "Respostas de conversa com o modelo Claude Sonnet 5 da Anthropic." },
      { title: "Limite mensal de gasto em IA", description: "Controle o uso de IA com um limite mensal." },
      { title: "Mais velocidade para atender", description: "Reduza tarefas manuais e agilize respostas." },
    ],
    cta: "Quero esse plano",
  },
  {
    name: "Ultra",
    eyebrow: "Para escalar com IA",
    price: "590,90",
    description: "Toda a operação, com respostas de IA sem limite para seus usuários.",
    featured: false,
    features: [
      { title: "Tudo do Premium", description: "Inclui todos os recursos dos planos anteriores." },
      { title: "Respostas de IA sem limite", description: "Atenda seus usuários sem limite mensal de respostas." },
      { title: "Disparos e conexões ilimitados", description: "Escalone campanhas e conecte várias contas." },
      { title: "Usuários ilimitados", description: "Inclua todo o time sem limite de acessos." },
    ],
    cta: "Quero esse plano",
  },
];

const featureTabs = [
  {
    id: "inbox",
    title: "Caixa de entrada",
    icon: MessagesSquare,
    heading: "Toda conversa, no seu lugar.",
    body: "Tenha uma visão organizada dos atendimentos e mantenha o contexto à mão enquanto sua equipe conversa pelo WhatsApp.",
    panelTitle: "Caixa de entrada",
    tag: "Conversas em andamento",
    message: "Oi! Vi o produto de vocês e queria saber mais.",
    response: "Olá, Ana! Que bom receber sua mensagem. Como podemos ajudar?",
  },
  {
    id: "crm",
    title: "CRM e funil",
    icon: LayoutDashboard,
    heading: "Do primeiro oi ao próximo passo.",
    body: "Organize oportunidades com uma visão clara da jornada e ajude seu time a manter cada conversa em movimento.",
    panelTitle: "CRM de conversas",
    tag: "Oportunidade atualizada",
    message: "Tenho interesse em receber uma proposta.",
    response: "Perfeito! Vou registrar seu interesse para nosso time continuar o atendimento.",
  },
  {
    id: "automation",
    title: "Automações",
    icon: Workflow,
    heading: "Tire tarefas repetitivas do caminho.",
    body: "Crie fluxos para organizar a rotina de atendimento e dar continuidade às conversas com mais agilidade.",
    panelTitle: "Fluxo de automação",
    tag: "Fluxo ativo",
    message: "Quero receber novidades e condições especiais.",
    response: "Mensagem recebida. Seu contato foi encaminhado para a etapa certa.",
  },
  {
    id: "ai",
    title: "Inteligência artificial",
    icon: Bot,
    heading: "IA que acompanha o seu atendimento.",
    body: "Escolha o plano de IA que faz sentido para sua operação: com limite mensal de gasto ou respostas sem limite para seus usuários.",
    panelTitle: "Assistente de IA",
    tag: "Assistente disponível",
    message: "Vocês atendem também pelo WhatsApp?",
    response: "Sim! Nossa equipe atende por aqui. Quer saber como funciona?",
  },
];

const faqs = [
  {
    question: "O que está incluído em todos os planos?",
    answer: "Todos incluem disparos ilimitados, conexão de contas do WhatsApp ilimitadas e usuários ilimitados. Os planos também apresentam recursos de CRM e automação.",
  },
  {
    question: "Como funciona o limite de gasto com IA no Premium?",
    answer: "O plano Premium inclui IA com limite de gasto mensal. Assim, o uso de IA fica dentro de uma faixa de gasto mensal definida para o plano.",
  },
  {
    question: "O plano Ultra tem respostas de IA ilimitadas?",
    answer: "O plano Ultra inclui respostas de IA sem limite para seus usuários, além dos recursos dos planos Pro e Premium.",
  },
  {
    question: "Qual IA o Ayron CRM usa para conversar com os clientes?",
    answer: "A IA de conversação usa Anthropic Claude Sonnet 5. Ela está disponível nos planos Premium, com limite mensal de gasto em IA, e Ultra, com respostas sem limite.",
  },
  {
    question: "Posso conectar mais de uma conta de WhatsApp?",
    answer: "Sim. Os planos Pro, Premium e Ultra incluem conexão de contas de WhatsApp ilimitadas.",
  },
  {
    question: "O preço do plano Ultra já está definido?",
    answer: "Sim. O plano Ultra custa R$ 590,90 por mês.",
  },
];

const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] as const } },
};

const whatsappLink = (message: string) => `https://wa.me/5561920051259?text=${encodeURIComponent(message)}`;

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand ${light ? "brand-light" : ""}`} href="#inicio" aria-label="Ayron CRM para WhatsApp, início">
      <img className="brand-logo-image" src="/ayron-tecnologia.png" alt="Ayron Tecnologia" />
      <span className="brand-product-name"><b>Ayron CRM</b><small>para WhatsApp</small></span>
    </a>
  );
}

function ProductPreview({ activeFeature }: { activeFeature: (typeof featureTabs)[number] }) {
  const Icon = activeFeature.icon;
  return (
    <motion.div
      key={activeFeature.id}
      className="product-window"
      initial={{ opacity: 0, y: 12, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      aria-live="polite"
    >
      <div className="window-topbar">
        <div className="window-dots"><i /><i /><i /></div>
        <div className="window-address"><span className="address-lock">●</span> Ayron CRM</div>
        <div className="window-avatar">A</div>
      </div>
      <div className="product-app">
        <aside className="app-rail" aria-label="Menu de demonstração">
          <div className="rail-logo">A</div>
          <div className="rail-icon rail-active"><MessagesSquare size={16} /></div>
          <div className="rail-icon"><UsersRound size={16} /></div>
          <div className="rail-icon"><Workflow size={16} /></div>
          <div className="rail-icon"><LayoutDashboard size={16} /></div>
        </aside>
        <div className="inbox-list">
          <div className="inbox-heading"><span>{activeFeature.panelTitle}</span><span className="inbox-add">+</span></div>
          <div className="inbox-search">⌕ &nbsp; Buscar conversa</div>
          <div className="conversation conversation-active"><span className="avatar avatar-lilac">AS</span><span className="conversation-copy"><b>Ana Souza</b><small>Oi! Vi o produto de vocês...</small></span><small className="conversation-time">agora</small></div>
          <div className="conversation"><span className="avatar avatar-peach">ML</span><span className="conversation-copy"><b>Marcos Lima</b><small>Obrigado pelo retorno!</small></span><small className="conversation-time">10:24</small></div>
          <div className="conversation"><span className="avatar avatar-mint">RC</span><span className="conversation-copy"><b>Rafa Costa</b><small>Queria conhecer melhor.</small></span><small className="conversation-time">09:58</small></div>
          <div className="conversation"><span className="avatar avatar-blue">JP</span><span className="conversation-copy"><b>João Pedro</b><small>Perfeito, combinado.</small></span><small className="conversation-time">ontem</small></div>
        </div>
        <div className="chat-panel">
          <div className="chat-header"><span className="avatar avatar-lilac">AS</span><span><b>Ana Souza</b><small>WhatsApp · atendimento</small></span><span className="chat-status"><i /> Aberta</span></div>
          <div className="chat-content">
            <div className="chat-date">Hoje</div>
            <div className="chat-bubble chat-in">{activeFeature.message}<small>10:31</small></div>
            <div className="chat-bubble chat-out">{activeFeature.response}<small>10:32</small></div>
            <div className="ai-status"><Sparkles size={12} /> {activeFeature.tag}</div>
          </div>
          <div className="chat-compose"><span>Escreva uma mensagem...</span><span className="compose-send"><Send size={14} /></span></div>
        </div>
        <aside className="contact-panel">
          <div className="contact-top"><span>Contato</span><span>•••</span></div>
          <div className="contact-avatar">AS</div>
          <b>Ana Souza</b>
          <small>Nova oportunidade</small>
          <div className="contact-divider" />
          <div className="contact-field"><small>Etapa</small><span>Em conversa <ChevronDown size={11} /></span></div>
          <div className="contact-field"><small>Responsável</small><span><span className="mini-avatar">A</span> Time comercial</span></div>
          <div className="contact-note"><Sparkles size={12} /> Acompanhe cada conversa de perto.</div>
        </aside>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("inbox");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const activeFeature = featureTabs.find((item) => item.id === activeTab) ?? featureTabs[0];
  const ActiveFeatureIcon = activeFeature.icon;

  const closeMobile = () => setMobileOpen(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell" id="inicio">
        <header className="site-header">
          <div className="nav-wrap">
            <BrandMark />
            <nav className={`main-nav ${mobileOpen ? "nav-open" : ""}`} aria-label="Navegação principal">
              <a href="#recursos" onClick={closeMobile}>Recursos</a>
              <a href="#como-funciona" onClick={closeMobile}>Como funciona</a>
              <a href="#planos" onClick={closeMobile}>Planos</a>
              <a href="#duvidas" onClick={closeMobile}>Dúvidas</a>
            </nav>
            <div className="nav-actions">
              <a className="nav-link" href={whatsappLink("Olá! Gostaria de conhecer o Ayron CRM para WhatsApp.")} target="_blank" rel="noreferrer">Falar no WhatsApp <ArrowUpRight size={14} /></a>
              <a className="button button-dark button-small" href="/login">Login</a>
            </div>
            <button className="menu-toggle" type="button" aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </header>

        <main>
          <section className="hero-section">
            <div className="hero-glow hero-glow-left" />
            <div className="hero-glow hero-glow-right" />
            <motion.div className="hero-content" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } } }}>
              <motion.div className="eyebrow hero-eyebrow" variants={reveal}><span className="eyebrow-icon"><Sparkles size={13} /></span> CRM + automação para WhatsApp</motion.div>
              <motion.h1 className="typing-headline" variants={reveal}>CRM para WhatsApp com <span className="highlight-word">automação e IA.</span></motion.h1>
              <motion.p className="hero-description" variants={reveal}>Organize seu atendimento no WhatsApp com CRM e automações. Nos planos Premium e Ultra, use IA para apoiar respostas e acompanhe oportunidades com o time inteiro.</motion.p>
              <motion.div className="hero-actions" variants={reveal}>
                <a className="button button-dark" href="#planos">Encontrar meu plano <ArrowRight size={16} /></a>
                <a className="button button-light" href="#recursos">Conhecer recursos <ArrowDown size={15} /></a>
              </motion.div>
              <motion.div className="hero-note" variants={reveal}><span className="note-spark"><Zap size={13} fill="currentColor" /></span> Sem limite de usuários. Sem limite de conexões.</motion.div>
            </motion.div>
            <motion.div className="hero-product-wrap" initial={reduceMotion ? false : { opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              <div className="float-label float-label-left"><span className="float-icon float-icon-green"><Infinity size={15} /></span><span><b>Sem limites</b><small>para o seu time</small></span></div>
              <div className="float-label float-label-right"><span className="float-icon float-icon-yellow"><Sparkles size={15} /></span><span><b>Mais conexão</b><small>menos repetição</small></span></div>
              <ProductPreview activeFeature={featureTabs[0]} />
            </motion.div>
            <div className="hero-bottom"><span>UMA OPERAÇÃO MAIS LEVE COMEÇA COM UMA BOA CONVERSA</span><span className="scroll-cue">Role para explorar <ArrowDown size={13} /></span></div>
            <div className="hero-marquee" role="marquee" aria-label="Seu cliente não pode ficar sem respostas, pois seu concorrente responde.">
              <div className="hero-marquee-track">
                <span className="hero-marquee-copy"><i aria-hidden="true" />Seu cliente não pode ficar sem respostas, pois seu concorrente responde.</span>
                <span className="hero-marquee-copy" aria-hidden="true"><i />Seu cliente não pode ficar sem respostas, pois seu concorrente responde.</span>
              </div>
            </div>
          </section>

          <section className="value-strip" aria-label="Resumo dos benefícios">
            <div className="value-item"><span className="value-icon"><Send size={17} /></span><span><b>Disparos ilimitados</b><small>Converse com sua base</small></span></div>
            <span className="value-divider" />
            <div className="value-item"><span className="value-icon value-icon-lilac"><Phone size={17} /></span><span><b>Contas ilimitadas</b><small>Conecte suas operações</small></span></div>
            <span className="value-divider" />
            <div className="value-item"><span className="value-icon value-icon-peach"><UsersRound size={17} /></span><span><b>Usuários ilimitados</b><small>Seu time todo junto</small></span></div>
          </section>

          <section className="features-section section-pad" id="recursos">
            <motion.div className="section-intro" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={reveal}>
              <div className="eyebrow"><span className="eyebrow-dot" /> Feito para o seu dia a dia</div>
              <h2>CRM, automação e IA<br /><span>para WhatsApp.</span></h2>
              <p>Centralize conversas e oportunidades, automatize tarefas repetitivas e escolha um plano com IA para apoiar o atendimento no WhatsApp.</p>
            </motion.div>
            <div className="feature-tabs" role="tablist" aria-label="Recursos da plataforma">
              {featureTabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return <button key={tab.id} className={`feature-tab ${active ? "feature-tab-active" : ""}`} type="button" role="tab" id={`tab-${tab.id}`} aria-selected={active} aria-controls="feature-panel" onClick={() => setActiveTab(tab.id)}><Icon size={16} /> {tab.title}</button>;
              })}
            </div>
            <div className="feature-showcase" id="feature-panel" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
              <div className="feature-copy">
                <AnimatePresence mode="wait">
                  <motion.div key={activeFeature.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                    <div className="feature-icon"><ActiveFeatureIcon size={19} /></div>
                    <h3>{activeFeature.heading}</h3>
                    <p>{activeFeature.body}</p>
                    <a className="text-link" href={whatsappLink("Olá! Quero saber qual plano do Ayron CRM para WhatsApp combina com minha equipe.")} target="_blank" rel="noreferrer">Veja o que combina com seu plano <ArrowRight size={15} /></a>
                  </motion.div>
                </AnimatePresence>
                <div className="feature-proof"><span className="proof-check"><Check size={13} /></span><span>Um fluxo mais claro para a equipe toda.</span></div>
              </div>
              <ProductPreview activeFeature={activeFeature} />
              <div className="showcase-ornament" aria-hidden="true"><span /><span /><span /></div>
            </div>
          </section>

          <section className="manifesto-section" id="como-funciona">
            <div className="manifesto-inner">
              <motion.div className="manifesto-copy" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
                <div className="eyebrow eyebrow-on-dark"><span className="eyebrow-icon"><Sparkles size={13} /></span> Cresça no seu ritmo</div>
                <h2>Seu próximo cliente pode estar na próxima conversa.</h2>
                <p>Com a Ayron, sua equipe ganha clareza para atender, organizar e continuar — sem transformar cada novo contato em mais trabalho manual.</p>
                <a className="button button-lime" href={whatsappLink("Olá! Quero conhecer os planos do Ayron CRM para WhatsApp.")} target="_blank" rel="noreferrer">Conhecer os planos <ArrowRight size={16} /></a>
              </motion.div>
              <div className="manifesto-art" aria-hidden="true">
                <div className="orbit orbit-one" /><div className="orbit orbit-two" />
                <div className="orbit-card orbit-card-main"><div className="orbit-card-logo"><MessageCircle size={20} /></div><div className="orbit-card-lines"><i /><i /><i /></div><div className="orbit-card-bubble"><Sparkles size={16} /></div></div>
                <div className="orbit-chip orbit-chip-one"><Check size={14} /> Conversa organizada</div>
                <div className="orbit-chip orbit-chip-two"><Sparkles size={14} /> IA no seu ritmo</div>
                <span className="orbit-star orbit-star-one">✳</span><span className="orbit-star orbit-star-two">✦</span>
              </div>
            </div>
          </section>

          <section className="pricing-section section-pad" id="planos">
            <motion.div className="pricing-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
              <div className="eyebrow"><span className="eyebrow-dot" /> Planos para cada momento</div>
              <h2>O próximo passo é <span>seu.</span></h2>
              <p>Comece com o essencial. Ative a IA quando fizer sentido para o seu time.</p>
            </motion.div>
            <div className="pricing-grid">
              {plans.map((plan, index) => (
                <motion.article className={`price-card ${plan.featured ? "price-card-featured" : ""}`} key={plan.name} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={reveal} transition={{ delay: index * 0.1 }}>
                  {plan.featured && <div className="popular-ribbon"><Sparkles size={12} /> MAIS ESCOLHIDO</div>}
                  <div className="plan-topline"><span className={`plan-icon plan-icon-${index}`}><Sparkles size={17} /></span><span className="plan-eyebrow">{plan.eyebrow}</span></div>
                  <h3>{plan.name}</h3>
                  <p className="plan-description">{plan.description}</p>
                  <div className="plan-price">{plan.price ? <><span className="currency">R$</span><strong>{plan.price}</strong><span className="per-month">/mês</span></> : <><strong className="price-consult">Sob consulta</strong></>}</div>
                  {!plan.price && <div className="price-note">Fale com a equipe para conhecer as condições.</div>}
                  <a className={`button plan-button ${plan.featured ? "button-dark" : "button-outline"}`} href={whatsappLink(`Olá! Tenho interesse no plano ${plan.name} do Ayron CRM para WhatsApp.`)} target="_blank" rel="noreferrer">{plan.cta} <ArrowRight size={15} /></a>
                  <div className="plan-feature-heading">O que vem junto</div>
                  <ul className="plan-features">{plan.features.map((feature) => <li key={feature.title}><span className="check-circle"><Check size={12} /></span><span className="plan-feature-copy"><b>{feature.title}</b><small>{feature.description}</small></span></li>)}</ul>
                </motion.article>
              ))}
            </div>
            <div className="pricing-footnote"><CircleHelp size={15} /> Valores mensais: Pro R$ 179,90, Premium R$ 249,90 e Ultra R$ 590,90. A IA de conversação usa Anthropic Claude Sonnet 5.</div>
          </section>

          <section className="faq-section section-pad" id="duvidas">
            <div className="faq-layout">
              <motion.div className="faq-intro" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
                <div className="eyebrow"><span className="eyebrow-dot" /> Dúvidas frequentes</div>
                <h2>Respostas claras.<br /><span>Conversa fácil.</span></h2>
                <p>Quer comparar os planos? Aqui vai o essencial para escolher com tranquilidade.</p>
                <div className="faq-doodle"><MessageCircle size={30} /><span>Estamos por aqui</span><ArrowDown size={16} /></div>
              </motion.div>
              <div className="faq-list">
                {faqs.map((faq, index) => {
                  const open = openFaq === index;
                  return <div className={`faq-item ${open ? "faq-item-open" : ""}`} key={faq.question}>
                    <button className="faq-question" type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : index)}><span>{faq.question}</span><span className="faq-toggle"><ChevronDown size={17} /></span></button>
                    <AnimatePresence initial={false}><motion.div className="faq-answer-wrap" initial={{ height: 0, opacity: 0 }} animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.24, ease: "easeInOut" }}><p className="faq-answer">{faq.answer}</p></motion.div></AnimatePresence>
                  </div>;
                })}
              </div>
            </div>
          </section>

          <section className="closing-section" id="contato">
            <div className="closing-orb closing-orb-one" /><div className="closing-orb closing-orb-two" />
            <motion.div className="closing-content" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={reveal}>
              <span className="closing-mark"><MessageCircle size={24} /><Sparkles size={12} /></span>
              <div className="eyebrow eyebrow-on-dark">O próximo passo começa aqui</div>
              <h2>Pronto para deixar as conversas <span>fluírem?</span></h2>
              <p>Encontre o plano que acompanha o ritmo da sua operação.</p>
              <a className="button button-lime" href={whatsappLink("Olá! Quero escolher um plano para o Ayron CRM para WhatsApp.")} target="_blank" rel="noreferrer">Falar com a Ayron <ArrowRight size={16} /></a>
            </motion.div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="footer-main"><BrandMark light /><p>CRM e automação para conversas que aproximam.</p><a href="#inicio" className="back-top">Voltar ao início <ArrowUpRight size={14} /></a></div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} Ayron CRM para WhatsApp. Todos os direitos reservados.</span><span>Feito para conversas melhores.</span></div>
        </footer>
      </div>
    </MotionConfig>
  );
}
