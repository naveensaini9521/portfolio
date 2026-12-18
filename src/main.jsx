
import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Download,
  ExternalLink,
  Menu,
  X,
  Moon,
  Sun,
  Terminal,
  Server,
  Database,
  Cloud,
  GitBranch,
  Code2,
  Layers,
  MapPin,
  ShieldCheck,
  Activity,
  Boxes,
  CheckCircle2,
  Sparkles,
  Briefcase,
  Award,
  Cpu,
  Lock
} from 'lucide-react';
import './styles.css';
import './portfolio-redesign.css';


const IDENTITY = {
  name: 'Naveen Saini',
  role: 'Backend & Cloud/DevOps Engineer',
  location: 'Jaipur, Rajasthan, India',
  availability: 'Open to Relocate · Immediate Joiner',
  phone: '+91-9521154281',
  email: 'mailto:naveensaini6378@gmail.com',
  emailDisplay: 'naveensaini6378@gmail.com',
  github: 'https://github.com/naveensaini9521',
  linkedin: 'https://www.linkedin.com/in/naveen-saini-7ba247262',
  leetcode: 'https://leetcode.com/u/naveensaini9521/',
  portfolio: 'https://naveen-saini-portfolio.naveensaini6378.workers.dev',
  resume: '/Naveen_resume_SD.pdf'
};


const SIGNALS = [
  { value: '10+', label: 'REST API endpoints built and deployed' },
  { value: '25%', label: 'API latency improvement through optimization' },
  { value: '6', label: 'Hands-on technical projects' },
  { value: '5', label: 'Target engineering role categories' }
];


const SKILLS = [
  {
    area: 'Backend Engineering',
    icon: Code2,
    summary:
      'Building REST APIs, backend services, authentication systems and microservices.',
    core: [
      'Python',
      'FastAPI',
      'Flask',
      'REST APIs',
      'SQLAlchemy',
      'JWT',
      'Microservices',
      'Pydantic'
    ],
    working: [
      'AsyncIO',
      'OAuth2',
      'WebSockets',
      'Socket.IO',
      'Uvicorn',
      'Alembic',
      'Pytest'
    ]
  },
  {
    area: 'Cloud & DevOps',
    icon: Cloud,
    summary:
      'Containerization, orchestration, CI/CD automation and infrastructure management.',
    core: [
      'Docker',
      'Kubernetes',
      'Jenkins',
      'GitHub Actions',
      'Linux',
      'Git',
      'Bash'
    ],
    working: [
      'Minikube',
      'Kind',
      'Helm',
      'Nginx',
      'Prometheus',
      'Grafana',
      'ArgoCD'
    ]
  },
  {
    area: 'Cloud & Infrastructure as Code',
    icon: Server,
    summary:
      'Cloud fundamentals, infrastructure provisioning and configuration automation.',
    core: [
      'AWS EC2',
      'AWS IAM',
      'AWS VPC',
      'AWS S3',
      'Terraform',
      'Ansible'
    ],
    working: [
      'AWS ECS',
      'Security Groups',
      'Subnets',
      'Infrastructure as Code',
      'Configuration Management'
    ]
  },
  {
    area: 'Databases & Messaging',
    icon: Database,
    summary:
      'Relational databases, NoSQL, caching, indexing and event-driven communication.',
    core: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Redis',
      'SQLAlchemy ORM',
      'Database Indexing'
    ],
    working: [
      'Apache Kafka',
      'MongoDB Motor',
      'Aggregation Pipelines',
      'Connection Pooling',
      'Database Migrations'
    ]
  },
  {
    area: 'Frontend & Full Stack',
    icon: Layers,
    summary:
      'Building responsive interfaces and integrating frontend applications with backend APIs.',
    core: [
      'React.js',
      'JavaScript',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'REST/JSON Integration'
    ],
    working: [
      'Next.js',
      'Redux',
      'Vite',
      'Framer Motion',
      'Axios',
      'Responsive Design'
    ]
  },
  {
    area: 'Cloud-Native & Security',
    icon: ShieldCheck,
    summary:
      'Service communication, authentication, traffic management and application security.',
    core: [
      'Keycloak',
      'JWT Authentication',
      'Istio',
      'Kubernetes RBAC',
      'Docker',
      'API Gateway'
    ],
    working: [
      'KrakenD',
      'MinIO',
      'Meilisearch',
      'NetworkPolicies',
      'Health Probes',
      'Secrets Management',
      'TLS/SSL'
    ]
  },
  {
    area: 'Programming & Developer Tools',
    icon: Terminal,
    summary:
      'Programming, debugging, version control and development workflows.',
    core: [
      'Python',
      'Bash',
      'SQL',
      'C++',
      'JavaScript',
      'Linux',
      'Git',
      'GitHub'
    ],
    working: [
      'Postman',
      'VS Code',
      'Makefile',
      'Vim',
      'Valgrind',
      'Claude',
      'GitHub Copilot'
    ]
  },
  {
    area: 'Monitoring & Reliability',
    icon: Activity,
    summary:
      'Application monitoring, anomaly detection, logging and system observability.',
    core: [
      'Prometheus',
      'Grafana',
      'Centralized Logging',
      'Health Checks',
      'Application Monitoring'
    ],
    working: [
      'Scikit-learn',
      'XGBoost',
      'Isolation Forest',
      'Random Forest',
      'Redis-based Caching'
    ]
  }
];


