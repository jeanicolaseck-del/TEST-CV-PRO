import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Calculator,
  Cpu,
  Download,
  GraduationCap,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react'

function LinkedInIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

gsap.registerPlugin(ScrollTrigger)

const PROFILE = {
  initials: 'JNS',
  fullName: 'Jean Nicolas Seck',
  role: 'Responsable Qualité, Sécurité & Environnement (QSE)',
  stats: [
    'Parcours terrain & direction',
    '3 pôles de maîtrise',
    'Industrie · Finance · QSE',
  ],
  cvUrl: '/CV-Jean-Nicolas-Seck.pdf',
  heroImage:
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=2000&q=85',
  manifestoLead:
    "Après une formation au lycée technique, j'ai débuté mon parcours professionnel sur le terrain en tant qu'ouvrier professionnel. Guidé par la rigueur analytique et la curiosité technologique, je me suis ensuite orienté vers la comptabilité tout en développant une maîtrise concrète de l'informatique.",
  manifestoBody:
    "Aujourd'hui Responsable Qualité, Sécurité et Environnement (QSE), je fédère cette triple culture — atelier industriel, gestion financière et systèmes d'information — pour piloter des démarches de conformité exigeantes, sécuriser les opérations et accompagner la performance durable des équipes.",
  vision: 'Toujours apprendre et évoluer vers le meilleur.',
}

const EXPERIENCES = [
  {
    period: 'POSTE ACTUEL · DIRECTION QSE',
    title: 'Responsable Qualité, Sécurité & Environnement (QSE)',
    company: 'Pilotage des Systèmes de Management & Conformité',
    description:
      "Déploiement et suivi du système QSE, évaluation des risques professionnels, animation de la culture sécurité sur le terrain, audits internes et pilotage de l'amélioration continue.",
    tag: 'Qualiticien & Pilotage QSE',
  },
  {
    period: 'ÉVOLUTION ANALYTIQUE & SI',
    title: 'Comptable & Responsable Informatique',
    company: 'Gestion Financière & Systèmes d’Information',
    description:
      "Tenue de la comptabilité, fiabilisation des états financiers et administration complète de l'infrastructure informatique : automatisation des processus, support utilisateurs et sécurisation des données.",
    tag: 'Comptabilité & Informatique',
  },
  {
    period: 'SOCLE INDUSTRIEL',
    title: 'Outilleur-Ajusteur (Ouvrier Professionnel)',
    company: 'Atelier de Réparation — Grande Usine Industrielle',
    description:
      "Fabrication, réglage et maintenance de précision sur outillages de production en atelier de réparation. Maîtrise de l'ajustage mécanique, du contrôle dimensionnel et des standards de sécurité atelier.",
    tag: 'Outillage & Précision',
  },
]

const SKILLS = [
  {
    id: 'qse',
    shortLabel: 'QSE & Audits',
    name: 'Management Qualité (QSE)',
    level: 95,
    icon: ShieldCheck,
    summary:
      'Conception de référentiels QSE, audits internes, plans de prévention et amélioration continue orientée terrain.',
  },
  {
    id: 'securite',
    shortLabel: 'Sécurité & Env.',
    name: 'Sécurité & Environnement',
    level: 92,
    icon: Award,
    summary:
      'Analyse des risques, conformité réglementaire HSE, prévention des incidents et sensibilisation opérationnelle.',
  },
  {
    id: 'informatique',
    shortLabel: 'Informatique',
    name: 'Informatique & Systèmes',
    level: 88,
    icon: Cpu,
    summary:
      'Administration de parc, structuration des outils numériques, automatisation et fiabilisation des flux de données.',
  },
  {
    id: 'comptabilite',
    shortLabel: 'Comptabilité',
    name: 'Comptabilité & Gestion',
    level: 86,
    icon: Calculator,
    summary:
      'Rigueur comptable, suivi budgétaire, contrôle des écritures et lecture financière de la performance.',
  },
  {
    id: 'outillage',
    shortLabel: 'Outilleur-Ajusteur',
    name: 'Outillage & Ajustage Industriel',
    level: 90,
    icon: Wrench,
    summary:
      "Savoir-faire mécanique d'atelier, maintenance d'outillages complexes et compréhension intime des réalités de production.",
  },
]

