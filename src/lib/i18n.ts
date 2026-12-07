/*
  IDIOMA (pt | en)
  ────────────────────────────────────────────────────────────────
  O idioma é lido uma vez, quando o site abre: ?lang=en|pt, depois o que o visitante
  escolheu antes (localStorage) e, por fim, o idioma do navegador. Trocar de idioma
  salva a escolha e recarrega a página — assim todo o conteúdo muda de uma vez só.
  • Textos de interface: t('Fechar', 'Close')
  • Conteúdo (projetos, perfil, ferramentas): src/content/en.ts
*/

export type Lang = 'pt' | 'en'

const KEY = 'lang'

function isLang(v: unknown): v is Lang {
  return v === 'pt' || v === 'en'
}

function detect(): Lang {
  if (typeof window === 'undefined') return 'pt'
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (isLang(fromUrl)) {
      localStorage.setItem(KEY, fromUrl)
      return fromUrl
    }
    const saved = localStorage.getItem(KEY)
    if (isLang(saved)) return saved
  } catch {
    /* armazenamento bloqueado: segue para o idioma do navegador */
  }
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export const lang: Lang = detect()
export const isEn = lang === 'en'

if (typeof document !== 'undefined') {
  document.documentElement.lang = isEn ? 'en' : 'pt-BR'
  if (isEn) {
    const meta = (sel: string, value: string) => document.querySelector(sel)?.setAttribute('content', value)
    meta('meta[name="description"]', 'Portfolio of Kaike Alves, full stack developer: apps, websites, digital products and interactive experiments.')
    meta('meta[property="og:description"]', 'Apps, websites, digital products and interactive experiments.')
    meta('meta[property="og:locale"]', 'en_US')
  }
}

/** Texto de interface nos dois idiomas. */
export const t = (pt: string, en: string): string => (isEn ? en : pt)

/** Troca o idioma e recarrega (limpa o ?lang= da URL para não sobrescrever a escolha). */
export function setLang(next: Lang) {
  if (next === lang) return
  try {
    localStorage.setItem(KEY, next)
  } catch {
    /* sem armazenamento: vale só pela URL */
  }
  const url = new URL(window.location.href)
  if (url.searchParams.has('lang')) url.searchParams.set('lang', next)
  window.location.assign(url.toString())
}