const EXPERIENCE = [
  {
    role: 'Python Backend Developer Intern',
    company: 'Datacube Softech Pvt. Ltd.',
    location: 'Jaipur, Rajasthan, India',
    period: 'May 2024 — Jul 2024',
    scope:
      'Developed backend APIs and contributed to database optimization, application integration and debugging.',
    highlights: [
      'Built and deployed **10+ REST API endpoints** using Flask and SQLAlchemy.',
      'Improved API response latency by approximately **25%** through database indexing and query optimization.',
      'Collaborated on backend integration, automated testing and debugging across Linux-based development environments.',
      'Developed frontend components using HTML, CSS, Bootstrap and jQuery.',
      'Used Scrapy and BeautifulSoup for web scraping and data extraction.'
    ]
  }
];


const PROJECTS = [
  {
    title: 'Shopping Mart — E-Commerce Microservices Platform',
    category: 'Backend · Microservices · Cloud Native',
    status: 'Featured',
    summary:
      'A cloud-native e-commerce platform built with Next.js and Python FastAPI microservices, integrating centralized authentication, product management, caching, event-driven communication and Kubernetes orchestration.',
    impact: [
      'Designed independent backend services for authentication, products, cart, orders, payments, media and search.',
      'Integrated **Keycloak** for centralized identity management, JWT authentication and role-based access control.',
      'Integrated **PostgreSQL, Redis and Kafka** for persistence, caching and event-driven communication.',
      'Containerized services with Docker and configured Kubernetes workloads using **Kind and Istio**.',
      'Integrated **KrakenD API Gateway, MinIO and Meilisearch** for API routing, media storage and product search.',
      'Created automated setup and deployment scripts for reproducible local environments.'
    ],
    stack: [
      'Python',
      'FastAPI',
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'Kafka',
      'Docker',
      'Kubernetes',
      'Kind',
      'Istio',
      'Keycloak',
      'KrakenD',
      'MinIO',
      'Meilisearch'
    ],
    repo: `${IDENTITY.github}/shopping-mart`
  },
  {
    title: 'DDoS Defense System — ML-Based Traffic Detection',
    category: 'Cybersecurity · Machine Learning · DevOps',
    status: 'Featured',
    summary:
      'A defensive network traffic monitoring and mitigation system using machine learning models to identify anomalous HTTP traffic and automate IP/ASN-level mitigation.',
    impact: [
      'Developed a traffic detection pipeline using an ensemble of **Isolation Forest, Random Forest and XGBoost** models.',
      'Analyzed **12 HTTP traffic features per IP** for anomaly detection and threat classification.',
      'Automated defensive IP/ASN-level mitigation using Linux iptables and ipset.',
      'Processed **4,401 network prefixes with a single rule in approximately 0.7 seconds**.',
      'Integrated FastAPI and Redis for mitigation control and Prometheus/Grafana for monitoring and visualization.'
    ],
    stack: [
      'Python',
      'Machine Learning',
      'Scikit-learn',
      'XGBoost',
      'FastAPI',
      'Redis',
      'iptables',
      'ipset',
      'Docker',
      'Prometheus',
      'Grafana'
    ],
    repo: `${IDENTITY.github}/ddos-defense`
  },
  {
    title: 'Event Ticket Booking System',
    category: 'Backend · Database · TDD',
    status: 'In Progress',
    summary:
      'A backend-focused event ticket booking application built with FastAPI and PostgreSQL, developed with an emphasis on test-driven development and reliable booking workflows.',
    impact: [
      'Building REST API services using Python, FastAPI and SQLAlchemy.',
      'Configuring PostgreSQL with Docker Compose for local database development.',
      'Following a test-driven development workflow for backend features.',
      'Organizing application configuration, database connectivity and automated tests.'
    ],
    stack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Pytest',
      'Docker',
      'Docker Compose'
    ],
    repo: `${IDENTITY.github}/event-ticket-booking-system`
  },
  {
    title: 'Real-Time Log Monitoring Platform',
    category: 'Backend · Observability · Cloud',
    status: 'Featured',
    summary:
      'A distributed log ingestion and observability platform using asynchronous Python agents, FastAPI, MongoDB and a React operator interface for centralized monitoring.',
    impact: [
      'Engineered asynchronous Python agents for continuous filesystem monitoring and log event streaming.',
      'Built **non-blocking FastAPI services** using Python AsyncIO and MongoDB Motor.',
      'Implemented centralized log collection, processing and retrieval across distributed application components.',
      'Used MongoDB aggregation pipelines for log querying and analysis.',
      'Automated AWS infrastructure provisioning and configuration workflows using **Terraform and Ansible**.'
    ],
    stack: [
      'Python',
      'FastAPI',
      'Flask',
      'React',
      'MongoDB',
      'Motor',
      'AsyncIO',
      'Terraform',
      'Ansible',
      'AWS'
    ],
    repo: `${IDENTITY.github}/Log_monitoring_system`
  },
  {
    title: 'Voting App — Kubernetes Deployment',
    category: 'DevOps · CI/CD · Kubernetes',
    summary:
      'A multi-service voting application containerized and deployed in a local Kubernetes environment, featuring automated setup, persistent data services and ingress routing.',
    impact: [
      'Automated local environment setup using bootstrap scripts and Makefile targets.',
      'Configured Redis and PostgreSQL as stateful workloads with persistent volumes.',
      'Implemented Nginx Ingress, NetworkPolicies, liveness/readiness probes and resource limits.',
      'Integrated Jenkins CI checks and deployment workflows.',
      'Practiced reproducible containerized application deployment using Kubernetes.'
    ],
    stack: [
      'Docker',
      'Kubernetes',
      'Minikube',
      'Jenkins',
      'Nginx',
      'Redis',
      'PostgreSQL'
    ],
    repo: `${IDENTITY.github}/voting-app`
  },
  {
    title: 'Smart Voting System with Face Recognition',
    category: 'Full Stack · Computer Vision',
    summary:
      'A full-stack voting platform combining Flask, React, JWT authentication, real-time communication and OpenCV-based voter verification.',
    impact: [
      'Implemented JWT authentication and role-based REST APIs.',
      'Integrated OpenCV and KNN-based face verification.',
      'Implemented real-time election updates using Socket.IO.',
      'Integrated MongoDB and Redis for backend data management and caching.',
      'Containerized application services using Docker.'
    ],
    stack: [
      'Python',
      'Flask',
      'React',
      'MongoDB',
      'JWT',
      'OpenCV',
      'KNN',
      'Socket.IO',
      'Redis',
      'Docker'
    ],
    repo: `${IDENTITY.github}/Smart-Voting-System-with-Face-Recognition`
  },

];