const FORMATIONS = [
  {
    year: 'SPÉCIALISATION CONTINUE',
    degree: 'Management Qualité, Sécurité & Environnement (QSE)',
    institution:
      'Normes ISO 9001, ISO 14001 & ISO 45001 — Audit, Conformité & Prévention des Risques',
  },
  {
    year: 'DOUBLE COMPÉTENCE',
    degree: 'Comptabilité Générale & Informatique de Gestion',
    institution:
      "Gestion comptable, pilotage administratif et administration des systèmes d'information",
  },
  {
    year: 'FORMATION INITIALE',
    degree: 'Formation Technique — Génie Mécanique & Outillage',
    institution:
      'Lycée Technique — Bases industrielles, ajustage de précision et atelier de fabrication',
  },
]

const CONTACT_LINKS = [
  {
    label: 'Email professionnel',
    value: 'jeanicolaseck@gmail.com',
    href: 'mailto:jeanicolaseck@gmail.com',
    icon: Mail,
  },
  {
    label: 'Téléphone',
    value: '767207397',
    href: 'tel:767207397',
    icon: Phone,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/jean-nicolas-seck-7b6b6a288',
    href: 'https://www.linkedin.com/in/jean-nicolas-seck-7b6b6a288',
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: 'Dossier QSE',
    value: 'Télécharger le CV complet (PDF)',
    href: PROFILE.cvUrl,
    icon: Briefcase,
    download: 'CV-Jean-Nicolas-Seck.pdf',
  },
]

const NAV_ITEMS = [
  { label: 'À propos', href: '#apropos' },
  { label: 'Expérience', href: '#experience' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Contact', href: '#contact' },
]

/** Convert polar coordinates (0° at top) into SVG cartesian coordinates. */
function polarToCartesian(cx, cy, radius, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: Number((cx + radius * Math.cos(rad)).toFixed(2)),
    y: Number((cy + radius * Math.sin(rad)).toFixed(2)),
  }
}

