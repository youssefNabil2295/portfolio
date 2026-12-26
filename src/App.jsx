import { useState, useEffect, useRef } from 'react'

// ─── TRANSLATIONS & DATA ────────────────────────────────
const NAV_IDS = ['home', 'about', 'projects', 'skills', 'contact']

const UI_TEXT = {
  en: {
    langToggle: 'العربية',
    langAria: 'Switch language to Arabic',
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    menuOpen: 'MENU',
    menuClose: 'CLOSE',
    heroBadge: 'Frontend Developer · React & Next.js',
    heroName: 'Youssef Nabil',
    heroHeadline: 'Interactive & high-speed web interfaces.',
    heroDesc:
      'I build structured multi-page websites, medical & service platforms, and e-commerce interfaces with React, Next.js, and Tailwind CSS—combining smooth motion with fast performance.',
    exploreBtn: 'Explore Projects',
    contactBtn: 'Contact Me',
    cvBtn: 'Download CV ↓',
    cvFileName: 'youssef-nabil-cv.pdf',
    stats: {
      projectsNum: '8',
      projectsLabel: 'Live Projects',
      stackNum: 'React / Next',
      stackLabel: 'Core Stack',
      motionNum: '60fps',
      motionLabel: 'Smooth Motion',
    },
    profileLocation: 'Cairo, Egypt · Available',
    githubLabel: 'GitHub',
    aboutEyebrow: 'About Me',
    aboutTitle: 'Modern UI engineering built for real impact.',
    aboutP1:
      'I am a Frontend Developer based in Egypt focused on turning clinics, service brands, e-commerce catalogs, and portfolios into fast, polished web experiences.',
    aboutP2:
      'Every interface balances visual craft, intuitive structure, and lightweight motion without slowing down load times.',
    pillars: [
      {
        title: 'Component-Driven UI',
        desc: 'Clean, reusable React and Next.js components built for clarity and scalability.',
      },
      {
        title: 'Fluid Responsiveness',
        desc: 'Adaptive layouts crafted for mobile, tablet, and desktop screens with zero layout shift.',
      },
      {
        title: 'Structured User Flows',
        desc: 'Clear navigation, service sections, and conversion paths across multi-page apps.',
      },
      {
        title: 'Fast Production Shipping',
        desc: 'Streamlined Git & GitHub workflow with rapid, reliable deployments on Vercel.',
      },
    ],
    projectsEyebrow: 'Selected Work',
    projectsTitle: 'Featured Projects',
    categories: {
      All: 'All',
      'Healthcare & Clinics': 'Healthcare & Clinics',
      'Business & Services': 'Business & Services',
      'E-Commerce': 'E-Commerce',
      'Portfolios & Brands': 'Portfolios & Brands',
    },
    liveDemo: 'Live Demo',
    skillsEyebrow: 'Capabilities',
    skillsTitle: 'Technical Skills',
    skillGroups: [
      {
        title: 'Core Frontend & Frameworks',
        items: [
          { name: 'React', level: 90 },
          { name: 'Next.js', level: 84 },
          { name: 'JavaScript (ES6+)', level: 88 },
          { name: 'HTML5 & Semantic Markup', level: 95 },
        ],
      },
      {
        title: 'Styling, UI & Architecture',
        items: [
          { name: 'Tailwind CSS', level: 90 },
          { name: 'CSS3 & Animations', level: 88 },
          { name: 'Responsive & Mobile-First Design', level: 94 },
          { name: 'UI/UX & Multi-Page Architecture', level: 86 },
        ],
      },
      {
        title: 'Integration & Workflow',
        items: [
          { name: 'REST APIs & State Management', level: 82 },
          { name: 'Git, GitHub & Vercel Deployment', level: 85 },
        ],
      },
    ],
    contactEyebrow: 'Contact',
    contactTitle: "Let's Build Something Great",
    contactDesc:
      'Available for frontend roles, client websites, and freelance projects. Copy my contact details or connect directly on GitHub, LinkedIn, or WhatsApp.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    clickToCopy: 'Click to copy',
    copiedText: 'Copied to clipboard',
    linkedinLabel: 'LinkedIn',
    whatsappLabel: 'WhatsApp',
    footerPrefix: 'Built by',
    footerAuthor: 'Youssef Nabil',
  },
  ar: {
    langToggle: 'English',
    langAria: 'تبديل اللغة إلى الإنجليزية',
    nav: {
      home: 'الرئيسية',
      about: 'عني',
      projects: 'المشاريع',
      skills: 'المهارات',
      contact: 'تواصل معي',
    },
    menuOpen: 'القائمة',
    menuClose: 'إغلاق',
    heroBadge: 'مطور واجهات أمامية · React و Next.js',
    heroName: 'يوسف نبيل',
    heroHeadline: 'واجهات ويب تفاعلية وسريعة الأداء.',
    heroDesc:
      'أبني مواقع متعددة الصفحات ومنصات طبية وخدمية ومتاجر إلكترونية باستخدام React و Next.js و Tailwind CSS، مع حركة سلسة وأداء خفيف وسريع.',
    exploreBtn: 'استعرض المشاريع',
    contactBtn: 'تواصل معي',
    cvBtn: 'تحميل السيرة الذاتية ↓',
    cvFileName: 'youssef-nabil-cv.pdf',
    stats: {
      projectsNum: '8',
      projectsLabel: 'مشاريع حية',
      stackNum: 'React / Next',
      stackLabel: 'التقنيات الأساسية',
      motionNum: '60fps',
      motionLabel: 'حركة سلسة',
    },
    profileLocation: 'القاهرة، مصر · متاح للعمل',
    githubLabel: 'GitHub',
    aboutEyebrow: 'نبذة عني',
    aboutTitle: 'هندسة واجهات عصرية تخدم المشاريع الحقيقية.',
    aboutP1:
      'أنا مطور واجهات أمامية مقيم في مصر، أركز على تحويل العيادات والعلامات الخدمية والمتاجر الإلكترونية والملفات التعريفية إلى مواقع سريعة ومنظمة.',
    aboutP2:
      'أحرص في كل واجهة على وضوح التسلسل البصري وسهولة التصفح وحركة خفيفة لا تؤثر على سرعة التحميل.',
    pillars: [
      {
        title: 'مكونات قابلة لإعادة الاستخدام',
        desc: 'بناء مكونات React و Next.js منظمة يسهل تطويرها وصيانتها مستقبلاً.',
      },
      {
        title: 'تجاوب كامل على كل الشاشات',
        desc: 'تصميم مرن يضبط المقاسات على الموبايل والتابلت والديسكتوب بدون خلل في التنسيق.',
      },
      {
        title: 'رحلة مستخدم واضحة',
        desc: 'تنقل منظم بين الصفحات وأقسام واضحة للخدمات ودعوات تواصل مباشرة.',
      },
      {
        title: 'نشر سريع ومستقر',
        desc: 'إدارة الكود عبر Git و GitHub مع رفع ونشر سريع على Vercel.',
      },
    ],
    projectsEyebrow: 'أعمال مختارة',
    projectsTitle: 'أبرز المشاريع',
    categories: {
      All: 'الكل',
      'Healthcare & Clinics': 'العيادات والصحة',
      'Business & Services': 'الأعمال والخدمات',
      'E-Commerce': 'التجارة الإلكترونية',
      'Portfolios & Brands': 'البورتفوليو والعلامات',
    },
    liveDemo: 'معاينة مباشرة',
    skillsEyebrow: 'الإمكانات التقنية',
    skillsTitle: 'المهارات',
    skillGroups: [
      {
        title: 'الأساسيات وأطر العمل',
        items: [
          { name: 'React', level: 90 },
          { name: 'Next.js', level: 84 },
          { name: 'JavaScript (ES6+)', level: 88 },
          { name: 'HTML5 & Semantic Markup', level: 95 },
        ],
      },
      {
        title: 'التنسيق والواجهات والهيكلة',
        items: [
          { name: 'Tailwind CSS', level: 90 },
          { name: 'CSS3 & Animations', level: 88 },
          { name: 'Responsive & Mobile-First Design', level: 94 },
          { name: 'UI/UX & Multi-Page Architecture', level: 86 },
        ],
      },
      {
        title: 'الربط وسير العمل',
        items: [
          { name: 'REST APIs & State Management', level: 82 },
          { name: 'Git, GitHub & Vercel Deployment', level: 85 },
        ],
      },
    ],
    contactEyebrow: 'التواصل',
    contactTitle: 'لنبدأ مشروعاً مميزاً معاً',
    contactDesc:
      'متاح لوظائف الواجهات الأمامية ومواقع العملاء ومشاريع الفريلانس. انسخ بيانات التواصل أو راسلني مباشرة عبر GitHub أو LinkedIn أو واتساب.',
    emailLabel: 'البريد الإلكتروني',
    phoneLabel: 'رقم الهاتف',
    clickToCopy: 'اضغط للنسخ',
    copiedText: 'تم النسخ',
    linkedinLabel: 'LinkedIn',
    whatsappLabel: 'واتساب',
    footerPrefix: 'تصميم وتطوير',
    footerAuthor: 'يوسف نبيل',
  },
}