function RichText({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, index) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={index}>{part.slice(2, -2)}</strong>
        ) : (
          <React.Fragment key={index}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: {
    duration: 0.5,
    delay,
    ease: [0.22, 1, 0.36, 1]
  }
});


function App() {
  const prefersReduced = useReducedMotion();

  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';

    const saved = window.localStorage.getItem('ns-theme');

    if (saved) return saved;

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('ns-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nav = useMemo(
    () => [
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'experience', label: 'Experience' },
      { id: 'projects', label: 'Projects' },
      { id: 'education', label: 'Education' },
      { id: 'contact', label: 'Contact' }
    ],
    []
  );

  return (
    <div className="app">

      {/* NAVIGATION */}

      <header className={scrolled ? 'nav scrolled' : 'nav'}>
        <a className="brand" href="#top" aria-label="Home">
          <span className="brand-mark">NS</span>

          <span className="brand-text">
            Naveen Saini <em>/ engineer</em>
          </span>
        </a>

        <nav
          className={open ? 'navlinks open' : 'navlinks'}
          aria-label="Primary"
        >
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navactions">
          <button
            className="iconbtn"
            onClick={() =>
              setTheme(theme === 'light' ? 'dark' : 'light')
            }
            aria-label="Toggle color theme"
            aria-pressed={theme === 'dark'}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          <a className="contactbtn" href={IDENTITY.email}>
            Let's talk <ArrowUpRight size={15} />
          </a>

          <button
            className="menu"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="top">

        {/* HERO */}

        <section className="hero section">
          <div className="hero-grid">

            <div>
              <motion.div
                className="eyebrow"
                {...(prefersReduced ? {} : fadeUp(0))}
              >
                <span className="dot" />
                Open to opportunities · Immediate joiner
              </motion.div>

              <motion.h1
                {...(prefersReduced ? {} : fadeUp(0.05))}
              >
                I build backend systems
                <br />
                and engineer the <em>infrastructure</em>
                <br />
                behind them.
              </motion.h1>

              <motion.p
                className="hero-lead"
                {...(prefersReduced ? {} : fadeUp(0.1))}
              >
                Python developer with hands-on experience in backend
                engineering, full-stack applications, containerization,
                Kubernetes and cloud infrastructure. I enjoy building
                reliable APIs, solving engineering problems and automating
                development workflows.
              </motion.p>

              <motion.div
                className="hero-actions"
                {...(prefersReduced ? {} : fadeUp(0.15))}
              >
                <a className="primary" href="#projects">
                  Explore my projects <ArrowRight size={17} />
                </a>

                <a
                  className="secondary"
                  href={IDENTITY.resume}
                  download
                >
                  <Download size={16} /> Résumé
                </a>

                <a
                  className="ghost"
                  href={IDENTITY.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <GitBranch size={15} /> GitHub
                </a>

                <a
                  className="ghost"
                  href={IDENTITY.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={15} /> LinkedIn
                </a>
              </motion.div>

              <div className="trustline">
                <CheckCircle2 size={15} />
                <span>B.Tech IT · CGPA 8.5/10</span>

                <span className="sep" />

                <MapPin size={14} />
                <span>Jaipur, India · Open to relocation</span>
              </div>

              <div className="trustline">
                <Briefcase size={15} />
                <span>
                  Open to Python, Backend, Full Stack, DevOps and Software roles
                </span>
              </div>
            </div>

            {/* TERMINAL */}

            <div className="terminal" aria-hidden="true">
              <div className="termbar">
                <span />
                <span />
                <span />
                <label>naveen@developer — zsh</label>
              </div>

              <div className="termcode">
                <p><b>$</b> whoami</p>
                <p className="accent">
                  naveen-saini :: backend / cloud / devops
                </p>

                <p><b>$</b> cat stack.yml</p>

                <p>
                  <span className="k">runtime</span>:
                  <span className="v"> python · fastapi</span>
                </p>

                <p>
                  <span className="k">frontend</span>:
                  <span className="v"> react · next.js · typescript</span>
                </p>

                <p>
                  <span className="k">database</span>:
                  <span className="v"> postgres · mongodb · redis</span>
                </p>

                <p>
                  <span className="k">messaging</span>:
                  <span className="v"> kafka</span>
                </p>

                <p>
                  <span className="k">containers</span>:
                  <span className="v"> docker · kubernetes</span>
                </p>

                <p>
                  <span className="k">cloud</span>:
                  <span className="v"> aws · terraform · ansible</span>
                </p>

                <p>
                  <span className="k">security</span>:
                  <span className="v"> keycloak · jwt · rbac</span>
                </p>

                <p>
                  <span className="k">ci/cd</span>:
                  <span className="v"> jenkins · github-actions</span>
                </p>

                <p><b>$</b> ls ~/projects</p>

                <p className="muted">shopping-mart/</p>
                <p className="muted">ddos-defense/</p>
                <p className="muted">log-monitoring/</p>
                <p className="muted">voting-app/</p>
                <p className="muted">event-booking/</p>

                <p><b>$</b> <span className="cursor">_</span></p>
              </div>
            </div>

          </div>

          {/* STATISTICS */}

          <div className="stats">
            {SIGNALS.map((signal) => (
              <div key={signal.label}>
                <strong>{signal.value}</strong>
                <span>{signal.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}

        <section id="about" className="section split">
          <div className="sectionhead">
            <span>01 — About</span>
            <h2>Engineer, end to end.</h2>
            <p>
              Backend development, cloud infrastructure and
              practical problem-solving.
            </p>
          </div>

          <div className="aboutcopy">
            <p className="lead">
              I'm Naveen — an Information Technology graduate focused
              on building backend services, full-stack applications
              and cloud-native systems.
            </p>

            <p>
              My technical interests span <strong>Python backend
                development</strong>, API design, microservices,
              databases and DevOps. I work with Flask and FastAPI
              for backend development, React and Next.js for
              frontend applications, and Docker and Kubernetes
              for containerized environments.
            </p>

            <p>
              I've also worked on infrastructure automation using
              Terraform and Ansible, CI/CD workflows with Jenkins
              and GitHub Actions, and monitoring with Prometheus
              and Grafana. My projects include an e-commerce
              microservices platform, an ML-based DDoS defense
              system and a real-time log monitoring platform.
            </p>

            <p>
              I enjoy learning new technologies, writing maintainable
              code and solving practical engineering challenges.
              I'm looking for an opportunity to contribute to a
              development team while growing as an engineer.
            </p>

            <div className="mini-grid">
              <div>
                <Code2 size={18} />
                <b>Backend first</b>
                <span>Python · FastAPI · Flask · REST</span>
              </div>

              <div>
                <Server size={18} />
                <b>Cloud native</b>
                <span>Docker · Kubernetes · AWS</span>
              </div>

              <div>
                <GitBranch size={18} />
                <b>Automation</b>
                <span>Jenkins · GitHub Actions · Terraform</span>
              </div>
            </div>
          </div>

          <aside className="quickfacts">
            <h3>At a glance</h3>

            <ul>
              <li>
                <MapPin size={16} />
                <span>Jaipur, Rajasthan · Open to relocation</span>
              </li>

              <li>
                <Award size={16} />
                <span>
                  B.Tech Information Technology · CGPA 8.5/10
                </span>
              </li>

              <li>
                <Activity size={16} />
                <span>Hands-on backend and cloud-native projects</span>
              </li>

              <li>
                <Briefcase size={16} />
                <span>Immediate joiner · Open to full-time roles</span>
              </li>

              <li>
                <Cpu size={16} />
                <span>Python · Backend · Full Stack · DevOps</span>
              </li>
            </ul>
          </aside>
        </section>

        {/* SKILLS */}

        <section id="skills" className="section">
          <div className="sectionhead">
            <span>02 — Technical Skills</span>
            <h2>Tools I build with.</h2>
            <p>
              Technologies grouped by engineering capability.
              Solid chips represent core skills; dashed chips
              represent working knowledge.
            </p>
          </div>

          <div className="skillgrid">
            {SKILLS.map((group, index) => {
              const Icon = group.icon;

              return (
                <motion.div
                  className="skillcard"
                  key={group.area}
                  {...(prefersReduced ? {} : fadeUp(index * 0.04))}
                >
                  <div className="skillcard-head">
                    <span className="skill-icon">
                      <Icon size={17} />
                    </span>

                    <h3>{group.area}</h3>
                  </div>

                  <p className="skillcard-blurb">
                    {group.summary}
                  </p>

                  <div className="skill-tier">
                    <span className="tier-label">Core</span>

                    <div className="chips">
                      {group.core.map((skill) => (
                        <span key={skill} className="chip-core">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="skill-tier">
                    <span className="tier-label">Working</span>

                    <div className="chips">
                      {group.working.map((skill) => (
                        <span key={skill} className="chip-soft">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE */}

        <section id="experience" className="section split">
          <div className="sectionhead">
            <span>03 — Experience</span>
            <h2>Where I've contributed.</h2>
            <p>
              Professional experience in Python backend development.
            </p>
          </div>

          <div className="timeline">
            {EXPERIENCE.map((job) => (
              <div className="timelineitem" key={job.role}>
                <div className="time">
                  <span>{job.period}</span>
                  <b>{job.role}</b>
                  <small>
                    {job.company} · {job.location}
                  </small>
                  <em className="scope">{job.scope}</em>
                </div>

                <ul>
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>
                      <RichText text={highlight} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}

        <section id="projects" className="section">
          <div className="sectionhead">
            <span>04 — Selected Projects</span>
            <h2>Built through hands-on engineering.</h2>
            <p>
              Backend applications, microservices, machine learning,
              cloud infrastructure, containerization and observability.
            </p>
          </div>

          <div className="projectgrid">
            {PROJECTS.map((project, index) => (
              <motion.article
                className="project"
                key={project.title}
                {...(prefersReduced ? {} : fadeUp(index * 0.04))}
              >
                <div className="projecttop">
                  <span className="projectnum">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  {project.status && (
                    <span className="projecttype">
                      {project.status}
                    </span>
                  )}

                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} repository`}
                    className="iconlink"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>

                <span className="projecttype">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.summary}</p>

                <ul className="impact">
                  {project.impact.map((item) => (
                    <li key={item}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>

                <div className="chips">
                  {project.stack.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <a
                  className="repolink"
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  View source <ArrowUpRight size={15} />
                </a>
              </motion.article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}

        <section id="education" className="section education">
          <div className="sectionhead">
            <span>05 — Education</span>
            <h2>Academic background.</h2>
          </div>

          <div className="edu-card">
            <div className="eduicon">
              <Award size={20} />
            </div>

            <div>
              <span>2022 — 2026</span>

              <h2>Bachelor of Technology</h2>

              <p>
                Information Technology · Rajasthan Technical University,
                Kota
              </p>

              <strong>CGPA: 8.5 / 10</strong>
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section id="contact" className="section contact">
          <div>
            <span className="eyebrow">06 — Get in touch</span>

            <h2>
              Let's build something
              <br />
              <em>meaningful together.</em>
            </h2>

            <p>
              I'm actively looking for entry-level opportunities in
              Python development, backend engineering, full-stack
              development, DevOps and software engineering.
              Available for immediate joining and open to relocation.
            </p>

            <div className="contact-tags">
              <span>Python Developer</span>
              <span>Backend Developer</span>
              <span>Full Stack Developer</span>
              <span>DevOps Engineer</span>
              <span>Software Engineer</span>
            </div>
          </div>

          <div className="contactlinks">
            <a href={IDENTITY.email}>
              <Mail size={18} />

              <span>
                <small>Email</small>
                {IDENTITY.emailDisplay}
              </span>

              <ArrowUpRight size={16} />
            </a>

            <a href={`tel:${IDENTITY.phone}`}>
              <Briefcase size={18} />

              <span>
                <small>Phone</small>
                {IDENTITY.phone}
              </span>

              <ArrowUpRight size={16} />
            </a>

            <a
              href={IDENTITY.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={18} />

              <span>
                <small>LinkedIn</small>
                naveen-saini-7ba247262
              </span>

              <ArrowUpRight size={16} />
            </a>

            <a
              href={IDENTITY.github}
              target="_blank"
              rel="noreferrer"
            >
              <GitBranch size={18} />

              <span>
                <small>GitHub</small>
                naveensaini9521
              </span>

              <ArrowUpRight size={16} />
            </a>

            <a
              href={IDENTITY.leetcode}
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={18} />

              <span>
                <small>LeetCode</small>
                naveensaini9521
              </span>

              <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer>
        <span>
          © {new Date().getFullYear()} Naveen Saini
        </span>

        <span className="footer-mid">
          <Sparkles size={13} />
          React · Vite · Framer Motion
        </span>

        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);