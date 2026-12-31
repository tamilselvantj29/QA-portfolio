import { useState } from 'react'
import {
  ArrowDown, ArrowUpRight, AtSign, Braces, Check, ChevronRight,
  Code2, Command, Database, Github, Linkedin, Menu, Play, ShieldCheck,
  Sparkles, Workflow, X, Zap
} from 'lucide-react'

const skills = [
  { group: 'Automation', icon: Code2, items: ['Java', 'Selenium WebDriver', 'TestNG', 'JUnit', 'Cucumber', 'Playwright', 'JavaScript', 'TypeScript'] },
  { group: 'API & Data', icon: Database, items: ['REST Assured', 'Postman', 'SQL', 'Database validation', 'API automation'] },
  { group: 'Quality & AI', icon: Sparkles, items: ['Manual testing', 'Functional testing', 'Regression testing', 'LLM testing', 'Prompt evaluation', 'AI response validation'] },
  { group: 'Delivery', icon: Workflow, items: ['Git', 'GitHub', 'Jenkins', 'CI/CD', 'Agile workflows'] },
]

const projects = [
  {
    number: '01',
    type: 'UI AUTOMATION',
    title: 'Web Test Automation Framework',
    description: 'A maintainable UI automation approach for validating critical user journeys, reusable test flows and regression scenarios.',
    stack: ['Java', 'Selenium', 'TestNG', 'Maven'],
    outcome: 'Designed for reliable, repeatable browser coverage.',
  },
  {
    number: '02',
    type: 'MODERN BROWSER TESTING',
    title: 'Cross-browser E2E Validation',
    description: 'End-to-end browser checks with modern Playwright patterns, clear assertions and readable test structure.',
    stack: ['Playwright', 'TypeScript', 'JavaScript'],
    outcome: 'Focused on fast feedback and stable test execution.',
  },
  {
    number: '03',
    type: 'API & DATA QUALITY',
    title: 'API and Database Validation',
    description: 'Validate service behavior, response contracts and persisted data by combining API checks with SQL verification.',
    stack: ['REST Assured', 'Postman', 'SQL'],
    outcome: 'Connects API outcomes with backend data integrity.',
  },
  {
    number: '04',
    type: 'EMERGING QUALITY',
    title: 'AI / LLM Quality Evaluation',
    description: 'Explore LLM behavior through structured test scenarios covering relevance, consistency, correctness and expected response behavior.',
    stack: ['LLM testing', 'Prompt testing', 'Response evaluation'],
    outcome: 'Brings a quality-engineering mindset to AI experiences.',
  },
]

