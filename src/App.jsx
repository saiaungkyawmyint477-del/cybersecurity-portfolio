import { projects, skillGroups } from './portfolioData'

const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sai-aung-kyaw-myint-126458376/' },
  { label: 'GitHub', href: 'https://github.com/saiaungkyawmyint477-del' },
]
const pages = [
  { id: 'projects', label: 'Projects & Skills', href: '/' },
  { id: 'experience', label: 'Experience', href: '/experience/' },
  { id: 'education', label: 'Education', href: '/education/' },
]

function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div><p className="eyebrow">CONTACT</p><h2 id="contact-title">Let’s connect.</h2><p>For opportunities, professional connections, or a conversation about my work.</p></div>
      <div className="contact-links">{links.map(link => <a key={link.label} href={link.href}>{link.label}<span aria-hidden="true"> ↗</span></a>)}</div>
    </section>
  )
}

function Project({ project, index }) {
  return (
    <article className="project" id={project.id}>
      <div className="project-overview">
        <div>
          <p className="eyebrow"><span className="project-number">0{index + 1}</span>{project.category}</p>
          <h3>{project.title}</h3>
          <p className="project-context">{project.context}</p>
        </div>
        <div>
          <p className="project-summary">{project.summary}</p>
          <ul className="tags" aria-label={`${project.title} technologies`}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        </div>
      </div>
      <details>
        <summary>{project.evidence ? 'View contribution & evidence' : 'View my contribution'}<span aria-hidden="true" className="expand-icon">+</span></summary>
        <div className="project-detail">
          <div className="detail-copy">
            <h4>My contribution</h4>
            <ul className="bullet-list">{project.work.map(item => <li key={item}>{item}</li>)}</ul>
            {project.outcome && <><h4>Results</h4><p>{project.outcome}</p></>}
            {project.relevance && <><h4>Skills demonstrated</h4><p>{project.relevance}</p></>}
            {project.research && <><h4>Research proposals</h4><p>These improvements were researched and proposed separately from the Packet Tracer implementation.</p><ul className="bullet-list">{project.research.map(item => <li key={item}>{item}</li>)}</ul></>}
          </div>
          {project.evidence && <div className="evidence"><h4>Project evidence</h4><p className="muted">Screenshots from my report. Open an image for the full-size view.</p><div className="evidence-grid">{project.evidence.map(item => <figure key={item.src}>
            <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${item.caption}`}><img src={item.src} alt={item.alt} loading="lazy" /></a>
            <figcaption>{item.caption}</figcaption>
          </figure>)}</div></div>}
        </div>
      </details>
    </article>
  )
}

function ProjectsPage() {
  return (
    <>
      <section className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">CYBERSECURITY & DIGITAL FORENSICS</p>
          <h1 id="page-title">Sai Aung<br className="desktop-break" /> Kyaw Myint<span className="name-dot">.</span></h1>
          <p className="hero-description">Cybersecurity & Digital Forensics student at Temasek Polytechnic, graduating in 2028. My academic work spans network security, Linux administration, vulnerability assessment, and digital forensics.</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore projects <span aria-hidden="true">↓</span></a><a className="button secondary" href="#skills">View skills</a></div>
        </div>
        <aside className="hero-note" aria-label="About this portfolio"><span className="note-line" /><p className="eyebrow">LEARNING THROUGH PRACTICE</p><p>Configure.<br />Test.<br />Document.</p><span className="muted">Academic projects, personal contributions, and practical evidence.</span></aside>
      </section>
      <section id="projects" className="content-section" aria-labelledby="projects-heading">
        <div className="section-heading"><div><p className="eyebrow">01 / PRACTICAL WORK</p><h2 id="projects-heading">Selected projects</h2></div><p>Five academic projects covering secure networks, systems, security testing, and evidence analysis.</p></div>
        <div className="project-list">{projects.map((project, index) => <Project key={project.id} project={project} index={index} />)}</div>
      </section>
      <section id="skills" className="content-section" aria-labelledby="skills-heading">
        <div className="section-heading"><div><p className="eyebrow">02 / CAPABILITIES</p><h2 id="skills-heading">Skills & tools</h2></div><p>Technical foundations developed through coursework, laboratory exercises, and project work.</p></div>
        <div className="skill-grid">{skillGroups.map(group => <article key={group.title} className="skill-card"><h3>{group.title}</h3><ul className="bullet-list">{group.items.map(item => <li key={item}>{item}</li>)}</ul><p className="tool-line">{group.tools}</p></article>)}</div>
        <div className="people-skills"><h3>Working with others</h3><div><p><strong>Teamwork.</strong> Collaborated with classmates on group projects and combined findings into shared reports.</p><p><strong>Communication.</strong> Presented project findings in class and explained the results to classmates.</p><p><strong>Problem-solving.</strong> Investigated network configuration issues in labs and resolved sound and display issues at work.</p></div></div>
      </section>
    </>
  )
}

function ExperiencePage() {
  return (
    <>
      <section className="page-intro"><p className="eyebrow">WORK EXPERIENCE</p><h1 id="page-title">Practical problem-solving.<br /><span>In a live event environment.</span></h1><p>Experience supporting audio visual systems for weddings and conferences, with a focus on resolving technical issues.</p></section>
      <section className="experience-layout" aria-labelledby="work-title"><div className="side-label"><p className="eyebrow">MAY 2025–PRESENT</p><p>Hospitality & event support</p></div><article className="experience-card"><p className="eyebrow">SHERATON TOWER HOTEL</p><h2 id="work-title">Audio Visual Support</h2><ul className="bullet-list"><li>Supported audio visual delivery for more than 200 weddings, as well as conferences.</li><li>Troubleshot and resolved technical issues affecting sound systems and visual displays.</li></ul><div className="experience-note"><h3>Skills developed</h3><p>Practical troubleshooting, attention to technical details, and responding to issues during live events.</p></div></article></section>
      <div className="page-next"><p>See how I apply technical problem-solving in my academic work.</p><a href="/">Explore projects & skills <span aria-hidden="true">↗</span></a></div>
    </>
  )
}

function EducationPage() {
  const modules = ['Enterprise Networking', 'Servers Administration and Security', 'Forensics in Digital Security', 'Ethical Hacking', 'Network Security']
  return (
    <>
      <section className="page-intro"><p className="eyebrow">EDUCATION</p><h1 id="page-title">A foundation in security.<br /><span>Built through hands-on learning.</span></h1><p>Studying cybersecurity and digital forensics at Temasek Polytechnic in Singapore.</p></section>
      <section className="education-card" aria-labelledby="diploma-title"><div><p className="eyebrow">2025–PRESENT</p><p className="graduation">Expected graduation<br /><strong>2028</strong></p></div><div><p className="institution">Temasek Polytechnic, Singapore</p><h2 id="diploma-title">Diploma in Cybersecurity<br />& Digital Forensics</h2><p>Academic work combines network configuration, system administration, security assessment, and digital evidence analysis.</p><h3>Relevant coursework</h3><ul className="module-list">{modules.map(module => <li key={module}>{module}</li>)}</ul></div></section>
      <section className="education-extras" aria-label="Additional background"><article><p className="eyebrow">ACADEMIC ACHIEVEMENT</p><h2>Four subject distinctions</h2><p>Myanmar Matriculation Examination, 2017</p><p>Mathematics, Physics, Chemistry, and Biology.</p></article><article><p className="eyebrow">LANGUAGES</p><h2>Languages I speak</h2><ul className="tags"><li>Burmese</li><li>English</li><li>Chinese</li></ul></article></section>
      <div className="page-next"><p>Explore the work behind these technical foundations.</p><a href="/">View projects & skills <span aria-hidden="true">↗</span></a></div>
    </>
  )
}

export default function App() {
  const path = window.location.pathname
  const currentPage = path.startsWith('/experience') ? 'experience' : path.startsWith('/education') ? 'education' : 'projects'
  return (
    <div id="top" className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header"><div className="header-inner"><a className="site-name" href="/">Sai Aung Kyaw Myint</a><nav aria-label="Main navigation">{pages.map(page => <a key={page.id} href={page.href} aria-current={currentPage === page.id ? 'page' : undefined}>{page.label}</a>)}</nav><a className="header-contact" href="#contact">Get in touch <span aria-hidden="true">↗</span></a></div></header>
      <main id="main-content" className="page-container">{currentPage === 'experience' ? <ExperiencePage /> : currentPage === 'education' ? <EducationPage /> : <ProjectsPage />}<Contact /></main>
      <footer><div className="footer-inner"><p>© {new Date().getFullYear()} Sai Aung Kyaw Myint</p><p>Cybersecurity & Digital Forensics</p><a href="#top">Back to top ↑</a></div></footer>
    </div>
  )
}
