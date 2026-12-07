import { lang, setLang, t, type Lang } from '@/lib/i18n'
import styles from './LangSwitch.module.css'

const OPTIONS: { code: Lang; label: string; name: string }[] = [
  { code: 'pt', label: 'PT', name: 'Português' },
  { code: 'en', label: 'EN', name: 'English' },
]

/** Alternador de idioma (PT | EN). Trocar recarrega a página no idioma escolhido. */
export function LangSwitch({ className }: { className?: string }) {
  return (
    <div className={[styles.switch, className].filter(Boolean).join(' ')} role="group" aria-label={t('Idioma', 'Language')}>
      {OPTIONS.map((o) => (
        <button
          key={o.code}
          type="button"
          className={styles.opt}
          lang={o.code}
          aria-pressed={lang === o.code}
          aria-label={o.name}
          onClick={() => setLang(o.code)}
          data-cursor="link"
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
