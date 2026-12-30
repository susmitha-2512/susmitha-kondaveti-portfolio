import { useEffect, useRef, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Database,
  Film,
  Github,
  GraduationCap,
  HeartPulse,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Music2,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";

import { submitContactMessage } from "@/lib/contact.functions";

const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const skillGroups: { title: string; icon: LucideIcon; skills: string[] }[] = [
  { title: "Programming languages", icon: Code2, skills: ["Python", "C", "SQL"] },
  { title: "Web technologies", icon: Layers3, skills: ["HTML", "CSS"] },
  { title: "Databases", icon: Database, skills: ["MySQL", "DBMS"] },
  {
    title: "AI & emerging technology",
    icon: BrainCircuit,
    skills: ["Generative AI fundamentals", "Prompt engineering", "Google AI Studio"],
  },
  {
    title: "Tools & platforms",
    icon: Wrench,
    skills: ["Google Colab", "Visual Studio Code", "GitHub"],
  },
  {
    title: "Computer science",
    icon: ShieldCheck,
    skills: ["Data structures", "Operating systems", "Computer networks"],
  },
  {
    title: "Ways of working",
    icon: Users,
    skills: ["Communication", "Problem solving", "Teamwork", "Adaptability"],
  },
];

const education = [
  {
    degree: "Bachelor of Technology",
    focus: "Computer Science and Engineering",
    school: "Swarnandhra College of Engineering and Technology",
    period: "2023 – 2027",
    result: "CGPA 7.5 / 10.0",
    icon: GraduationCap,
  },
  {
    degree: "Intermediate · Class XII",
    focus: "MPC · State Board",
    school: "Sri Chaitanya Junior College",
    period: "2021 – 2023",
    result: "69.4%",
    icon: BookOpen,
  },
  {
    degree: "Secondary School Certificate · Class X",
    focus: "State Board",
    school: "Bhashyam Public School",
    period: "2021",
    result: "GPA 10.0 / 10.0",
    icon: Award,
  },
];

const experiences = [
  {
    organization: "Datavalley India Pvt. Ltd.",
    program: "Full Stack Development Using Python",
    detail: "Online internship · May – June 2026",
    description:
      "Completed an online internship program covering full-stack development workflows using Python and web application fundamentals.",
    icon: Code2,
  },
  {
    organization: "AICTE Virtual Internship Program",
    program: "Software & Technical Skills",
    detail: "Online virtual internship",
    description:
      "Completed guided online modules focused on foundational software development practices and structured problem-solving.",
    icon: Layers3,
  },
  {
    organization: "Embrizon",
    program: "Cybersecurity Training",
    detail: "Live technical training",
    description:
      "Completed instructor-led live training sessions introducing core cybersecurity concepts, network safety, and threat awareness.",
    icon: ShieldCheck,
  },
];

const certificates = [
  { name: "Software Project Management", issuer: "NPTEL", icon: BriefcaseBusiness },
  {
    name: "Full Stack Development Using Python",
    issuer: "Datavalley India Pvt. Ltd.",
    icon: Code2,
  },
  { name: "Cybersecurity Training", issuer: "Embrizon", icon: ShieldCheck },
  { name: "Virtual Internship Program Certificate", issuer: "AICTE", icon: Award },
];

const interests = [
  { label: "Sci-fi movies", icon: Film },
  { label: "Contemporary fiction & mystery", icon: BookOpen },
  { label: "Exploring music", icon: Music2 },
  { label: "Emerging technology tools", icon: Sparkles },
];

const socialLinks = [
  {
    label: "LinkedIn profile",
    href: "https://linkedin.com/in/susmitha-kondaveti-b0719539a",
    icon: Linkedin,
  },
  { label: "GitHub profile", href: "https://github.com/susmitha-2512", icon: Github },
];

function ResumeButton({ compact = false }: { compact?: boolean }) {
  return (
    <button
      type="button"
      className={`button button-outline resume-button${compact ? " button-small" : ""}`}
      disabled
      title="The resume PDF will be connected after it is uploaded."
    >
      <span>Resume PDF · upload pending</span>
      <ArrowUpRight aria-hidden="true" size={16} />
    </button>
  );
}

function SocialLink({
  label,
  href,
  icon: Icon,
}: {
  label: string;
  href: string;
  icon: LucideIcon;
}) {
  return (
    <a className="social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>
      <Icon aria-hidden="true" size={18} />
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  note,
}: {
  eyebrow: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="section-heading" data-reveal>
      <p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p>
      <div className="section-heading-row">
        <h2>{title}</h2>
        {note ? <p className="section-note">{note}</p> : null}
      </div>
    </div>
  );
}

function ProjectIllustration({ type }: { type: "campus" | "health" }) {
  if (type === "health") {
    return (
      <div className="project-art health-art" aria-label="Abstract maternal health alert concept illustration" role="img">
        <div className="health-orbit orbit-one" />
        <div className="health-orbit orbit-two" />
        <div className="health-center"><HeartPulse aria-hidden="true" size={42} /></div>
        <span className="health-chip chip-top"><span /> Sensor concept</span>
        <span className="health-chip chip-bottom"><span /> Alert workflow</span>
      </div>
    );
  }

  return (
    <div className="project-art campus-art" aria-label="Illustration of a student records and attendance dashboard" role="img">
      <div className="mock-window">
        <div className="mock-topbar"><i /><i /><i /><span>student-portal / overview</span></div>
        <div className="mock-layout">
          <div className="mock-sidebar"><b>SK</b><span /><span /><span /><span /></div>
          <div className="mock-content">
            <div className="mock-title"><div /><span /></div>
            <div className="mock-stats"><i /><i /><i /></div>
            <div className="mock-chart"><div /><div /><div /><div /><div /><div /><div /></div>
            <div className="mock-table"><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <span className="art-caption">Academic records · attendance · reports</span>
    </div>
  );
}

export function PortfolioPage() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const formRef = useRef<HTMLFormElement>(null);
  const saveContact = useServerFn(submitContactMessage);
  const mutation = useMutation({ mutationFn: saveContact });

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("susmitha-portfolio-theme");
    if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
    const sections = document.querySelectorAll<HTMLElement>("[data-section]");
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return () => document.documentElement.classList.remove("motion-ready");
    }

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    sections.forEach((section) => sectionObserver.observe(section));
    revealItems.forEach((item) => revealObserver.observe(item));

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    window.localStorage.setItem("susmitha-portfolio-theme", nextTheme);
    setTheme(nextTheme);
  }

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const value = (key: string) => String(formData.get(key) ?? "").trim();

    mutation.mutate(
      {
        data: {
          name: value("name"),
          email: value("email"),
          subject: value("subject"),
          message: value("message"),
          website: value("website"),
        },
      },
      {
        onSuccess: (result) => {
          if (result.ok) formRef.current?.reset();
        },
      },
    );
  }

  const formFailed = mutation.isError || mutation.data?.ok === false;

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Susmitha Kondaveti, home">
            <span className="brand-mark">SK</span>
            <span className="brand-name">Susmitha<span>.</span></span>
          </a>
          <nav className={`main-nav${menuOpen ? " nav-open" : ""}`} aria-label="Main navigation">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? <Moon aria-hidden="true" size={18} /> : <Sun aria-hidden="true" size={18} />}
            </button>
            <ResumeButton compact />
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section page-width" id="home" data-section>
          <div className="hero-copy" data-reveal>
            <p className="eyebrow"><span className="eyebrow-dot" />Portfolio <span className="eyebrow-divider">/</span> 2026</p>
            <p className="hero-greeting">Hello, I’m</p>
            <h1>Susmitha<br /><span>Kondaveti.</span></h1>
            <p className="hero-role">Aspiring Software Developer <span>·</span> CSE Student</p>
            <p className="hero-tagline">Building my foundation in technology, exploring innovative ideas, and turning concepts into meaningful solutions.</p>
            <p className="hero-description">Final-year Computer Science and Engineering student with foundational knowledge of Python, SQL, web technologies, and Generative AI concepts.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowRight aria-hidden="true" size={17} /></a>
              <ResumeButton />
            </div>
            <div className="hero-socials">
              <span>Find me on</span>
              {socialLinks.map((link) => <SocialLink key={link.label} {...link} />)}
              <span className="hero-location"><MapPin aria-hidden="true" size={14} /> Andhra Pradesh, India</span>
            </div>
          </div>
          <div className="hero-visual" data-reveal>
            <div className="hero-glow" />
            <div className="portrait-orbit orbit-a" />
            <div className="portrait-orbit orbit-b" />
            <div className="portrait-frame" role="img" aria-label="Profile picture placeholder with the initials SK">
              <span className="portrait-topline">CS <i /> 2026</span>
              <div className="portrait-monogram">S<span>K</span></div>
              <span className="portrait-caption">LEARNING IN PUBLIC</span>
            </div>
            <div className="visual-note note-top"><span className="note-icon"><Code2 size={16} /></span><span><b>Curious by nature</b><small>Always learning something new</small></span></div>
            <div className="visual-note note-bottom"><span className="status-dot" /><span><b>Currently exploring</b><small>Python · AI · the web</small></span></div>
            <div className="hero-index">01 <span>—</span> 08</div>
          </div>
          <a href="#about" className="scroll-hint"><span>Scroll to explore</span><ArrowDown aria-hidden="true" size={16} /></a>
        </section>

        <section className="about-section section-block" id="about" data-section>
          <div className="page-width">
            <SectionHeading eyebrow="A little about me" title="Learning, building, growing." note="The start of a career shaped by curiosity and a willingness to learn." />
            <div className="about-grid">
              <div className="about-copy" data-reveal>
                <p className="about-lead">I’m Susmitha, a final-year Computer Science and Engineering student at <strong>Swarnandhra College of Engineering and Technology.</strong></p>
                <p>I have developed foundational knowledge in programming, database management, web technologies, and emerging AI concepts. Through internships, technical training, and academic projects, I have gained exposure to software development workflows and practical problem-solving.</p>
                <p>I enjoy exploring new technologies, learning new tools, and collaborating with others to develop useful solutions. My goal is to begin my professional journey in a technical role where I can continuously improve my skills and contribute to meaningful projects.</p>
              </div>
              <div className="highlight-grid">
                <article className="highlight-card highlight-blue" data-reveal>
                  <span className="highlight-icon"><Code2 aria-hidden="true" size={20} /></span>
                  <h3>Software development</h3>
                  <p>Exploring programming and web application development.</p>
                  <span className="card-index">01</span>
                </article>
                <article className="highlight-card" data-reveal>
                  <span className="highlight-icon"><BrainCircuit aria-hidden="true" size={20} /></span>
                  <h3>Emerging technology</h3>
                  <p>Learning Generative AI and cybersecurity fundamentals.</p>
                  <span className="card-index">02</span>
                </article>
                <article className="highlight-card" data-reveal>
                  <span className="highlight-icon"><Sparkles aria-hidden="true" size={20} /></span>
                  <h3>Continuous learning</h3>
                  <p>Building technical knowledge through projects and training.</p>
                  <span className="card-index">03</span>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="education-section section-block" id="education" data-section>
          <div className="page-width">
            <SectionHeading eyebrow="Education" title="A foundation in computer science." note="Academic milestones and the ideas that keep me moving forward." />
            <div className="education-list">
              {education.map((item, index) => {
                const Icon = item.icon;
                return (
                  <article className="education-card" data-reveal key={item.degree}>
                    <div className="education-marker"><Icon aria-hidden="true" size={20} /><span>{String(index + 1).padStart(2, "0")}</span></div>
                    <div className="education-main"><p className="education-focus">{item.focus}</p><h3>{item.degree}</h3><p className="education-school">{item.school}</p></div>
                    <div className="education-meta"><span>{item.period}</span><strong>{item.result}</strong></div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="skills-section section-block" id="skills" data-section>
          <div className="page-width">
            <SectionHeading eyebrow="Technical skills" title="A growing toolkit." note="Areas of foundational knowledge and familiarity — always in progress." />
            <div className="skills-grid">
              {skillGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <article className="skill-card" data-reveal key={group.title}>
                    <div className="skill-heading"><span className="skill-icon"><Icon aria-hidden="true" size={19} /></span><h3>{group.title}</h3></div>
                    <div className="skill-tags">{group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="experience-section section-block" id="experience" data-section>
          <div className="page-width">
            <SectionHeading eyebrow="Experience & training" title="Learning by doing." note="Internships and guided learning that connect concepts with practice." />
            <div className="experience-list">
              {experiences.map((item) => {
                const Icon = item.icon;
                return (
                  <article className="experience-card" data-reveal key={item.organization}>
                    <div className="experience-icon"><Icon aria-hidden="true" size={21} /></div>
                    <div className="experience-content"><p className="experience-detail">{item.detail}</p><h3>{item.organization}</h3><p className="experience-program">{item.program}</p><p className="experience-description">{item.description}</p></div>
                    <ArrowUpRight className="experience-arrow" aria-hidden="true" size={18} />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="projects-section section-block" id="projects" data-section>
          <div className="page-width">
            <SectionHeading eyebrow="Selected projects" title="Ideas, made tangible." note="Academic and team projects — with concepts clearly labeled as concepts." />
            <div className="projects-grid">
              <article className="project-card project-card-campus" data-reveal>
                <ProjectIllustration type="campus" />
                <div className="project-body">
                  <div className="project-kicker"><span>01</span><span>Academic project</span></div>
                  <h3>Campus Student Record & Attendance Portal</h3>
                  <p className="project-description">A web-based academic portal designed to manage student profiles, subject enrollments, and daily attendance with a structured MySQL database.</p>
                  <div className="project-tags">{["Python", "MySQL", "HTML", "CSS", "VS Code"].map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <details className="project-details"><summary>Project details <ChevronDown aria-hidden="true" size={16} /></summary><ul><li>Student profile management and subject enrollment records.</li><li>Daily attendance tracking and structured MySQL storage.</li><li>SQL queries for attendance percentage reporting.</li><li>Simple HTML and CSS forms to add, update, and view records.</li></ul></details>
                </div>
              </article>
              <article className="project-card project-card-health" data-reveal>
                <ProjectIllustration type="health" />
                <div className="project-body">
                  <div className="project-kicker"><span>02</span><span>Smart India Hackathon</span></div>
                  <h3>Maternal Health Alert Belt</h3>
                  <p className="project-description">A proposed wearable pregnancy sensor belt concept, with an outlined alert workflow for abnormal maternal or fetal indicators.</p>
                  <div className="project-tags">{["Concept design", "Sensor workflow", "Team presentation"].map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <details className="project-details"><summary>Project details <ChevronDown aria-hidden="true" size={16} /></summary><ul><li>Explored a wearable healthcare technology concept.</li><li>Outlined a possible emergency alert workflow to nearby hospitals.</li><li>Collaborated with teammates to shape and present the concept.</li></ul></details>
                  <p className="concept-note"><HeartPulse aria-hidden="true" size={15} /> Concept proposal only — not a completed or deployed medical device.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="certifications-section section-block" id="certifications" data-section>
          <div className="page-width">
            <SectionHeading eyebrow="Certifications" title="Learning, recognized." note="Certificates and programs listed as provided; no verification links added." />
            <div className="certification-grid">
              {certificates.map((item) => {
                const Icon = item.icon;
                return <article className="certificate-card" data-reveal key={item.name}><span className="certificate-icon"><Icon aria-hidden="true" size={20} /></span><div><h3>{item.name}</h3><p>{item.issuer}</p></div><Check className="certificate-check" aria-hidden="true" size={17} /></article>;
              })}
            </div>
          </div>
        </section>

        <section className="interests-section section-block" id="interests" data-section>
          <div className="page-width interests-inner">
            <div data-reveal><p className="eyebrow"><span className="eyebrow-dot" />Beyond technology</p><h2>A few things that<br /><span>keep me curious.</span></h2></div>
            <div className="interest-list">{interests.map((item) => { const Icon = item.icon; return <div className="interest-chip" data-reveal key={item.label}><Icon aria-hidden="true" size={18} /><span>{item.label}</span></div>; })}</div>
          </div>
        </section>

        <section className="contact-section section-block" id="contact" data-section>
          <div className="page-width">
            <SectionHeading eyebrow="Let’s connect" title="Good conversations start here." note="Always interested in connecting, exploring opportunities, and learning about exciting projects." />
            <div className="contact-grid">
              <div className="contact-information" data-reveal>
                <p className="contact-intro">Feel free to reach out. I’d love to hear what you’re working on or connect about an opportunity.</p>
                <a className="contact-line" href="mailto:susmithakondaveti7@gmail.com"><span className="contact-icon"><Mail aria-hidden="true" size={18} /></span><span><small>Email</small><strong>susmithakondaveti7@gmail.com</strong></span><ArrowUpRight aria-hidden="true" size={17} /></a>
                <a className="contact-line" href="tel:+91939252585"><span className="contact-icon"><Phone aria-hidden="true" size={18} /></span><span><small>Phone</small><strong>+91 9392527585</strong></span><ArrowUpRight aria-hidden="true" size={17} /></a>
                <div className="contact-line contact-location"><span className="contact-icon"><MapPin aria-hidden="true" size={18} /></span><span><small>Based in</small><strong>Narsapur, Andhra Pradesh, India</strong></span></div>
                <div className="contact-socials"><span>Elsewhere on the web</span>{socialLinks.map((link) => <SocialLink key={link.label} {...link} />)}</div>
              </div>
              <form className="contact-form" data-reveal ref={formRef} onSubmit={handleContactSubmit} onChange={() => { if (mutation.isSuccess || mutation.isError) mutation.reset(); }}>
                <div className="form-heading"><div><p className="eyebrow">Send a message</p><h3>What’s on your mind?</h3></div><span className="form-send-icon"><Send aria-hidden="true" size={18} /></span></div>
                <div className="form-row">
                  <label className="form-field"><span>Name</span><input name="name" autoComplete="name" placeholder="Your name" minLength={2} maxLength={80} required /></label>
                  <label className="form-field"><span>Email</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required /></label>
                </div>
                <label className="form-field"><span>Subject</span><input name="subject" placeholder="What would you like to discuss?" minLength={2} maxLength={120} required /></label>
                <label className="form-field"><span>Message</span><textarea name="message" placeholder="Write your message here…" minLength={10} maxLength={3000} rows={5} required /></label>
                <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
                <div className="form-footer"><p>Your message is securely saved before it is sent.</p><button className="button button-primary" type="submit" disabled={mutation.isPending}>{mutation.isPending ? "Sending…" : "Send message"}<ArrowRight aria-hidden="true" size={17} /></button></div>
                {mutation.data?.ok ? <p className="form-feedback form-success" role="status"><Check aria-hidden="true" size={17} />Your message has been securely saved. Thank you for reaching out!</p> : null}
                {formFailed ? <p className="form-feedback form-error" role="alert">Your message could not be saved right now. Please try again or email Susmitha directly.</p> : null}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <a className="brand footer-brand" href="#home" aria-label="Back to top"><span className="brand-mark">SK</span><span className="brand-name">Susmitha<span>.</span></span></a>
          <p>Designed & developed by Susmitha Kondaveti<br /><span>© 2026 Susmitha Kondaveti. All rights reserved.</span></p>
          <div className="footer-right">{socialLinks.map((link) => <SocialLink key={link.label} {...link} />)}<a className="back-top" href="#home" aria-label="Back to top"><ArrowUp aria-hidden="true" size={17} /></a></div>
        </div>
      </footer>
    </div>
  );
}