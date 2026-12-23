import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  AudioLines,
  Award,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Database,
  Diamond,
  Download,
  Github,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Linkedin,
  LoaderCircle,
  Mail,
  MapPin,
  Menu,
  Pause,
  Play,
  Send,
  Server,
  Workflow,
  X,
} from 'lucide-react';
import { experiences, profile, projects, skillGroups } from './portfolio-data';

const ParticlesBackground = lazy(() => import('./ParticlesBackground'));
const navigation = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
  { id: 'stack', label: 'Toolkit' },
  { id: 'contact', label: 'Contact' },
];

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.remove('reveal-pending');
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    element.classList.add('reveal-pending');
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  number,
  label,
  children,
  description,
}: {
  number: string;
  label: string;
  children: ReactNode;
  description?: string;
}) {
  return (
    <Reveal className="section-heading">
      <div>
        <span className="eyebrow">
          <span>{number} /</span> {label}
        </span>
        <h2>{children}</h2>
      </div>
      {description && <p>{description}</p>}
    </Reveal>
  );
}

function ExperienceItem({
  experience,
  index,
}: {
  experience: (typeof experiences)[number];
  index: number;
}) {
  const [expanded, setExpanded] = useState(index === 0);
  return (
    <Reveal>
      <article className={`experience-item ${expanded ? 'is-expanded' : ''}`}>
        <div className="experience-date">
          <span className="timeline-dot" />
          <span>{experience.date}</span>
          {index < 2 && <span className="current-label">CURRENT</span>}
        </div>
        <div className="experience-body">
          <button
            className="experience-toggle"
            type="button"
            aria-expanded={expanded}
            aria-controls={`experience-details-${index}`}
            onClick={() => setExpanded(!expanded)}
          >
            <span>
              <span className="mono category">{experience.category}</span>
              <span className="company-name">{experience.company}</span>
              <span className="experience-role">{experience.role}</span>
            </span>
            <span className="expand-icon">
              <ChevronDown size={20} aria-hidden="true" />
            </span>
          </button>
          <p className="experience-summary">{experience.description}</p>
          <div
            id={`experience-details-${index}`}
            hidden={!expanded}
            className="experience-details"
          >
            <ul>
              {experience.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="tags">
              {experience.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error' | 'draft'
  >('idle');
  const request = useRef<AbortController | null>(null);
  const formId = import.meta.env.VITE_FORMSPREE_FORM_ID;
  const configured = Boolean(formId && formId !== 'your_form_id_here');
  useEffect(() => () => request.current?.abort(), []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    if (!configured) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject || 'Let’s build something together')}&body=${encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`)}`;
      setStatus('draft');
      return;
    }
    setStatus('sending');
    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('Message not accepted');
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(timeout);
    }
  };
  const field = (key: keyof typeof form) => ({
    value: form[key],
    disabled: status === 'sending',
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      setForm((current) => ({ ...current, [key]: event.target.value }));
      if (status !== 'sending') setStatus('idle');
    },
  });
  return (
    <form
      className="contact-form"
      onSubmit={submit}
      aria-label="Contact Son"
      aria-busy={status === 'sending'}
    >
      <div className="form-heading">
        <span className="mono">A GOOD CONVERSATION STARTS HERE</span>
        <ArrowDownRight size={23} aria-hidden="true" />
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder="Alex Morgan"
            required
            maxLength={120}
            {...field('name')}
          />
        </div>
        <div className="field">
          <label htmlFor="contact-email">Email address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="alex@company.com"
            required
            maxLength={254}
            {...field('email')}
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="contact-subject">What’s on your mind?</label>
        <input
          id="contact-subject"
          name="subject"
          placeholder="An opportunity, a project, or just hello"
          required
          maxLength={200}
          {...field('subject')}
        />
      </div>
      <div className="field">
        <label htmlFor="contact-message">Your message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Tell me a little about it…"
          required
          maxLength={5000}
          {...field('message')}
        />
      </div>
      <div className="form-status" role="status" aria-live="polite">
        {status === 'success' && (
          <p className="success-message">
            Message sent. Thanks for reaching out!
          </p>
        )}
        {status === 'error' && (
          <p className="error-message">
            Your message couldn’t be sent. Please try again or{' '}
            <a href={`mailto:${profile.email}`}>email me directly</a>.
          </p>
        )}
        {status === 'draft' && (
          <p>
            Continue in your email app to send. If it didn’t open,{' '}
            <a href={`mailto:${profile.email}`}>email me directly</a>.
          </p>
        )}
      </div>
      <button
        className="button button-primary form-submit"
        type="submit"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? (
          <>
            Sending{' '}
            <LoaderCircle className="spin" size={18} aria-hidden="true" />
          </>
        ) : (
          <>
            {configured ? 'Send message' : 'Open email draft'}{' '}
            <Send size={17} aria-hidden="true" />
          </>
        )}
      </button>
      {!configured && (
        <p className="form-note">
          Opens your email app with your message ready to send.
        </p>
      )}
    </form>
  );
}

