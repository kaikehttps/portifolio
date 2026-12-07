import { useEffect } from 'react'
import { Link } from 'react-router'
import { usePageScroll } from '@/lib/smooth-scroll'
import { Arrow } from '@/components/Icons'
import styles from './NotFound.module.css'
import { t } from '@/lib/i18n'

export function NotFound() {
  usePageScroll()
  useEffect(() => {
    document.title = `${t('Sem sinal', 'No signal')} — Kaike Alves`
  }, [])
  return (
    <main id="conteudo" className={styles.page}>
      <p className="t-label t-signal">{t('Erro 404 · Fora do rolo', 'Error 404 · Off the reel')}</p>
      <h1 className={`t-display ${styles.title}`}>{t('Sem sinal', 'No signal')}</h1>
      <Link to="/" className={`t-label ${styles.back}`} data-cursor="link">
        <Arrow direction="left" size={14} /> {t('Voltar ao início', 'Back to home')}
      </Link>
    </main>
  )
}