/** Build an SVG closed path string from an array of { x, y } vertices. */
function buildPolygonPath(points) {
  return (
    points
      .map((pt, index) => `${index === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
      .join(' ') + ' Z'
  )
}

export default function App() {
  const rootRef = useRef(null)
  const heroRef = useRef(null)
  const radarPathRef = useRef(null)
  const [isOverHero, setIsOverHero] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSkillId, setActiveSkillId] = useState(SKILLS[0].id)

  const activeSkill =
    SKILLS.find((skill) => skill.id === activeSkillId) || SKILLS[0]

  // Navbar morphing via IntersectionObserver
  useEffect(() => {
    const heroEl = heroRef.current
    if (!heroEl) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOverHero(entry.isIntersecting)
      },
      { threshold: 0.12 }
    )

    observer.observe(heroEl)
    return () => observer.disconnect()
  }, [])

  // GSAP lifecycle with gsap.context() and ScrollTrigger cleanup
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero stagger fade-up (0.12s per element)
      gsap.from('.hero-animate', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      })

      // À propos manifesto fade-up
      gsap.from('.about-animate', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#apropos',
          start: 'top 78%',
          once: true,
        },
      })

      // Timeline cards slide-in + single dot pulse
      const timelineItems = gsap.utils.toArray('.timeline-item')
      timelineItems.forEach((item, idx) => {
        const card = item.querySelector('.timeline-card')
        const dot = item.querySelector('.timeline-dot')
        const fromLeft = idx % 2 === 0

        if (card) {
          gsap.from(card, {
            x: window.innerWidth >= 768 ? (fromLeft ? -48 : 48) : 28,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: item,
              start: 'top 82%',
              once: true,
            },
          })
        }

        if (dot) {
          gsap.fromTo(
            dot,
            { scale: 0.6, boxShadow: '0 0 0 0 rgba(232, 99, 74, 0.55)' },
            {
              scale: 1,
              boxShadow: '0 0 0 14px rgba(232, 99, 74, 0)',
              duration: 1.0,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: item,
                start: 'top 82%',
                once: true,
              },
            }
          )
        }
      })

      // Skills Radar SVG animation: axes -> polygon stroke -> fill -> vertex points
      const radarPath = radarPathRef.current
      const radarTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#competences',
          start: 'top 75%',
          once: true,
        },
      })

      const axes = gsap.utils.toArray('.radar-axis')
      axes.forEach((axis) => {
        const len = axis.getTotalLength ? axis.getTotalLength() : 140
        gsap.set(axis, { strokeDasharray: len, strokeDashoffset: len })
      })

      radarTl.to(axes, {
        strokeDashoffset: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
      })

      if (radarPath) {
        const totalLen = radarPath.getTotalLength()
        gsap.set(radarPath, {
          strokeDasharray: totalLen,
          strokeDashoffset: totalLen,
          fillOpacity: 0,
        })

        radarTl
          .to(
            radarPath,
            {
              strokeDashoffset: 0,
              duration: 1.15,
              ease: 'power3.out',
            },
            '-=0.15'
          )
          .to(
            radarPath,
            {
              fillOpacity: 0.2,
              duration: 0.5,
              ease: 'power2.inOut',
            },
            '-=0.3'
          )
      }

      radarTl.from(
        '.radar-vertex',
        {
          scale: 0,
          opacity: 0,
          transformOrigin: 'center center',
          duration: 0.45,
          stagger: 0.08,
          ease: 'power3.out',
        },
        '-=0.25'
      )

      gsap.from('.skill-card-item', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#competences',
          start: 'top 75%',
          once: true,
        },
      })

      // Formation stacked cards stagger
      gsap.from('.formation-card', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#formation',
          start: 'top 78%',
          once: true,
        },
      })

      // Contact links stagger
      gsap.from('.contact-item', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 80%',
          once: true,
        },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  // Radar geometry constants
  const radarCx = 250
  const radarCy = 210
  const radarRadius = 114
  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1]
  const stepAngle = 360 / SKILLS.length

  const skillVertices = SKILLS.map((skill, idx) => {
    const angle = idx * stepAngle
    const point = polarToCartesian(
      radarCx,
      radarCy,
      (skill.level / 100) * radarRadius,
      angle
    )
    const outer = polarToCartesian(radarCx, radarCy, radarRadius, angle)
    const labelPos = polarToCartesian(radarCx, radarCy, radarRadius + 26, angle)
    return {
      ...skill,
      angle,
      point,
      outer,
      labelPos,
    }
  })

  const dataPolygonPath = buildPolygonPath(skillVertices.map((v) => v.point))

  return (
    <div ref={rootRef} className="relative min-h-screen bg-background text-graphite">
      {/* Global SVG noise overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* A. NAVBAR — La Signature Flottante */}
      <header className="fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-4xl">
        <nav
          aria-label="Navigation principale"
          className={`flex items-center justify-between gap-3 px-4 sm:px-6 py-2.5 rounded-full border transition-all duration-500 ${
            isOverHero
              ? 'bg-primary/35 backdrop-blur-md text-background border-white/15'
              : 'bg-background/60 backdrop-blur-xl text-primary border-primary/10 shadow-[0_14px_40px_-14px_rgba(28,28,30,0.16)]'
          }`}
        >
          <a
            href="#hero"
            className="flex items-center gap-2.5 font-sans font-bold tracking-tight text-sm sm:text-base link-lift shrink-0"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white font-mono text-xs font-semibold">
              {PROFILE.initials}
            </span>
            <span className="hidden sm:inline">{PROFILE.fullName}</span>
          </a>

          <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="link-lift inline-block hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.cvUrl}
              download="CV-Jean-Nicolas-Seck.pdf"
              className="btn-magnetic inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Télécharger CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-current/20"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div
            className={`mt-2 md:hidden rounded-[2rem] border p-4 backdrop-blur-xl transition-all ${
              isOverHero
                ? 'bg-primary/90 text-background border-white/15'
                : 'bg-background/95 text-primary border-primary/10 shadow-xl'
            }`}
          >
            <ul className="flex flex-col gap-2 text-sm font-medium">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-full px-4 py-2.5 hover:bg-accent hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* B. SECTION HERO — La Première Impression */}
      <section
        id="hero"
        ref={heroRef}
        className="relative flex min-h-[100dvh] items-start justify-center overflow-hidden bg-primary px-6 pt-24 sm:pt-28 pb-14 text-background"
      >
        <img
          src={PROFILE.heroImage}
          alt="Architecture minimaliste épurée baignée de lumière naturelle"
          className="absolute inset-0 h-full w-full object-cover opacity-25 scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-primary"
        />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* Photo de profil placeholder rounded-full */}
          <div className="hero-animate mb-5 flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full border-2 border-accent/85 bg-gradient-to-br from-[#343438] to-[#232327] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]">
            <span className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-background">
              {PROFILE.initials}
            </span>
          </div>

          <h1 className="hero-animate font-sans text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-background leading-[1.03]">
            {PROFILE.fullName}
          </h1>

          <p className="hero-animate mt-3 font-serif italic text-xl sm:text-3xl md:text-4xl text-background/90 leading-snug max-w-3xl">
            {PROFILE.role}
          </p>

          <div className="hero-animate mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-xs sm:text-sm tracking-wide text-background/75">
            {PROFILE.stats.map((stat, idx) => (
              <span key={stat} className="inline-flex items-center gap-4">
                <span>{stat}</span>
                {idx < PROFILE.stats.length - 1 && (
                  <span className="text-accent" aria-hidden="true">
                    |
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="hero-animate mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={PROFILE.cvUrl}
              download="CV-Jean-Nicolas-Seck.pdf"
              className="btn-magnetic inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_14px_32px_-10px_rgba(232,99,74,0.65)]"
            >
              <Download className="h-4 w-4" />
              <span>Télécharger CV</span>
            </a>

            <a
              href="#contact"
              className="btn-magnetic inline-flex items-center gap-2.5 rounded-full border border-background/35 px-7 py-3.5 text-sm sm:text-base font-semibold text-background hover:border-background hover:bg-background/10"
            >
              <span>Me contacter</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* C. À PROPOS — Le Manifeste Personnel */}
      <section
        id="apropos"
        className="w-full bg-background pl-6 sm:pl-10 pr-10 sm:pr-16 lg:pr-24 py-24 sm:py-32 text-graphite"
      >
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2px_1.7fr] gap-10 md:gap-12 items-start">
            <div className="about-animate">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                01 / Manifeste Personnel
              </span>
              <h2 className="mt-3 font-serif italic text-5xl sm:text-6xl text-primary leading-none">
                À propos
              </h2>
              <p className="mt-5 font-mono text-xs text-graphite/60">
                DE L’ATELIER À LA GOUVERNANCE QSE
              </p>
            </div>

            {/* Thin vertical accent separator */}
            <div
              aria-hidden="true"
              className="about-animate h-[2px] w-20 md:h-full md:min-h-[260px] md:w-[2px] bg-accent/80 rounded-full"
            />

            <div className="about-animate max-w-2xl pr-2 sm:pr-6 space-y-6 text-[18px] sm:text-[20px] leading-[1.75] text-graphite">
              <p>{PROFILE.manifestoLead}</p>
              <p>{PROFILE.manifestoBody}</p>

              <div className="mt-8 rounded-[2rem] border border-primary/10 bg-white p-6 sm:p-8 shadow-[0_14px_40px_-22px_rgba(28,28,30,0.12)]">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  Ma vision
                </span>
                <p className="mt-2 font-serif italic text-2xl sm:text-3xl text-primary leading-snug">
                  “{PROFILE.vision}”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. EXPÉRIENCE — La Timeline Vivante */}
      <section
        id="experience"
        className="w-full overflow-x-hidden bg-[#F3F2EE] pl-4 sm:pl-6 lg:pl-8 pr-10 sm:pr-14 lg:pr-20 py-24 sm:py-32 text-graphite"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 sm:mb-20 mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              02 / Parcours Professionnel
            </span>
            <h2 className="mt-3 font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-primary">
              Une progression bâtie sur{' '}
              <span className="font-serif italic font-medium text-accent">
                le terrain et la rigueur
              </span>
            </h2>
          </div>

          <div className="relative">
            {/* Vertical 1px accent timeline line centered */}
            <div
              aria-hidden="true"
              className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] md:-translate-x-1/2 bg-accent/70"
            />

            <div className="space-y-12 sm:space-y-16">
              {EXPERIENCES.map((exp, idx) => {
                const isLeftDesktop = idx % 2 === 0
                return (
                  <div
                    key={exp.title}
                    className="timeline-item relative grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12"
                  >
                    {/* Timeline dot */}
                    <span
                      aria-hidden="true"
                      className="timeline-dot absolute left-4 md:left-1/2 top-8 md:top-1/2 h-4 w-4 -translate-x-1/2 md:-translate-y-1/2 rounded-full border-[3px] border-[#F3F2EE] bg-accent z-10"
                    />

                    {/* Card positioned alternating left/right on desktop */}
                    <div
                      className={`pl-10 md:pl-0 ${
                        isLeftDesktop
                          ? 'md:col-start-1 md:pr-8'
                          : 'md:col-start-2 md:pl-8'
                      }`}
                    >
                      <article className="timeline-card card-experience rounded-[2rem] bg-background p-7 sm:p-9 border border-primary/8 shadow-[0_18px_45px_-22px_rgba(28,28,30,0.14)]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-medium tracking-wider text-accent">
                            {exp.period}
                          </span>
                          <span className="rounded-full bg-primary/5 px-3 py-1 font-mono text-[11px] text-graphite/75">
                            {exp.tag}
                          </span>
                        </div>

                        <h3 className="mt-4 font-sans text-xl sm:text-2xl font-bold tracking-tight text-primary">
                          {exp.title}
                        </h3>
                        <p className="mt-1 font-sans text-sm sm:text-base font-medium text-graphite/70">
                          {exp.company}
                        </p>
                        <p className="mt-4 text-sm sm:text-base leading-relaxed text-graphite/90">
                          {exp.description}
                        </p>
                      </article>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* E. COMPÉTENCES — Le Tableau de Bord (Pattern 1 : Radar de Compétences) */}
      <section
        id="competences"
        className="w-full bg-background px-6 sm:px-10 py-24 sm:py-32 text-graphite"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 mx-auto flex max-w-3xl flex-col items-center text-center gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              03 / Tableau de Bord
            </span>
            <h2 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-primary">
              Radar de{' '}
              <span className="font-serif italic font-medium text-accent">
                Compétences
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-graphite">
              Un profil hybride qui relie la précision de l’atelier industriel, la
              maîtrise comptable &amp; informatique et l’exigence QSE.
            </p>
          </div>

          <div className="mx-auto rounded-[2.5rem] border border-primary/10 bg-white p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-28px_rgba(28,28,30,0.14)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center justify-items-center">
              {/* Animated SVG Radar */}
              <div className="lg:col-span-7 flex w-full items-center justify-center">
                <svg
                  viewBox="-25 0 550 420"
                  className="w-full max-w-[540px]"
                  role="img"
                  aria-label="Radar des 5 compétences clés de Jean Nicolas Seck"
                >
                  {/* Concentric pentagon grid rings */}
                  {gridLevels.map((ratio) => {
                    const ringPoints = SKILLS.map((_, idx) =>
                      polarToCartesian(
                        radarCx,
                        radarCy,
                        radarRadius * ratio,
                        idx * stepAngle
                      )
                    )
                    return (
                      <path
                        key={ratio}
                        d={buildPolygonPath(ringPoints)}
                        fill="none"
                        stroke="#1C1C1E"
                        strokeOpacity={ratio === 1 ? 0.16 : 0.08}
                        strokeWidth={1}
                      />
                    )
                  })}

                  {/* 5 Radial axes animated with GSAP */}
                  {skillVertices.map((vertex) => (
                    <line
                      key={vertex.id}
                      className="radar-axis"
                      x1={radarCx}
                      y1={radarCy}
                      x2={vertex.outer.x}
                      y2={vertex.outer.y}
                      stroke="#1C1C1E"
                      strokeOpacity={0.2}
                      strokeWidth={1.2}
                    />
                  ))}

                  {/* Animated polygon stroke + fill */}
                  <path
                    ref={radarPathRef}
                    d={dataPolygonPath}
                    fill="#E8634A"
                    fillOpacity={0.2}
                    stroke="#E8634A"
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                  />

                  {/* Interactive vertices & monospace labels */}
                  {skillVertices.map((vertex) => {
                    const isActive = vertex.id === activeSkill.id
                    const textAnchor =
                      Math.abs(vertex.labelPos.x - radarCx) < 12
                        ? 'middle'
                        : vertex.labelPos.x > radarCx
                        ? 'start'
                        : 'end'

                    return (
                      <g
                        key={vertex.id}
                        className="cursor-pointer"
                        onMouseEnter={() => setActiveSkillId(vertex.id)}
                        onClick={() => setActiveSkillId(vertex.id)}
                      >
                        <circle
                          className="radar-vertex"
                          cx={vertex.point.x}
                          cy={vertex.point.y}
                          r={isActive ? 7.5 : 5.5}
                          fill={isActive ? '#1C1C1E' : '#E8634A'}
                          stroke="#FFFFFF"
                          strokeWidth={2}
                        />
                        <text
                          x={vertex.labelPos.x}
                          y={vertex.labelPos.y}
                          textAnchor={textAnchor}
                          dominantBaseline="middle"
                          className="font-mono text-[11px] sm:text-[12px] font-medium transition-colors"
                          fill={isActive ? '#E8634A' : '#1C1C1E'}
                        >
                          {vertex.shortLabel}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>

              {/* Interactive Skill Dossier Panel */}
              <div className="lg:col-span-5 w-full flex flex-col gap-5">
                <div className="skill-card-item rounded-[2rem] bg-primary p-7 text-background">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                      Axe sélectionné
                    </span>
                    <span className="font-mono text-sm font-semibold text-background/80">
                      {activeSkill.level}%
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <activeSkill.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-sans text-xl font-bold tracking-tight">
                      {activeSkill.name}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-background/80">
                    {activeSkill.summary}
                  </p>
                </div>

                <div className="skill-card-item grid grid-cols-1 gap-2.5">
                  {SKILLS.map((skill) => {
                    const Icon = skill.icon
                    const selected = skill.id === activeSkill.id
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setActiveSkillId(skill.id)}
                        className={`link-lift flex items-center justify-between rounded-[2rem] border px-5 py-3.5 text-left transition-all ${
                          selected
                            ? 'border-accent bg-accent/10 text-primary'
                            : 'border-primary/10 bg-background/70 text-graphite hover:border-primary/25'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon
                            className={`h-4 w-4 ${
                              selected ? 'text-accent' : 'text-graphite/60'
                            }`}
                          />
                          <span className="font-sans text-sm font-semibold">
                            {skill.name}
                          </span>
                        </span>
                        <span className="font-mono text-xs font-medium text-accent">
                          {skill.level}%
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. FORMATION — Les Fondations */}
      <section
        id="formation"
        className="w-full bg-primary px-6 py-24 sm:py-32 text-background"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              04 / Les Fondations
            </span>
            <h2 className="mt-3 font-serif italic text-4xl sm:text-6xl text-background">
              Formation &amp; Apprentissage
            </h2>
          </div>

          <div className="space-y-5">
            {FORMATIONS.map((item) => (
              <article
                key={item.degree}
                className="formation-card rounded-[2rem] border border-white/10 bg-graphite/60 p-7 sm:p-9 transition-colors hover:border-accent/50"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-accent">
                    <GraduationCap className="h-4 w-4" />
                    {item.year}
                  </span>
                </div>
                <h3 className="mt-3 font-sans text-xl sm:text-2xl font-bold tracking-tight text-background">
                  {item.degree}
                </h3>
                <p className="mt-2 font-sans text-sm sm:text-base text-background/70">
                  {item.institution}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* G. CONTACT — Le Pont */}
      <section
        id="contact"
        className="w-full bg-accent px-6 py-24 sm:py-32 text-primary"
      >
        <div className="mx-auto max-w-6xl">
          <div className="rounded-[3rem] bg-background p-8 sm:p-14 lg:p-16 shadow-[0_30px_70px_-24px_rgba(28,28,30,0.28)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                  05 / Le Pont
                </span>
                <h2 className="mt-3 font-serif italic text-5xl sm:text-6xl text-primary leading-[1.05]">
                  Travaillons ensemble
                </h2>
                <p className="mt-6 text-base sm:text-lg leading-relaxed text-graphite/85 max-w-md">
                  Disponible pour échanger sur vos enjeux Qualité, Sécurité,
                  Environnement, structuration organisationnelle et pilotage de
                  la performance industrielle.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <a
                    href="mailto:jeanicolaseck@gmail.com"
                    className="btn-magnetic inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_14px_32px_-10px_rgba(232,99,74,0.65)]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Envoyer un message</span>
                  </a>

                  <a
                    href={PROFILE.cvUrl}
                    download="CV-Jean-Nicolas-Seck.pdf"
                    className="btn-magnetic inline-flex items-center gap-2.5 rounded-full border border-primary/20 px-7 py-4 text-sm sm:text-base font-semibold text-primary hover:border-primary"
                  >
                    <Download className="h-4 w-4" />
                    <span>Télécharger mon CV</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CONTACT_LINKS.map((link) => {
                  const Icon = link.icon
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noreferrer' : undefined}
                      download={link.download || undefined}
                      className="contact-item link-lift group rounded-[2rem] border border-primary/10 bg-[#F4F3F0] p-6 hover:border-accent/50"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-accent shadow-sm">
                          <Icon className="h-4 w-4" />
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-graphite/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                      </div>
                      <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-graphite/60">
                        {link.label}
                      </p>
                      <p className="mt-1 inline-block max-w-full break-words font-sans text-[13px] xl:text-sm font-semibold text-primary animated-underline">
                        {link.value}
                      </p>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. PIED DE PAGE */}
      <footer className="bg-accent pt-4">
        <div className="rounded-t-[4rem] bg-[#121214] px-6 py-12 text-background">
          <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <p className="font-sans text-base font-bold tracking-tight text-background">
                {PROFILE.fullName}
              </p>
              <p className="mt-1 font-mono text-xs text-background/55">
                Fait avec le vibe coding · 2026
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs text-background/85">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span>En ligne</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