export function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [motionPaused, setMotionPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReducedMotion(media.matches);
    media.addEventListener('change', change);
    const sections = ['home', ...navigation.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-15% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      media.removeEventListener('change', change);
      observer.disconnect();
      window.clearTimeout(copyTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const closeOnDesktop = () => {
      if (window.innerWidth > 850) setMenuOpen(false);
    };
    document.addEventListener('keydown', escape);
    window.addEventListener('resize', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', escape);
      window.removeEventListener('resize', closeOnDesktop);
    };
  }, [menuOpen]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyFailed(false);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyFailed(true);
    }
  };
  const motionOff = motionPaused || reducedMotion;
  const icons = {
    server: Server,
    code: Code2,
    database: Database,
    workflow: Workflow,
  };

  return (
    <div className={`portfolio ${motionOff ? 'motion-paused' : ''}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="ambient-glow" aria-hidden="true" />
      {!reducedMotion && (
        <Suspense fallback={null}>
          <ParticlesBackground paused={motionPaused} />
        </Suspense>
      )}
      <header className="site-header">
        <div className="header-inner container">
          <a
            href="#home"
            className="brand"
            aria-label="Son, back to home"
            onClick={() => setMenuOpen(false)}
          >
            <span className="brand-symbol">
              s<span>.</span>
            </span>
            <span>
              son<span className="brand-dot">.</span>dev
            </span>
          </a>
          <nav
            className={`main-nav ${menuOpen ? 'is-open' : ''}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                aria-current={
                  activeSection === item.id ? 'location' : undefined
                }
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a className="header-contact" href={`mailto:${profile.email}`}>
            Let’s talk <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            className="menu-button icon-button"
            ref={menuButton}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      <main id="main">
        <section
          id="home"
          className="hero container"
          aria-labelledby="hero-title"
        >
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-intro entrance">
                <span className="status-dot" /> HELLO, I’M DUONG MINH SON
              </div>
              <h1 id="hero-title" className="entrance entrance-1">
                Good ideas.
                <br />
                <span>Solid systems.</span>
              </h1>
              <p className="hero-description entrance entrance-2">
                A software engineer turning complex challenges into{' '}
                <strong>reliable backends</strong> and{' '}
                <strong>thoughtful digital experiences.</strong>
              </p>
              <div className="hero-actions entrance entrance-3">
                <a href="#projects" className="button button-primary">
                  Explore my work{' '}
                  <ArrowDownRight size={19} aria-hidden="true" />
                </a>
                <a
                  href={profile.cv}
                  className="button button-ghost"
                  download="DuongMinhSon_SoftwareEngineer_CV.pdf"
                >
                  Download CV <Download size={17} aria-hidden="true" />
                </a>
              </div>
              <div className="hero-location entrance entrance-3">
                <MapPin size={14} aria-hidden="true" />
                <span>Based in Ha Noi, Vietnam</span>
                <span className="small-divider" />
                <span>Building with purpose.</span>
              </div>
            </div>
            <div className="portrait-stage entrance entrance-2">
              <div className="portrait-coordinate mono">
                HA NOI, VIETNAM / UTC +07
              </div>
              <div className="orbit orbit-outer" aria-hidden="true">
                <span />
              </div>
              <div className="orbit orbit-inner" aria-hidden="true" />
              <div className="portrait-circle">
                <div className="portrait-grid" />
                <span className="portrait-watermark" aria-hidden="true">
                  S.
                </span>
                <img
                  src={profile.portrait}
                  alt="Duong Minh Son"
                  width={285}
                  height={285}
                  fetchPriority="high"
                />
              </div>
              <div className="floating-label label-backend">
                <span className="floating-icon">
                  <Server size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="mono">BACKEND FIRST</span>
                  <strong>Built to scale.</strong>
                </span>
                <span className="mini-dot" />
              </div>
              <div className="floating-label label-frontend">
                <span className="code-mark" aria-hidden="true">
                  &lt;/&gt;
                </span>
                <span>
                  <span className="mono">FULLSTACK MINDSET</span>
                  <strong>Made for people.</strong>
                </span>
              </div>
              <span className="portrait-caption mono">
                <span className="tiny-cross" aria-hidden="true">
                  +
                </span>{' '}
                THE PERSON BEHIND THE CODE
              </span>
              <Workflow
                className="portrait-detail"
                size={25}
                strokeWidth={1.2}
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="hero-bottom entrance entrance-3">
            <a className="scroll-cue" href="#about">
              <span className="scroll-icon">
                <ArrowDown size={15} aria-hidden="true" />
              </span>
              <span className="mono">SCROLL TO EXPLORE</span>
            </a>
            <div className="hero-socials">
              <span className="mono">ELSEWHERE</span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Son on GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Son on LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email Son">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </section>

        <div className="specialty-band">
          <div className="container specialty-inner">
            <span>BACKEND ENGINEERING</span>
            <Diamond className="band-divider" aria-hidden="true" />
            <span>FULLSTACK DEVELOPMENT</span>
            <Diamond className="band-divider" aria-hidden="true" />
            <span>DISTRIBUTED SYSTEMS</span>
            <Diamond className="band-divider" aria-hidden="true" />
            <span>REAL-WORLD IMPACT</span>
          </div>
        </div>

        <section
          id="about"
          className="section container"
          aria-labelledby="about-title"
        >
          <div className="about-grid">
            <Reveal>
              <span className="eyebrow">
                <span>01 /</span> A LITTLE CONTEXT
              </span>
              <h2 id="about-title">
                Curious by nature.
                <br />
                <span className="serif">Engineer by craft.</span>
              </h2>
              <div className="about-signature">
                Son<span>.</span>
                <ArrowUpRight size={28} strokeWidth={1} aria-hidden="true" />
              </div>
            </Reveal>
            <Reveal delay={60} className="about-copy">
              <p>
                I’m Son, a software engineer who enjoys understanding how things
                work — and making them work better.
              </p>
              <p>
                My work spans financial services, social commerce, healthcare,
                and IoT. From a React interface to an event-driven backend, I
                care about the details that make a system dependable and a
                product feel right.
              </p>
              <p>
                Today, I’m building backend services at{' '}
                <strong>Lendbiz / Finy / 3Gang</strong> and contributing across
                the stack at <strong>Pandas Software.</strong>
              </p>
            </Reveal>
          </div>
          <Reveal className="numbers-row">
            <div>
              <strong>
                2<span>+</span>
              </strong>
              <span>Years building software</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Professional environments</span>
            </div>
            <div>
              <strong>
                3.4<span>/4</span>
              </strong>
              <span>GPA · FPT University</span>
            </div>
            <div>
              <strong>
                760<span>/990</span>
              </strong>
              <span>TOEIC · English</span>
              <a
                className="certificate-link"
                href={profile.toeicCertificate}
                target="_blank"
                rel="noopener noreferrer"
              >
                View certificate <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </section>

        <section
          id="experience"
          className="section section-bordered"
          aria-label="Professional experience"
        >
          <div className="container">
            <SectionHeading
              number="02"
              label="THE JOURNEY"
              description="Different domains. Real challenges. A growing perspective on what good engineering looks like."
            >
              Where I’ve
              <br />
              <span className="serif">made an impact.</span>
            </SectionHeading>
            <div className="experience-list">
              {experiences.map((experience, index) => (
                <ExperienceItem
                  key={experience.company}
                  experience={experience}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="section container"
          aria-label="Selected projects"
        >
          <SectionHeading
            number="03"
            label="SELECTED WORK"
            description="A few projects from my personal and team work — putting ideas into practice, one build at a time."
          >
            Less talk.
            <br />
            <span className="serif">More building.</span>
          </SectionHeading>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <Reveal key={project.name} delay={index * 50}>
                <article className={`project-card project-${project.color}`}>
                  <a
                    className="project-visual"
                    href={project.links[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.links[0].label}: ${project.name}`}
                  >
                    <span className="project-number mono">0{index + 1}</span>
                    <div className="project-browser">
                      <span className="browser-chrome" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        <span>{project.name.toLowerCase()} / preview</span>
                      </span>
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width={960}
                        height={490}
                        loading="lazy"
                      />
                    </div>
                    <span className="project-open">
                      <ArrowUpRight size={22} aria-hidden="true" />
                    </span>
                  </a>
                  <div className="project-content">
                    <span className="mono category">{project.category}</span>
                    <h3>
                      {project.name}
                      <span>{project.subtitle}</span>
                    </h3>
                    <p>{project.description}</p>
                    <div className="tags">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label === 'Source code' ? (
                            <Github size={15} aria-hidden="true" />
                          ) : null}
                          {link.label}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="github-note">
            <span>There’s always something in progress.</span>
            <a
              className="text-link"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              Find me on GitHub <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </Reveal>
        </section>

        <section
          id="stack"
          className="section section-bordered"
          aria-label="Technical toolkit"
        >
          <div className="container">
            <SectionHeading
              number="04"
              label="TOOLS OF THE TRADE"
              description="A practical toolkit for the whole lifecycle, from the first API design to understanding a system in production."
            >
              The right tools.
              <br />
              <span className="serif">The bigger picture.</span>
            </SectionHeading>
            <div className="skills-grid">
              {skillGroups.map((group, index) => {
                const Icon = icons[group.icon as keyof typeof icons];
                return (
                  <Reveal key={group.name} delay={index * 40}>
                    <article className="skill-card">
                      <div className="skill-top">
                        <span className="skill-icon">
                          <Icon
                            size={23}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </span>
                        <span className="mono">0{index + 1}</span>
                      </div>
                      <p className="skill-detail">{group.detail}</p>
                      <h3>{group.name}</h3>
                      <div className="tags">
                        {group.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
            <Reveal className="learning-grid">
              <article className="learning-card">
                <GraduationCap size={23} strokeWidth={1.5} aria-hidden="true" />
                <span className="eyebrow">THE FOUNDATION</span>
                <h3>FPT University</h3>
                <p>Software Engineering</p>
                <span className="learning-highlight">
                  <Award size={16} aria-hidden="true" />
                  100% university scholarship
                </span>
                <p className="learning-small">
                  Tech Club Championship 2024
                  <br />F Talent Code 2024 participant
                </p>
              </article>
              <article className="learning-card">
                <HeartHandshake
                  size={23}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="eyebrow">BEYOND THE CODE</span>
                <h3>JCI Thang Long</h3>
                <p>
                  Vice Event Director
                  <br />
                  Technology & Digital Transformation
                </p>
                <p className="learning-small">
                  Global Citizen Day 2026
                  <br />
                  New Year Convention 2027
                </p>
              </article>
              <article className="learning-card">
                <Globe2 size={23} strokeWidth={1.5} aria-hidden="true" />
                <span className="eyebrow">STAYING CONNECTED</span>
                <h3>Always learning.</h3>
                <p>
                  English{' '}
                  <a
                    className="certificate-link"
                    href={profile.toeicCertificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View English TOEIC 760 certificate (opens in a new tab)"
                  >
                    / TOEIC 760 <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <br />
                  Japanese <span className="inline-muted">/ Elementary</span>
                </p>
                <p className="learning-small">
                  Different languages. Different perspectives.
                  <br />
                  More ways to connect.
                </p>
              </article>
            </Reveal>
          </div>
        </section>

        <section
          id="contact"
          className="section container contact-section"
          aria-labelledby="contact-title"
        >
          <div className="contact-grid">
            <Reveal className="contact-copy">
              <span className="eyebrow">
                <span>05 /</span> WHAT’S NEXT?
              </span>
              <h2 id="contact-title">
                Good things start
                <br />
                with a <span className="serif">hello.</span>
                <ArrowUpRight
                  className="contact-arrow"
                  size={45}
                  strokeWidth={1.1}
                  aria-hidden="true"
                />
              </h2>
              <p>
                Have a project in mind, an interesting opportunity, or a problem
                worth solving? I’d love to hear about it.
              </p>
              <a href={`mailto:${profile.email}`} className="contact-email">
                {profile.email}
                <ArrowUpRight size={24} aria-hidden="true" />
              </a>
              <button type="button" className="copy-email" onClick={copyEmail}>
                {copied ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                <span>{copied ? 'Email copied' : 'Copy email address'}</span>
              </button>
              <span className="sr-only" role="status">
                {copied
                  ? 'Email address copied to clipboard.'
                  : copyFailed
                    ? 'Could not copy. Please use the email link.'
                    : ''}
              </span>
              <div className="contact-meta">
                <span>
                  <MapPin size={15} aria-hidden="true" />
                  Ha Noi, Vietnam
                </span>
                <a href="tel:+84852187503">{profile.phone}</a>
              </div>
              <div className="contact-socials">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={17} aria-hidden="true" /> GitHub{' '}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={17} aria-hidden="true" /> LinkedIn{' '}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
            <Reveal delay={70}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a
            href="#home"
            className="brand footer-brand"
            aria-label="Back to home"
          >
            <span className="brand-symbol">
              s<span>.</span>
            </span>
            <span>Thoughtfully built, by Son.</span>
          </a>
          <span className="footer-copyright">
            © {new Date().getFullYear()} Duong Minh Son
          </span>
          <a href="#home" className="back-top">
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </footer>
      {!reducedMotion && (
        <button
          type="button"
          className="motion-control"
          onClick={() => setMotionPaused(!motionPaused)}
          aria-label={
            motionPaused
              ? 'Resume background animations'
              : 'Pause background animations'
          }
          aria-pressed={motionPaused}
          title={motionPaused ? 'Resume motion' : 'Pause motion'}
        >
          <AudioLines size={15} aria-hidden="true" />
          {motionPaused ? (
            <Play size={11} aria-hidden="true" />
          ) : (
            <Pause size={11} aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
