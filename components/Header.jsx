'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useLang } from '@/lib/LangContext'

export default function Header({ theme, onToggleTheme }) {
  const { lang, setLang, t } = useLang()

  return (
    <header className="header">
      <Link href="/" className="header-title">
        <Image src="/icon.svg" alt="" width={28} height={28} className="header-icon" />
        <h1>QE Post-processing Lab</h1>
      </Link>
      <span className="header-beta-badge">{t('headerBetaBadge')}</span>
      <div className="header-controls">
      <button
        className="btn-action"
        onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
      >
        {t('langToggle')}
      </button>
      <button
        className="btn-action"
        onClick={onToggleTheme}
        title={theme === 'dark' ? t('themeToLight') : t('themeToDark')}
        aria-label={theme === 'dark' ? t('themeToLight') : t('themeToDark')}
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
      </div>
    </header>
  )
}