const PROJECTS = [
  {
    title: { en: 'Hawash Sanitary Ware Store', ar: 'حواش للأدوات الصحية' },
    category: 'E-Commerce',
    role: { en: 'Full Store: Products, Cart, Orders & Admin', ar: 'متجر كامل: منتجات وسلة وطلبات وأدمن' },
    year: '2026',
    description: {
      en: 'Sales-focused e-commerce store for sanitary ware — mixers, basins, toilets, showers and accessories — with offers, cart, checkout and an admin dashboard.',
      ar: 'متجر إلكتروني مركز على البيع للأدوات الصحية: خلاطات وأحواض وقواعد حمام ودش وإكسسوارات، بعروض وخصومات وسلة وطلبات ولوحة أدمن.',
    },
    tags: ['Next.js', 'Tailwind CSS', 'E-Commerce', 'Admin Dashboard', 'SEO'],
    accent: '#c19a3d',
    liveLink: 'https://hawash-store-olive.vercel.app/',
    image: '/projects/hawash.webp',
    github: 'https://github.com/youssefNabil2295',
  },
  {
    title: { en: 'Masa Modest Sportswear Store', ar: 'ماسا — ملابس رياضية محتشمة' },
    category: 'E-Commerce',
    role: { en: 'Full Store: Products, Cart, Orders & Admin', ar: 'متجر كامل: منتجات وسلة وطلبات وأدمن' },
    year: '2026',
    description: {
      en: 'E-commerce store for modest sportswear and sports hijab with category pages, search and filters, cart, checkout and admin, built with SEO-first independent pages.',
      ar: 'متجر ملابس رياضية محتشمة وحجاب رياضي بصفحات أقسام مستقلة وبحث وفلترة وسلة وطلبات وأدمن، مبني بتركيز على SEO.',
    },
    tags: ['Next.js', 'Tailwind CSS', 'E-Commerce', 'SEO', 'Admin Dashboard'],
    accent: '#e7548c',
    liveLink: 'https://masa-store-weld.vercel.app/',
    image: '/projects/masa.jpg',
    github: 'https://github.com/youssefNabil2295',
  },
  {
    title: { en: 'Nada Mosaad Dress Rental', ar: 'ندى مسعد — تأجير فساتين' },
    category: 'E-Commerce',
    role: { en: 'Rental Store: Booking by Occasion Date & Admin', ar: 'متجر تأجير: حجز بتاريخ المناسبة وأدمن' },
    year: '2026',
    description: {
      en: 'Dress rental store for wedding, soiree and kids dresses with booking by occasion date, cart, checkout and an admin dashboard.',
      ar: 'متجر تأجير فساتين زفاف وسواريه وأطفال بحجز بتاريخ المناسبة وسلة وطلبات ولوحة أدمن.',
    },
    tags: ['Next.js', 'Tailwind CSS', 'Booking Flow', 'SEO', 'Admin Dashboard'],
    accent: '#1f7a63',
    liveLink: 'https://nada-mosaad-store.vercel.app/',
    image: '/projects/nada.jpg',
    github: 'https://github.com/youssefNabil2295',
  },
  {
    title: {
      en: 'Perfect Care Clinics',
      ar: 'عيادات بيرفكت كير (Perfect Care Clinics)',
    },
    category: 'Healthcare & Clinics',
    role: {
      en: 'Frontend Architecture & Multi-Page UI',
      ar: 'هيكلة الواجهة وبناء الصفحات المتعددة',
    },
    year: '2026',
    description: {
      en: 'Multi-page web platform for medical and aesthetic clinics with clear service sections, intuitive navigation, and structured user flows across pages.',
      ar: 'منصة ويب متعددة الصفحات لعيادات طبية وتجميلية بتقسيم واضح للخدمات وتنقل سلس ومسارات تصفح منظمة عبر الصفحات.',
    },
    tags: ['React', 'Next.js', 'Tailwind CSS', 'Multi-Page UI', 'Responsive Design'],
    accent: '#38bdf8',
    liveLink: 'https://www.perfectcareclinics.com/',
    github: 'https://github.com/youssefNabil2295',
  },
  {
    title: {
      en: 'Alabed',
      ar: 'العابد (Alabed)',
    },
    category: 'Business & Services',
    role: {
      en: 'Frontend Development & Deployment',
      ar: 'تطوير الواجهة والنشر',
    },
    year: '2026',
    description: {
      en: 'Fast, responsive web application deployed on Vercel with clean layout structure, organized service blocks, and smooth cross-device performance.',
      ar: 'تطبيق ويب سريع ومتجاوب منشور على Vercel بهيكلة واضحة وأقسام منظمة وأداء سلس على مختلف الأجهزة.',
    },
    tags: ['React', 'Tailwind CSS', 'Responsive UI', 'Performance', 'Vercel'],
    accent: '#2dd4bf',
    liveLink: 'https://alabed.vercel.app/',
    github: 'https://github.com/youssefNabil2295',
  },
  {
    title: {
      en: 'Multi-Vendor E-Commerce Platform',
      ar: 'منصة تجارة إلكترونية متعددة الأقسام',
    },
    category: 'E-Commerce',
    role: {
      en: 'Frontend Development & State Management',
      ar: 'تطوير الواجهة وإدارة الحالة',
    },
    year: '2026',
    description: {
      en: 'Online shopping platform featuring an interactive product catalog, categorized navigation, search, and dynamic shopping cart management.',
      ar: 'منصة تسوق إلكترونية تضم كتالوج منتجات تفاعلي وتصنيفات واضحة وبحثاً وإدارة ديناميكية لسلة المشتريات.',
    },
    tags: ['React', 'React Router', 'Tailwind CSS', 'State Management', 'Responsive Design'],
    accent: '#38bdf8',
    liveLink: 'https://e-commerce-nine-phi-10.vercel.app/#/',
    github: 'https://github.com/youssefNabil2295',
  },
  {
    title: {
      en: 'She Clinic Website',
      ar: 'موقع شي كلينك (She Clinic)',
    },
    category: 'Healthcare & Clinics',
    role: {
      en: 'UI/UX Implementation & Interactive Flows',
      ar: 'تنفيذ تجربة المستخدم والتدفقات التفاعلية',
    },
    year: '2026',
    description: {
      en: 'Multi-page web application for a beauty and medical clinic featuring modular components, service highlights, booking inquiries, and an interactive gallery.',
      ar: 'موقع ويب متعدد الصفحات لعيادة تجميل وطبية بمكونات مرنة وعرض للخدمات وطلبات الحجز ومعرض صور تفاعلي.',
    },
    tags: ['React', 'Tailwind CSS', 'UI/UX Design', 'Interactive UI', 'Multi-Page Navigation'],
    accent: '#f472b6',
    liveLink: 'https://shecliniceg.com/',
    image: '/projects/sheclinic.jpg',
    github: 'https://github.com/youssefNabil2295',
  },
  {
    title: {
      en: 'Menna Ismail Makeup Artist Portfolio',
      ar: 'بورتفوليو خبيرة التجميل منة إسماعيل',
    },
    category: 'Portfolios & Brands',
    role: {
      en: 'Responsive Design & Brand Presentation',
      ar: 'تصميم متجاوب وعرض الهوية البصرية',
    },
    year: '2026',
    description: {
      en: 'Brand portfolio showcasing makeup services, pricing details, and visual galleries with a mobile-first responsive layout.',
      ar: 'موقع تعريفي يعرض خدمات التجميل وتفاصيل الباقات ومعارض الصور بتصميم يبدأ من الموبايل أولاً.',
    },
    tags: ['React', 'Tailwind CSS', 'Visual Portfolio', 'Mobile First', 'Modern Layouts'],
    accent: '#2dd4bf',
    liveLink: 'https://menna-ismail-makeup-artist.vercel.app/',
    github: 'https://github.com/youssefNabil2295',
  },
]

