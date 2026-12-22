import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiArrowUpRight,
  FiBriefcase,
  FiCode,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiMapPin,
  FiMoon,
  FiPhone,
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
  SiMysql,
  SiC,
  SiCplusplus,
} from 'react-icons/si'

const profilePhoto =
  '/ujjwal-sharma.jpg'
const resumeUrl =
  'https://drive.google.com/file/d/1uR_jTS8FEjFb3MOEUG-N_K7EtecX89zf/view?usp=sharing'

const navItems = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Education', 'education'],
  ['Experience', 'experience'],
  ['Certifications', 'certifications'],
  ['Project', 'projects'],
  ['Contact', 'contact'],
] as const

const skillGroups = [
  {
    title: 'Web development',
    skills: [
      [SiPython, 'Python'],
      [SiHtml5, 'HTML'],
      [SiCss, 'CSS'],
      [SiJavascript, 'JavaScript'],
      [SiC, 'C'],
      [SiCplusplus, 'C++'],
    ],
  },
  {
    title: 'Backend & data',
    skills: [
      [SiFlask, 'Flask'],
      [SiReact, 'React'],
      [SiSqlite, 'SQLite'],
      [SiMysql, 'MySQL'],
      [FiCode, 'Java'],
    ],
  },
  {
    title: 'Professional toolkit',
    skills: [
      [SiGit, 'Git / GitHub'],
      [FiBriefcase, 'MS Office'],
      [FiBriefcase, 'Student coordination'],
      [FiBriefcase, 'Attendance tracking'],
      [FiBriefcase, 'Hostel operations'],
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
                B.Tech CSE &middot; AI &amp; Data Science
              </p>
              <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl lg:text-[4.8rem] dark:text-white">
                Ujjwal Sharma
              </h1>
              <p className="mt-5 max-w-xl text-xl font-medium leading-relaxed text-slate-600 sm:text-2xl dark:text-slate-300">
                Python Web Developer building practical, user-focused software.
              </p>
              <p className="mt-5 max-w-xl leading-7 text-slate-600 dark:text-slate-400">
                Computer Science and Engineering student specializing in Artificial Intelligence
                and Data Science. Experienced in Python, web development, Git, database tools,
                student support, and hostel administration.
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
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <FiMapPin /> Vadodara, Gujarat
                </span>
                <a href="tel:+919939991721" className="inline-flex items-center gap-2 hover:text-blue-600">
                  <FiPhone /> +91 99399 91721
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
              <SectionHeading
                eyebrow="About"
                title="Organized, curious, and ready to contribute."
                copy="Computer Science and Engineering student specializing in Artificial Intelligence and Data Science, with hands-on experience in practical web development and student support."
              />
              <motion.div {...fadeUp} className="grid gap-8 sm:grid-cols-2">
                <div className="border-l-2 border-blue-600 pl-5">
                  <FiUser className="mb-4 text-blue-600 dark:text-sky-400" size={22} />
                  <h3 className="font-semibold text-slate-950 dark:text-white">Academic focus</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    B.Tech CSE student specializing in Artificial Intelligence and Data Science
                    at Parul University.
                  </p>
                </div>
                <div className="border-l-2 border-slate-300 pl-5 dark:border-white/15">
                  <FiBriefcase className="mb-4 text-slate-500 dark:text-slate-400" size={22} />
                  <h3 className="font-semibold text-slate-950 dark:text-white">Professional approach</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    Experienced in responding to student concerns, coordinating with hostel
                    management, tracking attendance, and supporting day-to-day operations.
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
              copy="Programming, web development, database, framework, and student operations skills developed through academic work and practical projects."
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

        <section id="education" className="border-y border-slate-200/80 py-20 sm:py-24 dark:border-white/8">
          <div className="mx-auto max-w-6xl px-5 sm:px-7 lg:px-8">
            <SectionHeading
              eyebrow="Education"
              title="Building an AI-focused foundation"
              copy="Academic training in computer science, artificial intelligence, and data science."
            />
            <motion.article
              {...fadeUp}
              className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-[220px_1fr] dark:border-white/8 dark:bg-[#0d1424]"
            >
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-600 dark:text-sky-400">
                  2024–2028
                </p>
                <p className="mt-3 text-sm text-slate-500">Expected graduation</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-950 dark:text-white">
                  B.Tech, Computer Science &amp; Engineering
                </h3>
                <p className="mt-2 font-medium text-slate-700 dark:text-slate-300">
                  Artificial Intelligence &amp; Data Science
                </p>
                <p className="mt-3 text-sm text-slate-500">
                  Parul University, Waghodia, Vadodara
                </p>
                <div className="mt-5 border-t border-slate-200 pt-5 dark:border-white/8">
                  <p className="font-semibold text-slate-950 dark:text-white">
                    Class XII — Physics, Chemistry and Mathematics
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    Ayati Junior College · 2022–2024
                  </p>
                </div>
              </div>
            </motion.article>
          </div>
        </section>

        <section id="experience" className="border-y border-slate-200/80 bg-white/50 py-20 sm:py-24 dark:border-white/8 dark:bg-white/[0.015]">
          <div className="mx-auto max-w-6xl px-5 sm:px-7 lg:px-8">
            <SectionHeading
              eyebrow="Experience"
              title="Student support and operations"
              copy="Hands-on experience supporting students, hostel administration, attendance records, and day-to-day operations."
            />
            <motion.article
              {...fadeUp}
              className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-[220px_1fr] dark:border-white/8 dark:bg-[#0d1424]"
            >
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">Hostel Assistant</p>
                <p className="mt-2 text-sm text-slate-500">Stipend-Based</p>
                <p className="mt-1 text-sm text-slate-500">August 2025 – Present</p>
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-sky-400">
                  Parul University, Vadodara
                </p>
                <ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-600 sm:grid-cols-2 dark:text-slate-400">
                  {[
                    'Assist students with hostel-related queries and daily concerns.',
                    'Support hostel administration and coordinate with the management team.',
                    'Help address student complaints and support smooth hostel operations.',
                    'Support attendance tracking and student coordination.',
                  ].map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          </div>
        </section>

        <section id="certifications" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-7 lg:px-8">
            <SectionHeading
              eyebrow="Certifications"
              title="Continuous skill development"
              copy="Verified learning and competitions completed across technology, development, and emerging AI skills."
            />
            <motion.div {...fadeUp} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ['Google Gemini Certification for Students (K12)', 'Google for Education · December 2025 · Expires December 2028'],
                ['Web Development Course', 'MyCaptain · February 2025 Batch'],
                ['Full Stack Development', 'Completed 8-week program · January 2026'],
                ['Ethical Hacking', 'Completed · March 2025'],
                ['Generative AI', 'Completed · February 2026'],
                ['Python Programming', 'Completed · August 2026'],
                ['C Programming', 'Completed · November 2026'],
                ['Android App Development', 'Ongoing · December 2026'],
                ['Adobe University Hackathon 2026', 'Round 1 completed · Qualified for Round 2 · Brand Visibility'],
              ].map(([certificate, detail]) => (
                <div
                  key={certificate}
                  className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-white/8 dark:bg-white/[0.025]"
                >
                  <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-blue-50 text-xl text-blue-600 dark:bg-sky-400/10 dark:text-sky-400">
                    ✓
                  </div>
                  <h3 className="mt-4 font-semibold text-slate-950 dark:text-white">{certificate}</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{detail}</p>
                </div>
              ))}
            </motion.div>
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
                  <div className="relative flex h-full min-h-[250px] overflow-hidden rounded-xl border border-white/10 bg-[#f3f5f9] shadow-2xl sm:min-h-[320px] lg:min-h-[396px]">
                    <aside className="flex w-[30%] min-w-[100px] flex-col bg-[#111827] px-3 py-4 text-white sm:px-4">
                      <div className="flex items-center gap-2 text-[10px] font-bold sm:text-sm">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-indigo-500 text-xs">P</span>
                        <span className="truncate">PetCare</span>
                      </div>
                      <div className="mt-6 grid gap-2 text-[8px] font-semibold sm:text-[10px]">
                        {[
                          ['D', 'Dashboard'],
                          ['P', 'My pets'],
                          ['A', 'Appointments'],
                          ['+', 'Add pet'],
                        ].map(([icon, label], index) => (
                          <div
                            key={label}
                            className={`flex items-center gap-2 rounded-lg px-2 py-2 ${
                              index === 0 ? 'bg-[#26334f] text-white' : 'text-slate-300'
                            }`}
                          >
                            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md border border-white/10 text-[8px]">{icon}</span>
                            <span className="truncate">{label}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-auto border-t border-white/10 pt-3">
                        <div className="flex items-center gap-2">
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-slate-700 text-[9px]">S</span>
                          <span className="truncate text-[8px] font-semibold sm:text-[10px]">sheru_1</span>
                        </div>
                        <p className="ml-8 mt-0.5 text-[7px] text-slate-400 sm:text-[9px]">Pet owner</p>
                      </div>
                    </aside>
                    <div className="min-w-0 flex-1 p-3 sm:p-4">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <p className="text-[10px] font-semibold text-slate-800 sm:text-xs">Overview</p>
                        <span className="grid h-6 w-6 place-items-center rounded-lg bg-indigo-50 text-[9px] font-bold text-indigo-600">S</span>
                      </div>
                      <div className="py-3">
                        <p className="text-[7px] font-bold uppercase tracking-[0.16em] text-indigo-500 sm:text-[9px]">Monday overview</p>
                        <h4 className="mt-1 truncate text-sm font-bold tracking-tight text-slate-900 sm:text-lg">
                          Welcome back, sheru_1
                        </h4>
                        <p className="mt-1 truncate text-[8px] text-slate-500 sm:text-[10px]">
                          Here is what is happening with your pets today.
                        </p>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                        {[
                          ['Registered pets', '2', 'P'],
                          ['Upcoming visits', '1', 'A'],
                          ['Approved visits', '1', '✓'],
                        ].map(([label, value, icon]) => (
                          <div key={label} className="rounded-lg border border-slate-100 bg-white p-2 shadow-sm sm:p-2.5">
                            <div className="flex items-center justify-between gap-1">
                              <p className="truncate text-[7px] font-medium text-slate-500 sm:text-[9px]">{label}</p>
                              <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-indigo-50 text-[7px] text-indigo-600">{icon}</span>
                            </div>
                            <p className="mt-1 text-sm font-bold text-slate-900 sm:text-lg">{value}</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <div className="min-w-0 rounded-lg border border-slate-100 bg-white p-2 shadow-sm sm:p-2.5">
                          <div className="flex items-center justify-between gap-1">
                            <p className="text-[8px] font-bold text-slate-800 sm:text-[10px]">My pets</p>
                            <span className="text-[7px] text-indigo-500 sm:text-[9px]">View all</span>
                          </div>
                          {[
                            ['D', 'Bruno', 'Golden Retriever · Dog'],
                            ['C', 'Milo', 'British Shorthair · Cat'],
                          ].map(([icon, name, detail]) => (
                            <div key={name} className="mt-2 flex min-w-0 items-center gap-1.5 border-t border-slate-100 pt-2">
                              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-indigo-50 text-[8px] text-indigo-600">{icon}</span>
                              <div className="min-w-0">
                                <p className="text-[8px] font-semibold text-slate-800 sm:text-[9px]">{name}</p>
                                <p className="truncate text-[6px] text-slate-500 sm:text-[8px]">{detail}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="min-w-0 rounded-lg border border-slate-100 bg-white p-2 shadow-sm sm:p-2.5">
                          <div className="flex items-center justify-between gap-1">
                            <p className="text-[8px] font-bold text-slate-800 sm:text-[10px]">Upcoming care</p>
                            <span className="text-[7px] text-indigo-500 sm:text-[9px]">Schedule</span>
                          </div>
                          {[
                            ['28 DEC', 'Bruno', 'Annual wellness exam', 'pending'],
                            ['5 JAN', 'Milo', 'Dental cleaning', 'approved'],
                          ].map(([date, name, visit, status]) => (
                            <div key={date} className="mt-2 flex min-w-0 items-center gap-1.5 border-t border-slate-100 pt-2">
                              <span className="shrink-0 rounded bg-indigo-50 px-1 py-1 text-[6px] font-bold text-indigo-600 sm:text-[7px]">{date}</span>
                              <div className="min-w-0">
                                <p className="text-[8px] font-semibold text-slate-800 sm:text-[9px]">{name}</p>
                                <p className="truncate text-[6px] text-slate-500 sm:text-[8px]">{visit} · {status}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-10">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-sky-400">
                    Responsive static web app
                  </p>
                  <h3 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                    Pet Care Management System
                  </h3>
                  <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
                    A responsive pet-care app for demo sign-in, owner profiles, pet records, and
                    appointment tracking. User data is stored in the browser, so this is a
                    front-end prototype rather than a secure, shared service.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {['HTML', 'CSS', 'JavaScript', 'localStorage'].map((tech) => (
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
                      'Registration & demo sign-in',
                      'Owner profile management',
                      'Pet and appointment tracking',
                      'Data saved in browser storage',
                    ].map((feature) => (
                      <div key={feature} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="https://pet-care-management-24.netlify.app"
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
                <div className="mt-5 flex flex-wrap justify-center gap-5 text-xs font-medium text-slate-400">
                  <span className="inline-flex items-center gap-2"><FiMapPin /> Vadodara, Gujarat</span>
                  <a href="tel:+919939991721" className="inline-flex items-center gap-2 hover:text-white">
                    <FiPhone /> +91 99399 91721
                  </a>
                </div>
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