const navItems = ['About', 'Expertise', 'Projects', 'Journey', 'Contact']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const email = 'your.email@example.com'

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Tamilselvan home">
          <span className="brand-mark">T<span>.</span></span>
          <span className="brand-name">TAMILSELVAN<span> / QA ENGINEER</span></span>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={14} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse-dot" /> OPEN TO QUALITY-DRIVEN CHALLENGES</div>
            <p className="hero-kicker">HELLO, I'M TAMILSELVAN</p>
            <h1>Building confidence<br />through <em>quality</em>.</h1>
            <p className="hero-lede">QA Automation Engineer focused on reliable software, thoughtful test strategy and the next wave of AI quality.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Get in touch <ChevronRight size={16} /></a>
            </div>
            <div className="hero-meta">
              <span><b>3.5+</b> years in testing</span>
              <i />
              <span>Manual · Automation · AI</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Quality engineering abstract graphic">
            <div className="visual-grid" />
            <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
            <div className="core">
              <div className="core-ring"><ShieldCheck size={58} strokeWidth={1.15} /></div>
              <span>QUALITY<br /><b>ENGINEERED</b></span>
            </div>
            <div className="float-card card-top"><span className="mini-icon"><Braces size={15} /></span><span><b>Automation</b><small>Built to scale</small></span><span className="status-check"><Check size={12} /></span></div>
            <div className="float-card card-bottom"><span className="mini-icon purple"><Sparkles size={15} /></span><span><b>AI / LLM Testing</b><small>Quality for what's next</small></span><span className="tiny-live" /></div>
            <div className="visual-caption">FIG 01. &nbsp; QUALITY IS A FEATURE.</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="intro section-wrap" id="about">
          <div className="section-label"><span>01</span> / ABOUT</div>
          <div className="intro-content">
            <p className="section-overline">A LITTLE ABOUT MY APPROACH</p>
            <h2>I don't just find bugs.<br /><span>I help build better products.</span></h2>
            <div className="intro-bottom">
              <p className="body-copy">I'm Tamilselvan, a software testing professional with 3.5 years of experience across manual and automation testing. I enjoy turning complex workflows into clear, repeatable checks — from browser journeys and APIs to backend data and AI-powered experiences.</p>
              <div className="principles">
                <div><span>01</span><b>Think critically</b><small>Understand the user, risk and product behavior.</small></div>
                <div><span>02</span><b>Automate thoughtfully</b><small>Build maintainable coverage where it matters.</small></div>
                <div><span>03</span><b>Keep learning</b><small>Bring quality thinking to emerging technology.</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="expertise section-wrap" id="expertise">
          <div className="section-heading">
            <div><div className="section-label"><span>02</span> / EXPERTISE</div><h2>My quality <em>toolkit.</em></h2></div>
            <p className="heading-note">A versatile testing skill set, from hands-on validation to automation and continuous delivery.</p>
          </div>
          <div className="skill-grid">
            {skills.map((skill, index) => {
              const Icon = skill.icon
              return <article className="skill-card" key={skill.group}>
                <div className="skill-card-top"><span className="skill-icon"><Icon size={20} /></span><span className="skill-index">0{index + 1}</span></div>
                <h3>{skill.group}</h3>
                <div className="tag-list">{skill.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
              </article>
            })}
          </div>
          <div className="toolbelt"><span>ALSO IN MY WORKFLOW</span><b>Git</b><i /> <b>GitHub</b><i /> <b>Jenkins</b><i /> <b>Agile / Scrum</b></div>
        </section>

        <section className="projects section-wrap" id="projects">
          <div className="section-heading">
            <div><div className="section-label"><span>03</span> / SELECTED WORK</div><h2>Quality in <em>practice.</em></h2></div>
            <p className="heading-note">Examples of the testing areas I work across. Project details can be tailored with your actual client-safe case studies.</p>
          </div>
          <div className="project-list">
            {projects.map(project => <article className="project-row" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <span className="project-type">{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.stack.map(item => <span className="tag" key={item}>{item}</span>)}</div>
              </div>
              <div className="project-result"><span>FOCUS</span><p>{project.outcome}</p><ArrowUpRight size={18} /></div>
            </article>)}
          </div>
          <p className="project-disclaimer"><Sparkles size={14} /> These are portfolio-ready project summaries, not claims of specific client deliverables. Replace or refine them to match your real project work.</p>
        </section>

        <section className="journey section-wrap" id="journey">
          <div className="section-label"><span>04</span> / EXPERIENCE</div>
          <div className="journey-layout">
            <div><p className="section-overline">THE PROFESSIONAL JOURNEY</p><h2>Curious by nature.<br /><em>Quality by practice.</em></h2></div>
            <div className="timeline">
              <div className="timeline-item">
                <span className="timeline-dot" />
                <span className="timeline-date">3.5+ YEARS</span>
                <h3>Software Testing Professional</h3>
                <p>Hands-on experience in manual testing, UI automation, API testing, database testing and AI/LLM testing in real-time project environments.</p>
                <div className="tag-list"><span className="tag">Test planning</span><span className="tag">Automation</span><span className="tag">Defect lifecycle</span><span className="tag">Regression</span></div>
              </div>
              <div className="timeline-item">
                <span className="timeline-dot muted" />
                <span className="timeline-date">CONTINUOUS LEARNING</span>
                <h3>Expanding the quality engineering toolkit</h3>
                <p>Working across Java and JavaScript/TypeScript ecosystems, modern browser automation and AI quality evaluation.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-orb" />
            <div className="section-label"><span>05</span> / CONTACT</div>
            <p className="section-overline">HAVE A QUALITY CHALLENGE?</p>
            <h2>Let's make<br /><em>great software</em><br />together.</h2>
            <p className="contact-copy">Open to connecting with teams who care about product quality, reliable automation and meaningful engineering.</p>
            <div className="contact-actions">
              <button className="button button-primary" onClick={copyEmail}><AtSign size={16} /> {copied ? 'Email copied' : 'Copy email'} {copied ? <Check size={15} /> : <ArrowUpRight size={16} />}</button>
              <a className="social-link" href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} /></a>
              <a className="social-link" href="https://github.com/" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a>
            </div>
            <div className="contact-foot"><span>CHENNAI, INDIA</span><span>© {new Date().getFullYear()} TAMILSELVAN</span><span>CRAFTED WITH CURIOSITY <Zap size={12} /></span></div>
          </div>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">T<span>.</span></span><span className="brand-name">TAMILSELVAN</span></a><span>Quality is never an accident.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App
