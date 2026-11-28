// Données pures (D2) : lu à la fois par le registre (navigateur, Vite) et
// par scripts/share-previews.js (Node) — aucun JSX ni import de composant ici.
// Le jeu lui-même est un export Web Godot (projet SaveChristmasCalendar),
// servi depuis public/games/calendrier-piege/ avec le moteur partagé godot-engine.
export default {
  slug: 'calendrier-piege',
  ordre: 4,
  icone: '🎄',
  titre: { fr: 'Calendrier piégé', en: 'Trap Calendar' },
  accroche: {
    fr: 'Un calendrier de l’Avent piégé : une case par jour jusqu’au 24 décembre, et chaque case cache ses pièges.',
    en: 'A booby-trapped Advent calendar: one new level a day until December 24, each one full of hidden traps.',
  },
  demo: false,
  entrainement: false,
}
