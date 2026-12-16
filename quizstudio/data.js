/* Quiz Video Studio: datos compartidos (página del cliente y página de lectura del código). */
const QZ = {
  formats: [
    { id: 'tf', en: 'True or false', es: 'Verdadero o falso', fr: 'Vrai ou faux' },
    { id: 'abc', en: 'General knowledge (A/B/C)', es: 'Cultura general (A/B/C)', fr: 'Culture générale (A/B/C)' },
    { id: 'ladder', en: 'Easy to hard (levels)', es: 'De fácil a difícil (niveles)', fr: 'Facile à difficile (niveaux)' },
    { id: 'flags', en: 'Guess the flag', es: 'Adivina la bandera', fr: 'Devine le drapeau' },
    { id: 'phone', en: 'Which country is calling? (phone code)', es: '¿Qué país llama? (prefijo)', fr: 'Quel pays appelle ? (indicatif)' },
    { id: 'distance', en: 'How far is it? (distances)', es: '¿A qué distancia? (distancias)', fr: 'Quelle distance ?' },
    { id: 'firstlast', en: 'First and last letter', es: 'Primera y última letra', fr: 'Première et dernière lettre' },
    { id: 'anagram', en: 'Unscramble the word', es: 'Letras desordenadas', fr: 'Lettres mélangées' },
    { id: 'craft', en: 'What do you craft?', es: '¿Qué se craftea?', fr: 'Qu’est-ce qu’on fabrique ?' },
    { id: 'bag', en: 'Whose bag is this? (jobs)', es: '¿De quién es la mochila? (oficios)', fr: 'À qui est ce sac ? (métiers)' },
    { id: 'more', en: 'Which has more?', es: '¿Cuál tiene más?', fr: 'Lequel en a le plus ?' },
    { id: 'fake', en: 'Which one does not exist?', es: '¿Cuál no existe?', fr: 'Lequel n’existe pas ?' },
    { id: 'football', en: 'Football players (your images)', es: 'Jugadores de fútbol (tus imágenes)', fr: 'Joueurs de foot (tes images)', own: true },
    { id: 'anime', en: 'Anime characters (your images)', es: 'Personajes de anime (tus imágenes)', fr: 'Personnages d’anime (tes images)', own: true }
  ],
  themes: [
    { id: 'blue', c: '#1d4ed8', d: '#1e3a8a' }, { id: 'teal', c: '#0f766e', d: '#134e4a' },
    { id: 'green', c: '#15803d', d: '#14532d' }, { id: 'orange', c: '#c2410c', d: '#7c2d12' },
    { id: 'red', c: '#b91c1c', d: '#7f1d1d' }, { id: 'purple', c: '#6d28d9', d: '#4c1d95' },
    { id: 'pink', c: '#be185d', d: '#831843' }, { id: 'brown', c: '#92400e', d: '#5b2a0a' },
    { id: 'slate', c: '#334155', d: '#0f172a' }
  ],
  cards: [
    { id: 'white', bg: '#ffffff', fg: '#1f2937', es: 'Blanca' }, { id: 'cream', bg: '#fff7e6', fg: '#3b2a12', es: 'Crema' },
    { id: 'grey', bg: '#e5e7eb', fg: '#111827', es: 'Gris claro' }, { id: 'navy', bg: '#16213e', fg: '#f8fafc', es: 'Azul noche' }
  ],
  bgTypes: ['solid', 'gradient', 'pattern', 'image'],
  patterns: ['waves', 'dots', 'stripes', 'circles', 'checker'],
  logoPos: ['tl', 'tr', 'bl', 'br', 'top', 'bottom'],
  logoMotion: ['still', 'bounce', 'slide', 'fade'],
  langs: [
    { id: 'en', n: 'English' }, { id: 'es', n: 'Español' }, { id: 'fr', n: 'Français' },
    { id: 'de', n: 'Deutsch' }, { id: 'pt', n: 'Português' }, { id: 'it', n: 'Italiano' }
  ],
  nq: [5, 7, 10],
  secs: [3, 5, 7, 10],
  pkgs: [1, 5, 10],
  /* orden fijo de los campos dentro del código */
  fields: ['fmt', 'theme', 'card', 'bgType', 'pattern', 'logoPos', 'logoMotion', 'lang', 'nq', 'secs', 'pkg', 'hasLogo'],
  D36: '0123456789abcdefghijklmnopqrstuvwxyz'
};

/* opciones -> código «QZ1-xxxxxxxxxxxxc[-nombre]» */
function qzEncode(s) {
  let body = QZ.fields.map(k => QZ.D36[s[k]]).join('');
  const name = (s.name || '').trim();
  const b = name ? btoa(String.fromCharCode(...new TextEncoder().encode(name))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') : '';
  body += QZ.D36[qzSum(body, b)];
  return 'QZ1-' + body.toUpperCase() + (b ? '-' + b : '');
}

/* control: detecta códigos mal copiados o cambiados */
function qzSum(body, nameB64) {
  let sum = 0; for (const ch of body) sum += QZ.D36.indexOf(ch);
  for (let i = 0; i < nameB64.length; i++) sum += nameB64.charCodeAt(i) * (i + 7);
  return sum % 36;
}

/* código -> opciones (o null si no es válido) */
function qzDecode(code) {
  code = (code || '').trim();
  const m = code.match(/^QZ1-([0-9A-Za-z]{13})(?:-([A-Za-z0-9_-]+))?$/);
  if (!m) return null;
  const body = m[1].toLowerCase(); const vals = [...body.slice(0, 12)].map(ch => QZ.D36.indexOf(ch));
  if (QZ.D36[qzSum(body.slice(0, 12), m[2] || '')] !== body[12]) return null;
  const s = {}; QZ.fields.forEach((k, i) => s[k] = vals[i]);
  const lim = { fmt: QZ.formats.length, theme: QZ.themes.length, card: QZ.cards.length, bgType: QZ.bgTypes.length, pattern: QZ.patterns.length,
    logoPos: QZ.logoPos.length, logoMotion: QZ.logoMotion.length, lang: QZ.langs.length, nq: QZ.nq.length, secs: QZ.secs.length, pkg: QZ.pkgs.length, hasLogo: 2 };
  for (const k in lim) if (!(s[k] >= 0 && s[k] < lim[k])) return null;
  s.name = '';
  if (m[2]) {
    try {
      const b64 = m[2].replace(/-/g, '+').replace(/_/g, '/');
      s.name = new TextDecoder().decode(Uint8Array.from(atob(b64 + '==='.slice((b64.length + 3) % 4)), c => c.charCodeAt(0)));
    } catch (e) { return null; }
  }
  return s;
}
