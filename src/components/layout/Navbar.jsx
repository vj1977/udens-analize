import { useTranslation } from '../../i18n/LangContext';

const LANGS = ['lv', 'ru', 'en'];
const LANG_LABELS = { lv: 'Latviešu', ru: 'Krievu', en: 'English' };

export default function Navbar() {
  const { lang, setLang } = useTranslation();

  return (
    <nav
      className="fixed top-0 left-0 right-0 h-14 z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 lg:px-20"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
      }}
      aria-label="Main navigation"
    >
      <span
        className="font-mono text-sm tracking-widest uppercase"
        style={{ color: 'var(--water-300)' }}
      >
        ŪDENS PATĒRIŅA ANALĪZE
      </span>

      <div className="flex items-center gap-1 font-mono text-sm" role="group" aria-label="Language selection">
        {LANGS.map((l, i) => (
          <span key={l} className="flex items-center">
            {i > 0 && (
              <span
                className="mx-1"
                style={{ color: 'var(--text-secondary)' }}
                aria-hidden="true"
              >
                |
              </span>
            )}
            <button
              onClick={() => setLang(l)}
              aria-label={`Switch to ${LANG_LABELS[l]}`}
              aria-pressed={lang === l}
              className="px-1 py-0.5 uppercase transition-colors duration-200 cursor-pointer hover:opacity-80"
              style={{
                color:
                  lang === l
                    ? 'var(--water-300)'
                    : 'var(--text-secondary)',
                fontWeight: lang === l ? 700 : 400,
              }}
            >
              {l}
            </button>
          </span>
        ))}
      </div>
    </nav>
  );
}
