import { LANGS, useLang } from '../i18n/lang'

const labels = { en: 'English', de: 'Deutsch' }

export default function LanguageSwitch() {
  const { lang, setLang } = useLang()
  return (
    <div className="lang-switch" role="group" aria-label={lang === 'de' ? 'Sprache wählen' : 'Choose language'}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          className={lang === l ? 'is-on' : ''}
          aria-pressed={lang === l}
          title={labels[l]}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
