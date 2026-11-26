import { useState, useEffect, useRef } from 'react'
import './App.css'

const TELEGRAM = '@elzhan_dev'
const TELEGRAM_URL = 'https://t.me/elzhan_dev'
const GITHUB_URL = 'https://github.com/elzhan12'

const skills = [
  { name: 'HTML', level: 95 },
  { name: 'CSS', level: 90 },
  { name: 'JavaScript', level: 85 },
  { name: 'React', level: 80 },
  { name: 'UI / UX', level: 75 },
  { name: 'Адаптивная вёрстка', level: 90 },
]

const stack = [
  { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Vite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', invert: true },
  { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { name: 'npm', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg' },
  { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
]

const processSteps = [
  {
    num: '01',
    icon: '💬',
    title: 'Бриф',
    text: 'Обсуждаем задачу, цели, стиль и референсы. Понимаю, что тебе нужно.',
  },
  {
    num: '02',
    icon: '🎨',
    title: 'Дизайн',
    text: 'Продумываю структуру, визуал и анимации — чтобы сайт выделялся.',
  },
  {
    num: '03',
    icon: '⚡',
    title: 'Код',
    text: 'Пишу чистый, быстрый и адаптивный код. Слежу за каждой деталью.',
  },
  {
    num: '04',
    icon: '🚀',
    title: 'Запуск',
    text: 'Тестирую на всех устройствах и выкладываю сайт на хостинг.',
  },
]

const faq = [
  {
    q: 'Сколько стоит сайт?',
    a: 'Цена зависит от сложности: простой лендинг — недорого, интерактив посложнее. Напиши в Telegram — обсудим, всегда найдём вариант.',
  },
  {
    q: 'Сколько времени делается сайт?',
    a: 'Обычно 1–3 дня. Более сложные проекты — до недели. Сроки всегда обсуждаем заранее.',
  },
  {
    q: 'Что нужно от меня?',
    a: 'Расскажи про проект: что за сайт, какие секции нужны, есть ли тексты и картинки. Остальное сделаю я — от дизайна до запуска.',
  },
  {
    q: 'Куда выложишь сайт?',
    a: 'Можно на GitHub Pages — это бесплатно и надёжно. Или на любой хостинг, который ты скажешь.',
  },
  {
    q: 'Делаешь правки после сдачи?',
    a: 'Да, конечно. Мелкие правки после сдачи — бесплатно. А дополнительные фичи обсуждаем отдельно.',
  },
]

const projects = [
  {
    id: 1,
    title: 'VOID',
    category: 'промо-сайт',
    description: 'Промо-сайт визуального PVP/PVE мода для Minecraft: эффекты удара, kill-эффекты, оптимизация FPS, FAQ и скачивание лаунчера.',
    tags: ['HTML', 'CSS', 'JS', 'Анимации'],
    gradient: 'linear-gradient(135deg, #1a1a2e, #6c63ff)',
    link: 'https://elzhan12.github.io/void-site/index.html',
  },
  {
    id: 2,
    title: 'Алуа',
    category: 'лендинг',
    description: 'Нежный продающий лендинг для SMM-специалиста: услуги, кейсы, увлечения и контакты.',
    tags: ['HTML', 'CSS', 'JS', 'Лендинг'],
    gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
    link: 'https://elzhan12.github.io/alua-smm-landing/',
  },
  {
    id: 3,
    title: 'QazaqRepublic',
    category: 'интернет-магазин',
    description: 'Интернет-магазин казахской одежды: каталог, категории, корзина, кэшбэк и доставка по Казахстану.',
    tags: ['HTML', 'CSS', 'JS', 'E-commerce'],
    gradient: 'linear-gradient(135deg, #d4a373, #606c38)',
    link: 'https://elzhan12.github.io/qazaqrepublic-shop/',
  },
  {
    id: 4,
    title: 'Apple Store',
    category: 'интернет-магазин',
    description: 'Интернет-магазин техники Apple на React с 3D-моделью iPhone, корзиной и анимациями.',
    tags: ['React', 'Three.js', 'CSS', '3D'],
    gradient: 'linear-gradient(135deg, #0a0a0a, #4ade80)',
    link: 'https://elzhan12.github.io/apple-store/',
  },
  {
    id: 5,
    title: 'Chest Launcher',
    category: 'лаунчер Minecraft',
    description: 'Премиальный лаунчер Minecraft: все версии, авто-установка, офлайн-аккаунт, консоль и авто-Java. Сайт с логотипом и скачиванием.',
    tags: ['HTML', 'CSS', 'JS', 'Electron'],
    gradient: 'linear-gradient(135deg, #14532d, #4ade80)',
    link: 'https://elzhan12.github.io/chest-launcher/',
  },
]

const terminalLines = [
  { text: 'const elzhan = {', cls: 't-purple' },
  { text: '  role: "Frontend Developer",', cls: 't-line' },
  { text: '  age: 14,', cls: 't-line' },
  { text: '  experience: "3 years",', cls: 't-line' },
  { text: '  skills: ["HTML", "CSS", "JS", "React"],', cls: 't-line' },
  { text: '  loves: "clean code & animations"', cls: 't-line' },
  { text: '}', cls: 't-purple' },
  { text: '', cls: 't-line' },
  { text: 'elzhan.build(yourSite)', cls: 't-fn' },
  { text: '// ✅ Сделано. Запускаем? 🚀', cls: 't-green' },
]

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}

function Reveal({ children, delay = 0, className = '' }) {
  const [ref, visible] = useReveal()
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal--visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function Counter({ end, suffix = '' }) {
  const [ref, visible] = useReveal()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!visible) return
    const duration = 1200
    const start = performance.now()
    let raf

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(end * eased))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible, end])

  return (
    <span ref={ref} className="stat__num">
      {value}
      {suffix}
    </span>
  )
}