const CATEGORIES = [
  'All',
  'Healthcare & Clinics',
  'Business & Services',
  'E-Commerce',
  'Portfolios & Brands',
]

// ─── HOOKS ──────────────────────────────────────────────
function useReveal(triggerKey = '') {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('visible')
      } else {
        observer.observe(el)
      }
    })

    return () => observer.disconnect()
  }, [triggerKey])
}

function useScrollSpy(setActive) {
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180
      for (let i = NAV_IDS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_IDS[i])
        if (section && section.offsetTop <= scrollPos) {
          setActive(NAV_IDS[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [setActive])
}

// ─── COMPONENTS ─────────────────────────────────────────
function CursorGlow() {
  const ref = useRef(null)
  const targetRef = useRef({ x: -500, y: -500 })
  const currentRef = useRef({ x: -500, y: -500 })

  useEffect(() => {
    let rafId
    const move = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
    }
    const tick = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.14
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.14
      if (ref.current) {
        ref.current.style.transform = `translate3d(${currentRef.current.x}px, ${currentRef.current.y}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', move, { passive: true })
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return <div ref={ref} aria-hidden="true" className="cursor-glow pointer-events-none" />
}

function Navbar({ lang, onToggleLang, t, active, setActive, menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (id) => {
    setActive(id)
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 transition-all duration-300">
      <div
        className={`max-w-5xl mx-auto rounded-2xl px-4 sm:px-5 py-3 flex items-center justify-between gap-3 transition-all duration-300 ${
          scrolled
            ? 'bg-darker/90 backdrop-blur-xl border border-accent/25 shadow-xl shadow-black/35'
            : 'bg-card/70 backdrop-blur-md border border-border/80'
        }`}
      >
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white flex items-center gap-1.5 group shrink-0"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-accent group-hover:scale-125 transition-transform" />
          <span>{lang === 'ar' ? 'يوسف' : 'Youssef'}</span>
          <span className="text-accent">.</span>
        </button>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_IDS.map((id) => {
            const isActive = active === id
            return (
              <button
                type="button"
                key={id}
                onClick={() => handleNav(id)}
                className={`font-body text-sm px-3.5 py-1.5 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-accent text-darker font-semibold shadow-sm shadow-accent/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {t.nav[id]}
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={t.langAria}
            className="action-btn px-3 py-1.5 rounded-xl border border-accent/45 bg-accent/10 text-accent hover:bg-accent hover:text-darker font-body font-semibold text-xs transition-colors"
          >
            {t.langToggle}
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-slate-200 hover:text-accent px-3 py-1.5 rounded-xl border border-border bg-darker/70 font-body text-xs transition-colors"
          >
            {menuOpen ? t.menuClose : t.menuOpen}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden max-w-5xl mx-auto mt-2 bg-darker/95 backdrop-blur-xl border border-border rounded-2xl p-3 space-y-1 shadow-2xl">
          {NAV_IDS.map((id) => (
            <button
              type="button"
              key={id}
              onClick={() => handleNav(id)}
              className={`block w-full text-start py-2.5 px-4 rounded-xl font-body text-sm transition-colors ${
                active === id
                  ? 'bg-accent text-darker font-semibold'
                  : 'text-slate-300 hover:bg-card hover:text-white'
              }`}
            >
              {t.nav[id]}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}

function Hero({ t }) {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden px-6 pt-28 pb-16"
    >
      <div aria-hidden="true" className="hero-orb hero-orb-1 pointer-events-none" />
      <div aria-hidden="true" className="hero-orb hero-orb-2 pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 border border-accent/35 bg-accent/10 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-accent2 animate-pulse" />
            <span className="font-mono text-xs text-accent tracking-wide">{t.heroBadge}</span>
          </div>

          <h1 className="font-display font-black text-5xl sm:text-7xl tracking-tight text-white leading-[1.08] mb-5">
            {t.heroName}
            <span className="block bg-gradient-to-r from-accent via-accent2 to-accent bg-clip-text text-transparent text-2xl sm:text-4xl mt-3 leading-[1.25]">
              {t.heroHeadline}
            </span>
          </h1>

          <p className="font-body text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
            {t.heroDesc}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="action-btn inline-flex items-center gap-2 bg-accent text-darker font-display font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-accent/25"
            >
              <span>{t.exploreBtn}</span>
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="action-btn inline-flex items-center gap-2 border border-border bg-card/85 text-white font-display font-semibold text-sm px-6 py-3.5 rounded-xl hover:border-accent/50"
            >
              {t.contactBtn}
            </a>

            <a
              href="/cv.pdf"
              download={t.cvFileName}
              className="action-btn inline-flex items-center gap-2 border border-border/80 bg-darker/60 text-slate-300 hover:text-accent hover:border-accent/40 font-display font-semibold text-sm px-5 py-3.5 rounded-xl"
            >
              {t.cvBtn}
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-border/80 max-w-xl">
            <div className="bento-stat rounded-2xl bg-card/70 border border-border/80 p-4">
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {t.stats.projectsNum}
              </div>
              <div className="font-body text-xs text-slate-400 mt-1">{t.stats.projectsLabel}</div>
            </div>
            <div className="bento-stat rounded-2xl bg-card/70 border border-border/80 p-4">
              <div className="font-display font-extrabold text-lg sm:text-2xl text-accent" dir="ltr">
                {t.stats.stackNum}
              </div>
              <div className="font-body text-xs text-slate-400 mt-1">{t.stats.stackLabel}</div>
            </div>
            <div className="bento-stat rounded-2xl bg-card/70 border border-border/80 p-4">
              <div className="font-display font-extrabold text-2xl sm:text-3xl text-accent2" dir="ltr">
                {t.stats.motionNum}
              </div>
              <div className="font-body text-xs text-slate-400 mt-1">{t.stats.motionLabel}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-72 sm:w-80 float-card">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-accent/25 via-accent2/10 to-transparent blur-xl"
            />
            <div className="relative rounded-3xl overflow-hidden border border-accent/30 bg-card shadow-2xl">
              <img
                src="/profile.jpg"
                alt={t.heroName}
                className="w-full h-[380px] sm:h-[420px] object-cover object-top"
              />
              <div className="p-4 bg-darker/95 backdrop-blur-md border-t border-border/80 flex items-center justify-between gap-2">
                <div>
                  <div className="font-display font-bold text-sm text-white">{t.heroName}</div>
                  <div className="font-body text-[11px] text-slate-400">{t.profileLocation}</div>
                </div>
                <a
                  href="https://github.com/youssefNabil2295"
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-accent hover:underline shrink-0"
                >
                  {t.githubLabel} ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function About({ t }) {
  return (
    <section id="about" className="py-24 px-6 border-t border-border/60">
      <div className="max-w-6xl mx-auto">
        <div className="reveal grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-3">
              {t.aboutEyebrow}
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white leading-tight mb-5">
              {t.aboutTitle}
            </h2>
            <p className="font-body text-slate-300 text-base leading-relaxed mb-4">
              {t.aboutP1}
            </p>
            <p className="font-body text-slate-400 text-sm leading-relaxed">
              {t.aboutP2}
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {t.pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                style={{ transitionDelay: `${index * 70}ms` }}
                className="bento-card bg-card border border-border/90 rounded-2xl p-6"
              >
                <div className="font-mono text-xs text-accent mb-2">0{index + 1}</div>
                <h3 className="font-display font-bold text-base text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects({ lang, t }) {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory)

  return (
    <section id="projects" className="py-24 px-6 border-t border-border/60">
      <div className="max-w-6xl mx-auto">
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-3">
              {t.projectsEyebrow}
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white">
              {t.projectsTitle}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((categoryKey) => {
              const active = selectedCategory === categoryKey
              return (
                <button
                  type="button"
                  key={categoryKey}
                  onClick={() => setSelectedCategory(categoryKey)}
                  className={`font-body text-xs px-3.5 py-2 rounded-xl border transition-all duration-200 ${
                    active
                      ? 'bg-accent text-darker border-accent font-semibold shadow-sm shadow-accent/25'
                      : 'bg-card text-slate-300 border-border hover:border-accent/45 hover:text-white'
                  }`}
                >
                  {t.categories[categoryKey]}
                </button>
              )
            })}
          </div>
        </div>

        <div key={`${selectedCategory}-${lang}`} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <article
              key={project.liveLink}
              style={{ animationDelay: `${index * 65}ms` }}
              className="project-card-enter bento-card group overflow-hidden bg-card border border-border rounded-3xl flex flex-col justify-between"
            >
              {project.image ? (
                <a href={project.liveLink} target="_blank" rel="noreferrer" className="block overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title[lang]}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </a>
              ) : (
                <div
                  className="flex aspect-[16/10] w-full items-center justify-center"
                  style={{ background: `linear-gradient(140deg, ${project.accent}33, transparent 65%)` }}
                >
                  <span className="font-display text-5xl font-black" style={{ color: project.accent }}>
                    {project.title.en.charAt(0)}
                  </span>
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className="font-body text-[11px] font-medium px-2.5 py-1 rounded-lg border"
                    style={{
                      color: project.accent,
                      borderColor: `${project.accent}45`,
                      backgroundColor: `${project.accent}14`,
                    }}
                  >
                    {t.categories[project.category]}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">{project.year}</span>
                </div>

                <h3 className="font-display font-bold text-xl text-white mb-1.5">
                  {project.title[lang]}
                </h3>
                <p className="font-body text-xs text-accent2 mb-4">{project.role[lang]}</p>

                <p className="font-body text-slate-300 text-sm leading-relaxed mb-5">
                  {project.description[lang]}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6" dir="ltr">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-darker border border-border/80 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border/80 flex items-center justify-between gap-3">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="action-btn inline-flex items-center gap-1.5 bg-accent text-darker font-display font-bold text-xs px-4 py-2.5 rounded-xl"
                >
                  <span>{t.liveDemo}</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-slate-300 hover:text-accent transition-colors"
                >
                  <span>{t.githubLabel}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills({ t }) {
  const [animated, setAnimated] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="py-24 px-6 border-t border-border/60">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <div className="reveal mb-12">
          <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-3">
            {t.skillsEyebrow}
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white">
            {t.skillsTitle}
          </h2>
        </div>

        <div className="reveal grid lg:grid-cols-3 gap-6">
          {t.skillGroups.map((group) => (
            <div
              key={group.title}
              className="bento-card bg-card border border-border rounded-2xl p-6 space-y-5"
            >
              <h3 className="font-display font-bold text-base text-white pb-3 border-b border-border/80">
                {group.title}
              </h3>

              <div className="space-y-4" dir="ltr">
                {group.items.map((skill, idx) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center text-xs mb-1.5">
                      <span className="font-body text-slate-200 font-medium">{skill.name}</span>
                      <span className="font-mono text-accent">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-darker rounded-full overflow-hidden">
                      <div
                        className="skill-bar-fill h-full rounded-full bg-gradient-to-r from-accent to-accent2"
                        style={{
                          width: animated ? `${skill.level}%` : '0%',
                          transitionDelay: `${idx * 90}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact({ t }) {
  const [copied, setCopied] = useState(null)

  const copy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(type)
      setTimeout(() => setCopied(null), 2000)
    } catch {
      setCopied(null)
    }
  }

  return (
    <section id="contact" className="py-24 px-6 border-t border-border/60">
      <div className="max-w-4xl mx-auto">
        <div className="reveal bg-card border border-border rounded-3xl p-8 sm:p-12 text-center shadow-2xl">
          <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-3">
            {t.contactEyebrow}
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white mb-4">
            {t.contactTitle}
          </h2>
          <p className="font-body text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            {t.contactDesc}
          </p>

          <div className="grid sm:grid-cols-2 gap-4 text-start mb-8">
            <button
              type="button"
              onClick={() => copy('youssefnabil41995@gmail.com', 'email')}
              className="bento-card bg-darker border border-border rounded-2xl p-5 text-start group"
            >
              <div className="font-body text-[11px] text-slate-400 mb-1">{t.emailLabel}</div>
              <div className="font-body text-sm text-white group-hover:text-accent transition-colors break-all" dir="ltr">
                youssefnabil41995@gmail.com
              </div>
              <div className="font-body text-[11px] text-accent mt-2">
                {copied === 'email' ? t.copiedText : t.clickToCopy}
              </div>
            </button>

            <button
              type="button"
              onClick={() => copy('01144197332', 'phone')}
              className="bento-card bg-darker border border-border rounded-2xl p-5 text-start group"
            >
              <div className="font-body text-[11px] text-slate-400 mb-1">{t.phoneLabel}</div>
              <div className="font-mono text-sm text-white group-hover:text-accent transition-colors" dir="ltr">
                01144197332
              </div>
              <div className="font-body text-[11px] text-accent mt-2">
                {copied === 'phone' ? t.copiedText : t.clickToCopy}
              </div>
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://github.com/youssefNabil2295"
              target="_blank"
              rel="noreferrer"
              className="action-btn inline-flex items-center gap-2 border border-border bg-darker text-slate-200 hover:text-accent hover:border-accent/40 font-display font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl"
            >
              <span>{t.githubLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/youssef-nabil-749a541b6"
              target="_blank"
              rel="noreferrer"
              className="action-btn inline-flex items-center gap-2 border border-border bg-darker text-slate-200 hover:text-accent2 hover:border-accent2/40 font-display font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl"
            >
              <span>{t.linkedinLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://wa.me/201144197332"
              target="_blank"
              rel="noreferrer"
              className="action-btn inline-flex items-center gap-2 bg-accent text-darker font-display font-bold text-xs sm:text-sm px-5 py-3 rounded-xl"
            >
              <span>{t.whatsappLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhatsAppButton({ isMenuOpen, label }) {
  if (isMenuOpen) return null

  return (
    <a
      href="https://wa.me/201144197332"
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="action-btn fixed bottom-6 right-6 z-40 bg-card/95 backdrop-blur-md border border-accent/60 text-accent hover:bg-accent hover:text-darker px-4 py-3 rounded-full shadow-2xl flex items-center gap-2 font-display font-bold text-xs"
    >
      <span>{label}</span>
      <span aria-hidden="true">↗</span>
    </a>
  )
}

function Footer({ t }) {
  return (
    <footer className="border-t border-border/80 py-8 px-6 text-center">
      <p className="font-body text-xs text-slate-400">
        {t.footerPrefix} <span className="text-white font-medium">{t.footerAuthor}</span> · 2026
      </p>
    </footer>
  )
}

// ─── APP ─────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState('en')
  const [activeNav, setActiveNav] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const t = UI_TEXT[lang]
  const isRtl = lang === 'ar'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [lang, isRtl])

  useReveal(lang)
  useScrollSpy(setActiveNav)

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'))
    setIsMenuOpen(false)
  }

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-dark text-white relative selection:bg-accent/25 selection:text-accent"
    >
      <CursorGlow />
      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        t={t}
        active={activeNav}
        setActive={setActiveNav}
        menuOpen={isMenuOpen}
        setMenuOpen={setIsMenuOpen}
      />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Projects lang={lang} t={t} />
        <Skills t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <WhatsAppButton isMenuOpen={isMenuOpen} label={t.whatsappLabel} />
    </div>
  )
}