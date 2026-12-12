import { createContext, useContext, useEffect, useState } from 'react'
import { portfolioData } from './data/portfolioData'

const LanguageContext = createContext()

const uiTranslations = {
  ar: {
    nav_home: 'الرئيسية',
    nav_about: 'نبذة عني',
    nav_skills: 'المهارات',
    nav_projects: 'المشاريع',
    nav_contact: 'تواصل معي',
    hero_greeting: 'مرحباً بك في عالمي الرقمي',
    hero_im: 'أنا',
    hero_name: portfolioData.profile.name.ar,
    hero_role: 'مطور ويب متكامل ومستقل (React.js & Next.js)',
    hero_desc: portfolioData.profile.summary.ar,
    hero_btn: 'استكشف أعمالي',
    download_cv: 'تحميل السيرة الذاتية',
    about_title: 'نبذة عني',
    about_text: portfolioData.profile.summary.ar,
    skills_title: 'المهارات التقنية والبرمجية',
    projects_title: 'أبرز المشاريع والتطبيقات',
    view_project: 'عرض المشروع ↗',
    contact_title: 'تواصل معي',
    contact_desc: 'جاهز للعمل على مشاريع الويب المتكاملة، المتاجر، وصفحات الحجز والطلبات.',
    contact_whatsapp: 'تواصل عبر واتساب',
    projects: portfolioData.projects.map((p) => ({
      title: p.title.ar,
      desc: p.description.ar,
      tech: p.stack.join(', '),
      link: p.link,
    })),
  },
  en: {
    nav_home: 'Home',
    nav_about: 'About',
    nav_skills: 'Skills',
    nav_projects: 'Projects',
    nav_contact: 'Contact',
    hero_greeting: 'Welcome to my digital world',
    hero_im: "I'm",
    hero_name: portfolioData.profile.name.en,
    hero_role: 'Full-Stack Web Developer (React.js & Next.js)',
    hero_desc: portfolioData.profile.summary.en,
    hero_btn: 'Explore My Work',
    download_cv: 'Download CV',
    about_title: 'About Me',
    about_text: portfolioData.profile.summary.en,
    skills_title: 'Technical & Programming Skills',
    projects_title: 'Featured Projects & Apps',
    view_project: 'View Project ↗',
    contact_title: 'Contact Me',
    contact_desc: 'Ready to build full-stack web applications, e-commerce stores, and booking pages.',
    contact_whatsapp: 'Chat on WhatsApp',
    projects: portfolioData.projects.map((p) => ({
      title: p.title.en,
      desc: p.description.en,
      tech: p.stack.join(', '),
      link: p.link,
    })),
  },
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('ar')

  const toggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))
  }

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t: uiTranslations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}