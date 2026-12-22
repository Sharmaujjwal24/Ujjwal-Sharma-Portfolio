import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiArrowUpRight,
  FiBriefcase,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiMoon,
  FiSun,
  FiUser,
  FiX,
} from 'react-icons/fi'
import {
  SiCss,
  SiFlask,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiSqlite,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
} from 'react-icons/si'

const profilePhoto =
  'https://avatars.githubusercontent.com/u/188304547?v=4'
const resumeUrl =
  'https://drive.google.com/file/d/1uR_jTS8FEjFb3MOEUG-N_K7EtecX89zf/view?usp=sharing'

const navItems = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
  ['Project', 'projects'],
  ['Contact', 'contact'],
] as const

const skillGroups = [
  {
    title: 'Web development',
    skills: [
      [SiHtml5, 'HTML'],
      [SiCss, 'CSS'],
      [SiJavascript, 'JavaScript'],
      [SiTypescript, 'TypeScript'],
      [SiReact, 'React'],
      [SiTailwindcss, 'Tailwind CSS'],
    ],
  },
  {
    title: 'Backend & data',
    skills: [
      [SiPython, 'Python'],
      [SiFlask, 'Flask'],
      [SiNodedotjs, 'Node.js'],
      [SiExpress, 'Express.js'],
      [SiMongodb, 'MongoDB'],
      [SiSqlite, 'SQLite'],
    ],
  },
  {
    title: 'Tools & workflow',
    skills: [
      [SiGit, 'Git / GitHub'],
      [SiFramer, 'Framer Motion'],
    ],
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: 'easeOut' as const },
}

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string
  title: string
  copy?: string
}) {
  return (
    <motion.div {...fadeUp} className="mb-10 max-w-2xl">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-blue-600 dark:text-sky-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {copy && (
        <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">{copy}</p>
      )}
    </motion.div>
  )
}