function SkillBar({ skill, delay }) {
  const [ref, visible] = useReveal()
  return (
    <div className="skill" ref={ref}>
      <div className="skill__header">
        <span className="skill__name">{skill.name}</span>
        <span className={`skill__level ${visible ? 'skill__level--visible' : ''}`}>
          {skill.level}%
        </span>
      </div>
      <div className="skill__bar">
        <div
          className={`skill__fill ${visible ? 'skill__fill--visible' : ''}`}
          style={{ width: visible ? `${skill.level}%` : '0%', transitionDelay: `${delay}ms` }}
        />
      </div>
    </div>
  )
}

function TypingText({ texts }) {
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = texts[textIndex]
    let timeout

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex(charIndex + 1), 70)
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(charIndex - 1), 35)
    } else {
      setDeleting(false)
      setTextIndex((textIndex + 1) % texts.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, textIndex, texts])

  return (
    <span className="typing">
      {texts[textIndex].slice(0, charIndex)}
      <span className="typing__cursor">|</span>
    </span>
  )
}

function Terminal() {
  const [visibleCount, setVisibleCount] = useState(0)
  const [ref, inView] = useReveal()

  useEffect(() => {
    if (!inView) return
    if (visibleCount >= terminalLines.length) return
    const timeout = setTimeout(() => {
      setVisibleCount((c) => c + 1)
    }, visibleCount === 0 ? 600 : 180)
    return () => clearTimeout(timeout)
  }, [inView, visibleCount])

  return (
    <div className="terminal" ref={ref}>
      <div className="terminal__bar">
        <span className="terminal__dot terminal__dot--red" />
        <span className="terminal__dot terminal__dot--yellow" />
        <span className="terminal__dot terminal__dot--green" />
        <span className="terminal__title">elzhan — portfolio.js</span>
      </div>
      <div className="terminal__body">
        {terminalLines.slice(0, visibleCount).map((line, i) => (
          <div key={i} className={`terminal__line ${line.cls} terminal__line--in`}>
            {line.text || '\u00A0'}
          </div>
        ))}
        {visibleCount > 0 && visibleCount < terminalLines.length && (
          <span className="terminal__cursor">▍</span>
        )}
        {visibleCount >= terminalLines.length && (
          <span className="terminal__cursor terminal__cursor--blink">▍</span>
        )}
      </div>
    </div>
  )
}

