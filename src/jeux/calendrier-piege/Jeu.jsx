import { useLanguage } from '../../shell/LanguageContext'

// Jeu Godot exporté pour le Web : il tourne dans une iframe, au format 16:9
// de son écran de 160 × 90 pixels. Sa progression (cases libérées, morts) est
// gardée par Godot dans le navigateur, indépendamment du socle des jeux du jour.
const SOURCE = '/games/calendrier-piege/index.html'

const TEXTE = {
  fr: {
    titre: 'Calendrier piégé',
    aide: 'Clique dans l’écran, puis joue au clavier : ← → pour bouger, ↑ pour sauter, Échap pour revenir au calendrier, M pour le son. Une nouvelle case s’ouvre chaque jour de décembre.',
    pleinEcran: 'Jouer en plein écran ↗',
    chargement: 'Premier chargement : environ 38 Mo.',
  },
  en: {
    titre: 'Trap Calendar',
    aide: 'Click inside the screen, then play with the keyboard: ← → to move, ↑ to jump, Esc to go back to the calendar, M for sound. A new level opens every day in December.',
    pleinEcran: 'Play full screen ↗',
    chargement: 'First load: about 38 MB.',
  },
}

export default function Jeu() {
  const { lang } = useLanguage()
  const t = TEXTE[lang] ?? TEXTE.fr

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
      <iframe
        src={SOURCE}
        title={t.titre}
        allow="autoplay; fullscreen"
        style={{ width: '100%', aspectRatio: '16 / 9', border: 'none', background: '#000', display: 'block' }}
      />
      <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.5, color: '#1a1109' }}>
        {t.aide}
      </p>
      <p style={{ margin: 0, display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#4a3f33' }}>
        <a href={SOURCE} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
          {t.pleinEcran}
        </a>
        <span>{t.chargement}</span>
      </p>
    </div>
  )
}