function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const sections = navItems.map(([, id]) => document.getElementById(id))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-35% 0px -55%', threshold: 0 },
    )
    sections.forEach((section) => section && observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 selection:bg-blue-600 selection:text-white dark:bg-[#080d19] dark:text-slate-200">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-[#f8fafc]/85 backdrop-blur-xl dark:border-white/8 dark:bg-[#080d19]/85">
        <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-7 lg:px-8">
          <button
            onClick={() => scrollTo('top')}
            className="font-semibold tracking-tight text-slate-950 dark:text-white"
            aria-label="Go to top"
          >
            Ujjwal<span className="text-blue-600 dark:text-sky-400">.</span>
          </button>

          <div className="hidden items-center gap-7 md:flex">
            {navItems.map(([label, id]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`text-sm font-medium transition-colors ${
                  activeSection === id
                    ? 'text-blue-600 dark:text-sky-400'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-slate-300 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {dark ? <FiSun size={17} /> : <FiMoon size={17} />}
            </button>
            <button
              onClick={() => setMenuOpen((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded-full text-slate-700 md:hidden dark:text-slate-200"
              aria-label="Toggle navigation"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-slate-200 px-5 py-4 md:hidden dark:border-white/8"
          >
            {navItems.map(([label, id]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="block w-full py-3 text-left text-sm font-medium"
              >
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </header>

      <main>
        <section id="top" className="relative overflow-hidden pt-32 sm:pt-36">
          <div className="pointer-events-none absolute right-[-12rem] top-[-10rem] h-[30rem] w-[30rem] rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/8" />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 sm:px-7 lg:grid-cols-[1.25fr_.75fr] lg:px-8 lg:pb-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Open to internships and junior roles
              </div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                B.Tech AI &amp; Data Science Student
              </p>
              <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl lg:text-[4.8rem] dark:text-white">
                Ujjwal Sharma
              </h1>
              <p className="mt-5 max-w-xl text-xl font-medium leading-relaxed text-slate-600 sm:text-2xl dark:text-slate-300">
                Python Web Developer building practical, user-focused software.
              </p>
              <p className="mt-5 max-w-xl leading-7 text-slate-600 dark:text-slate-400">
                Interested in AI-driven solutions, full-stack development, and system design.
                Skilled in problem-solving, technical support, and turning ideas into working applications.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => scrollTo('projects')}
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
                >
                  View projects <FiArrowUpRight />
                </button>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-slate-400 dark:border-white/12 dark:bg-white/5 dark:text-white"
                >
                  <FiDownload /> Resume
                </a>
              </div>
              <div className="mt-8 flex items-center gap-5 text-slate-500 dark:text-slate-400">
                <a
                  href="https://github.com/Sharmaujjwal24"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="transition hover:text-slate-950 dark:hover:text-white"
                >
                  <FiGithub size={21} />
                </a>
                <a
                  href="https://www.linkedin.com/in/sharma-ujjwal24/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="transition hover:text-blue-600"
                >
                  <FiLinkedin size={21} />
                </a>
                <a
                  href="mailto:Sharmaujjwal2027@gmail.com"
                  aria-label="Email"
                  className="transition hover:text-blue-600"
                >
                  <FiMail size={21} />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mx-auto w-full max-w-sm"
            >
              <div className="relative">
                <div className="absolute -inset-4 rounded-[2rem] border border-blue-500/10 bg-blue-500/5 blur-sm" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-200 shadow-soft dark:border-white/10 dark:bg-slate-800">
                  <img
                    src={profilePhoto}
                    alt="Ujjwal Sharma"
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="border-y border-slate-200/80 py-20 dark:border-white/8">
          <div className="mx-auto max-w-6xl px-5 sm:px-7 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
              <SectionHeading eyebrow="About" title="Curious by nature. Practical by approach." />
              <motion.div {...fadeUp} className="grid gap-8 sm:grid-cols-2">
                <div className="border-l-2 border-blue-600 pl-5">
                  <FiUser className="mb-4 text-blue-600 dark:text-sky-400" size={22} />
                  <h3 className="font-semibold text-slate-950 dark:text-white">Academic focus</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    B.Tech student specializing in Artificial Intelligence &amp; Data Science at
                    Parul University.
                  </p>
                </div>
                <div className="border-l-2 border-slate-300 pl-5 dark:border-white/15">
                  <FiBriefcase className="mb-4 text-slate-500 dark:text-slate-400" size={22} />
                  <h3 className="font-semibold text-slate-950 dark:text-white">Professional approach</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    Comfortable with software assistance, technical troubleshooting, user guidance,
                    and clear communication.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="skills" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-7 lg:px-8">
            <SectionHeading
              eyebrow="Skills"
              title="Tools I work with"
              copy="A growing toolkit spanning web development, backend programming, databases, and AI-oriented problem solving."
            />
            <div className="grid gap-5 lg:grid-cols-3">
              {skillGroups.map((group, groupIndex) => (
                <motion.div
                  key={group.title}
                  {...fadeUp}
                  transition={{ duration: 0.55, delay: groupIndex * 0.08 }}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/8 dark:bg-white/[0.025]"
                >
                  <h3 className="mb-5 font-semibold text-slate-950 dark:text-white">{group.title}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {group.skills.map(([Icon, label]) => (
                      <div
                        key={label as string}
                        className="flex items-center gap-2 rounded-lg border border-slate-100 px-3 py-2.5 text-sm text-slate-600 dark:border-white/7 dark:text-slate-300"
                      >
                        <Icon className="shrink-0 text-blue-600 dark:text-sky-400" />
                        <span>{label as string}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="border-y border-slate-200/80 bg-white/50 py-20 sm:py-24 dark:border-white/8 dark:bg-white/[0.015]">
          <div className="mx-auto max-w-6xl px-5 sm:px-7 lg:px-8">
            <SectionHeading
              eyebrow="Experience"
              title="Software facilitation"
              copy="A practical foundation in user support, troubleshooting, and clear technical communication."
            />
            <motion.article
              {...fadeUp}
              className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-[220px_1fr] dark:border-white/8 dark:bg-[#0d1424]"
            >
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">Software Facilitator</p>
                <p className="mt-2 text-sm text-slate-500">Organization: TBD</p>
                <p className="mt-1 text-sm text-slate-500">Duration: TBD</p>
              </div>
              <div>
                <h3 className="sr-only">Responsibilities</h3>
                <ul className="grid gap-3 text-sm leading-6 text-slate-600 sm:grid-cols-2 dark:text-slate-400">
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    Assisted users with software applications
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    Provided technical support and guidance
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    Troubleshot basic software issues
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    Explained system features and processes
                  </li>
                </ul>
              </div>
            </motion.article>
          </div>
        </section>

        <section id="projects" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-7 lg:px-8">
            <SectionHeading
              eyebrow="Featured project"
              title="Built to solve a real workflow"
              copy="An independently developed web application for managing pet records and administrative activities."
            />
            <motion.article
              {...fadeUp}
              className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-soft dark:border-white/8 dark:bg-[#0d1424]"
            >
              <div className="grid lg:grid-cols-[1.05fr_.95fr]">
                <div className="relative min-h-[300px] overflow-hidden bg-slate-950 p-6 sm:p-8 lg:min-h-[460px]">
                  <div className="absolute right-[-4rem] top-[-5rem] h-52 w-52 rounded-full bg-blue-500/25 blur-3xl" />
                  <div className="relative h-full min-h-[250px] overflow-hidden rounded-xl border border-white/10 bg-[#f7f9fc] shadow-2xl sm:min-h-[320px] lg:min-h-[396px]">
                    <div className="h-12 bg-gradient-to-r from-[#b8a4d3] via-[#dda4c3] to-[#82b9c6] px-4">
                      <div className="flex h-full items-center justify-between">
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                          <span className="text-lg">🐾</span>
                          PetCare
                        </div>
                        <div className="flex items-center gap-3 text-[9px] font-semibold text-slate-700">
                          <span>Dashboard</span>
                          <span className="rounded-md bg-white/80 px-2 py-1.5 text-slate-700">Add Pet</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 sm:p-5">
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">Care overview</p>
                      <h4 className="mt-1 text-lg font-bold tracking-tight text-slate-800 sm:text-xl">
                        Good to see you, sheru_1!
                      </h4>
                      <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                        {[
                          ['🐾', 'Total Pets', '2'],
                          ['📅', 'Upcoming', '3'],
                          ['✅', 'Approved', '2'],
                        ].map(([icon, label, value]) => (
                          <div
                            key={label}
                            className="rounded-xl bg-gradient-to-br from-[#d96d9b] via-[#d9a0b3] to-[#55c4bd] p-3 text-slate-950 shadow-sm sm:p-4"
                          >
                            <p className="text-[9px] font-bold sm:text-xs">
                              <span className="mr-1">{icon}</span>
                              {label}
                            </p>
                            <p className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">{value}</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 grid grid-cols-[1fr_.9fr] gap-3">
                        <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                          <div className="flex items-center justify-between">
                            <p className="text-[11px] font-bold text-slate-800">🐶 Your Pets</p>
                            <span className="rounded-md bg-[#ed6c82] px-2 py-1 text-[8px] font-bold text-white">+ Add Pet</span>
                          </div>
                          <div className="mt-3 space-y-2">
                            <div className="h-2 rounded-full bg-slate-100" />
                            <div className="h-2 w-3/4 rounded-full bg-slate-100" />
                          </div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                          <p className="text-[11px] font-bold text-slate-800">📅 Appointments</p>
                          <div className="mt-3 space-y-2">
                            <div className="h-2 rounded-full bg-slate-100" />
                            <div className="h-2 w-2/3 rounded-full bg-slate-100" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-10">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-sky-400">
                    Full-stack web application
                  </p>
                  <h3 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                    Pet Care Management System
                  </h3>
                  <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
                    A web-based platform for managing pet records, user registration, login
                    authentication, appointment booking, and administrative activities.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'].map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-white/8 dark:bg-white/5 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 grid grid-cols-2 gap-3 text-sm text-slate-600 dark:text-slate-400">
                    {[
                      'User registration & login',
                      'Pet profile management',
                      'Appointment booking',
                      'Admin dashboard',
                    ].map((feature) => (
                      <div key={feature} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="https://pet-care-management-24.onrender.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Live demo <FiArrowUpRight />
                    </a>
                    <a
                      href="https://github.com/Sharmaujjwal24/Pet_Care_Management_24"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-800 transition hover:border-slate-400 dark:border-white/12 dark:text-white"
                    >
                      <FiGithub /> Source code
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          </div>
        </section>

        <section id="contact" className="pb-16 pt-12 sm:pb-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-7 lg:px-8">
            <motion.div
              {...fadeUp}
              className="relative overflow-hidden rounded-[1.75rem] bg-slate-950 px-6 py-12 text-center sm:px-10 sm:py-16"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,.18),transparent_35%)]" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky-400">Get in touch</p>
                <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Let&apos;s build something useful.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300">
                  Open to internships and junior developer opportunities where I can contribute,
                  learn, and grow.
                </p>
                <a
                  href="mailto:Sharmaujjwal2027@gmail.com"
                  className="mt-7 inline-flex h-12 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
                >
                  <FiMail /> Sharmaujjwal2027@gmail.com
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-7 dark:border-white/8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-slate-500 sm:flex-row sm:px-7 lg:px-8">
          <p>© {new Date().getFullYear()} Ujjwal Sharma</p>
          <div className="flex gap-5">
            <a
              href="https://github.com/Sharmaujjwal24"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-950 dark:hover:text-white"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sharma-ujjwal24/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-950 dark:hover:text-white"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