function TechMarquee({ items, reverse = false }) {
  const doubled = [...items, ...items]
  return (
    <div className="marquee">
      <div className={`marquee__track ${reverse ? 'marquee__track--reverse' : ''}`}>
        {doubled.map((item, i) => (
          <div className="tech" key={`${item.name}-${i}`}>
            <img
              src={item.icon}
              alt={item.name}
              className={`tech__icon ${item.invert ? 'tech__icon--invert' : ''}`}
              loading="lazy"
            />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function TextMarquee() {
  const words = Array(8).fill('Давайте сделаем вау')
  return (
    <div className="text-marquee">
      <div className="text-marquee__track">
        {words.map((w, i) => (
          <span className="text-marquee__item" key={i}>
            {w}
            <span className="text-marquee__star">✳</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function FaqItem({ item, isOpen, onToggle, delay }) {
  const [ref, visible] = useReveal()
  return (
    <div
      ref={ref}
      className={`faq__item reveal ${visible ? 'reveal--visible' : ''} ${isOpen ? 'faq__item--open' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <button className="faq__question" onClick={onToggle}>
        <span>{item.q}</span>
        <span className="faq__arrow">→</span>
      </button>
      <div className="faq__answer">
        <div className="faq__answer-inner">
          <p>{item.a}</p>
        </div>
      </div>
    </div>
  )
}

function SectionLabel({ children }) {
  return <p className="section-label mono">{children}</p>
}

function handleTilt(e) {
  if (window.matchMedia('(pointer: coarse)').matches) return
  const card = e.currentTarget
  const rect = card.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width - 0.5
  const y = (e.clientY - rect.top) / rect.height - 0.5
  card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-8px)`
}

function resetTilt(e) {
  e.currentTarget.style.transform = ''
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const [cursor, setCursor] = useState({ x: -300, y: -300 })
  const [progress, setProgress] = useState(0)
  const [openFaq, setOpenFaq] = useState(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onMouseMove = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      })
      setCursor({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="app">
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <div
        className="cursor-glow"
        style={{ transform: `translate(${cursor.x - 160}px, ${cursor.y - 160}px)` }}
      />

      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <div className="container header__inner">
          <a href="#top" className="logo" onClick={closeMenu}>
            <span className="logo__bracket">&lt;</span>
            Елжан
            <span className="logo__bracket"> /&gt;</span>
          </a>

          <nav className={`nav ${menuOpen ? 'nav--open' : ''}`}>
            <a href="#work" onClick={closeMenu}>Работы</a>
            <a href="#about" onClick={closeMenu}>Обо мне</a>
            <a href="#process" onClick={closeMenu}>Процесс</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>GitHub</a>
            <a href="#contact" onClick={closeMenu} className="nav__cta">Обсудить проект</a>
          </nav>

          <button
            className={`burger ${menuOpen ? 'burger--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Меню"
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__bg">
            <div
              className="hero__orb hero__orb--1"
              style={{ transform: `translate(${mouse.x * 25}px, ${mouse.y * 25}px)` }}
            />
            <div
              className="hero__orb hero__orb--2"
              style={{ transform: `translate(${mouse.x * -20}px, ${mouse.y * -20}px)` }}
            />
            <div className="hero__grid" />
          </div>

          <div className="container hero__layout">
            <div className="hero__content">
              <p className="hero__crumb mono hero-animate hero-animate--1">
                /01 · Портфолио · Веб-разработка
              </p>
              <h1 className="hero__title hero-animate hero-animate--2">
                Сайты, которые <em>работают</em>, а не просто висят
              </h1>
              <h2 className="hero__subtitle hero-animate hero-animate--3">
                <TypingText
                  texts={['Веб-разработчик', 'Делаю крутые сайты', 'React, HTML, CSS, JS']}
                />
              </h2>
              <p className="hero__text hero-animate hero-animate--4">
                Создаю современные, быстрые и адаптивные сайты.
                3 года в веб-разработке, хоть мне и 14 — качество важнее возраста.
              </p>

              <div className="hero__buttons hero-animate hero-animate--5">
                <a href="#work" className="btn btn--primary">Смотреть работы</a>
                <a href={TELEGRAM_URL} target="_blank" rel="noreferrer" className="btn btn--ghost">
                  Написать в Telegram
                </a>
              </div>

              <div className="hero__stats hero-animate hero-animate--6">
                <div className="stat">
                  <Counter end={4} suffix="+" />
                  <span className="stat__label">сайтов сделано</span>
                </div>
                <div className="stat">
                  <Counter end={3} />
                  <span className="stat__label">года опыта</span>
                </div>
                <div className="stat">
                  <Counter end={10} suffix="+" />
                  <span className="stat__label">технологий</span>
                </div>
                <div className="stat">
                  <Counter end={100} suffix="%" />
                  <span className="stat__label">адаптив</span>
                </div>
              </div>
            </div>

            <div className="hero__terminal hero-animate hero-animate--4">
              <Terminal />
            </div>
          </div>
        </section>

        <TextMarquee />

        <section id="work" className="section">
          <div className="container">
            <Reveal>
              <SectionLabel>[ 01 ] Портфолио</SectionLabel>
              <h2 className="section__title">Сайты, которые я <em>сделал</em></h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="section__subtitle">Каждый проект можно открыть и посмотреть вживую</p>
            </Reveal>
            <div className="projects">
              {projects.map((project, i) => (
                <Reveal key={project.id} delay={i * 120}>
                  <a
                    href={project.link}
                    className="project"
                    target="_blank"
                    rel="noreferrer"
                    onMouseMove={handleTilt}
                    onMouseLeave={resetTilt}
                  >
                    <div className="project__preview" style={{ background: project.gradient }}>
                      <span className="project__category mono">{project.category}</span>
                      <span className="project__preview-icon">
                        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                          <rect x="2" y="3" width="20" height="14" rx="2" />
                          <path d="M8 21h8M12 17v4" />
                        </svg>
                      </span>
                    </div>
                    <div className="project__body">
                      <h3 className="project__title">{project.title}</h3>
                      <p className="project__desc">{project.description}</p>
                      <div className="project__tags">
                        {project.tags.map((tag) => (
                          <span className="tag mono" key={tag}>{tag}</span>
                        ))}
                      </div>
                      <span className="project__link">
                        Посмотреть сайт →
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section section--alt">
          <div className="container">
            <Reveal>
              <SectionLabel>[ 02 ] Что это</SectionLabel>
              <h2 className="section__title">Кто я такой <em>простыми словами</em></h2>
            </Reveal>
            <Reveal delay={150}>
              <div className="about__card">
                <div className="about__avatar">Е</div>
                <div className="about__info">
                  <p>
                    Мне 14 лет, и я занимаюсь веб-разработкой уже 3 года.
                    Начинал с простых страничек на HTML и CSS, а сейчас делаю
                    современные сайты на React с анимациями.
                  </p>
                  <p>
                    Разбираюсь не только в коде, но и в дизайне: сам придумываю
                    структуру, подбираю цвета и делаю так, чтобы сайт было приятно
                    использовать. Git, GitHub и деплой — тоже освоил.
                  </p>
                  <ul className="about__list">
                    <li>Современный дизайн</li>
                    <li>Адаптив под все устройства</li>
                    <li>Быстрая загрузка</li>
                    <li>Анимации и интерактив</li>
                    <li>Чистый код</li>
                    <li>Git / GitHub / деплой</li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="process" className="section">
          <div className="container">
            <Reveal>
              <SectionLabel>[ 03 ] Как это работает</SectionLabel>
              <h2 className="section__title">Как я <em>работаю</em></h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="section__subtitle">Процесс от идеи до готового сайта</p>
            </Reveal>
            <div className="process">
              {processSteps.map((step, i) => (
                <Reveal key={step.num} delay={i * 130}>
                  <div className="process__card">
                    <div className="process__num mono">{step.num}</div>
                    <div className="process__icon">{step.icon}</div>
                    <h3 className="process__title">{step.title}</h3>
                    <p className="process__text">{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="section section--alt">
          <div className="container">
            <Reveal>
              <SectionLabel>[ 04 ] Что входит</SectionLabel>
              <h2 className="section__title">Стек <em>технологий</em></h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="section__subtitle">Инструменты, с которыми я работаю каждый день</p>
            </Reveal>
          </div>
          <TechMarquee items={stack} />
          <TechMarquee items={[...stack].reverse()} reverse />
        </section>

        <section id="skills" className="section">
          <div className="container">
            <Reveal>
              <SectionLabel>[ 05 ] Навыки</SectionLabel>
              <h2 className="section__title">Мой <em>уровень</em></h2>
            </Reveal>
            <div className="skills">
              {skills.map((skill, i) => (
                <SkillBar key={skill.name} skill={skill} delay={i * 100} />
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section section--alt">
          <div className="container">
            <Reveal>
              <SectionLabel>[ 06 ] FAQ</SectionLabel>
              <h2 className="section__title">Частые <em>вопросы</em></h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="section__subtitle">Всё, что обычно спрашивают перед заказом</p>
            </Reveal>
            <div className="faq">
              {faq.map((item, i) => (
                <FaqItem
                  key={item.q}
                  item={item}
                  delay={i * 80}
                  isOpen={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                />
              ))}
            </div>
          </div>
        </section>

        <TextMarquee />

        <section id="contact" className="section section--cta">
          <div className="container cta">
            <Reveal>
              <SectionLabel>[ 07 ] Контакты</SectionLabel>
              <h2 className="cta__title">Расскажите о <em>задаче</em></h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="cta__text">
                Напиши мне в Telegram — обсудим проект и я сделаю тебе крутой сайт.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="cta__buttons">
                <a href={TELEGRAM_URL} target="_blank" rel="noreferrer" className="btn btn--primary btn--lg">
                  Написать в Telegram
                </a>
                <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="btn btn--ghost btn--lg">
                  GitHub
                </a>
              </div>
              <p className="cta__tg mono">{TELEGRAM}</p>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <p>© {new Date().getFullYear()} Елжан. Сделано с любовью к коду.</p>
          <div className="footer__links">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a>
            <a href={TELEGRAM_URL} target="_blank" rel="noreferrer">Telegram</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App