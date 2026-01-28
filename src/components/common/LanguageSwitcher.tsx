import { useTranslation } from 'react-i18next'

export function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const currentLang = i18n.language

  const toggleLanguage = () => {
    const newLang = currentLang === 'ja' ? 'en' : 'ja'
    i18n.changeLanguage(newLang)
  }

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-ink-light hover:text-ink bg-white border border-paper-dark hover:border-ink-muted/30 rounded-lg transition-all"
      aria-label="Switch language"
    >
      <span className={currentLang === 'ja' ? 'text-ink font-semibold' : 'text-ink-muted'}>
        JA
      </span>
      <span className="text-ink-muted">/</span>
      <span className={currentLang === 'en' ? 'text-ink font-semibold' : 'text-ink-muted'}>
        EN
      </span>
    </button>
  )
}
