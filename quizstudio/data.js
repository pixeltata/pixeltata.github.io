/* Quiz Video Studio: datos compartidos (página del cliente y página de lectura del código). */
const QZ = {
  formats: [
    { id: 'tf', en: 'True or false', es: 'Verdadero o falso', fr: 'Vrai ou faux', de: 'Wahr oder falsch', pt: 'Verdadeiro ou falso', it: 'Vero o falso', g: 'classic', ic: '✅' },
    { id: 'abc', en: 'General knowledge (A/B/C)', es: 'Cultura general (A/B/C)', fr: 'Culture générale (A/B/C)', de: 'Allgemeinwissen (A/B/C)', pt: 'Conhecimentos gerais (A/B/C)', it: 'Cultura generale (A/B/C)', g: 'classic', ic: '🧠' },
    { id: 'ladder', en: 'Easy to hard (levels)', es: 'De fácil a difícil (niveles)', fr: 'Facile à difficile (niveaux)', de: 'Leicht bis schwer (Level)', pt: 'Do fácil ao difícil (níveis)', it: 'Da facile a difficile (livelli)', g: 'classic', ic: '📶' },
    { id: 'flags', en: 'Guess the flag', es: 'Adivina la bandera', fr: 'Devine le drapeau', de: 'Errate die Flagge', pt: 'Adivinhe a bandeira', it: 'Indovina la bandiera', g: 'geo', ic: '🗺️' },
    { id: 'phone', en: 'Which country is calling? (phone code)', es: '¿Qué país llama? (prefijo)', fr: 'Quel pays appelle ? (indicatif)', de: 'Welches Land ruft an? (Vorwahl)', pt: 'Que país está ligando? (código)', it: 'Quale paese chiama? (prefisso)', g: 'geo', ic: '📞' },
    { id: 'distance', en: 'How far is it? (distances)', es: '¿A qué distancia? (distancias)', fr: 'Quelle distance ?', de: 'Wie weit ist es? (Entfernungen)', pt: 'Qual é a distância?', it: 'Quanto è lontano?', g: 'geo', ic: '✈️' },
    { id: 'firstlast', en: 'First and last letter', es: 'Primera y última letra', fr: 'Première et dernière lettre', de: 'Erster und letzter Buchstabe', pt: 'Primeira e última letra', it: 'Prima e ultima lettera', g: 'words', ic: '🔤' },
    { id: 'anagram', en: 'Unscramble the word', es: 'Letras desordenadas', fr: 'Lettres mélangées', de: 'Buchstabensalat', pt: 'Letras embaralhadas', it: 'Lettere mescolate', g: 'words', ic: '🔀' },
    { id: 'craft', en: 'What do you craft?', es: '¿Qué se craftea?', fr: 'Qu’est-ce qu’on fabrique ?', de: 'Was wird gecraftet?', pt: 'O que se fabrica?', it: 'Cosa si crea?', g: 'puzzle', ic: '🛠️' },
    { id: 'bag', en: 'Whose bag is this? (jobs)', es: '¿De quién es la mochila? (oficios)', fr: 'À qui est ce sac ? (métiers)', de: 'Wessen Tasche ist das? (Berufe)', pt: 'De quem é a mochila? (profissões)', it: 'Di chi è lo zaino? (mestieri)', g: 'puzzle', ic: '🎒' },
    { id: 'more', en: 'Which has more?', es: '¿Cuál tiene más?', fr: 'Lequel en a le plus ?', de: 'Wer hat mehr?', pt: 'Qual tem mais?', it: 'Quale ne ha di più?', g: 'puzzle', ic: '⚖️' },
    { id: 'fake', en: 'Which one does not exist?', es: '¿Cuál no existe?', fr: 'Lequel n’existe pas ?', de: 'Was gibt es nicht?', pt: 'Qual não existe?', it: 'Quale non esiste?', g: 'puzzle', ic: '🔍' },
    { id: 'football', en: 'Football players (your images)', es: 'Jugadores de fútbol (tus imágenes)', fr: 'Joueurs de foot (tes images)', de: 'Fußballspieler (deine Bilder)', pt: 'Jogadores de futebol (suas imagens)', it: 'Calciatori (le tue immagini)', g: 'own', ic: '⚽', own: true },
    { id: 'anime', en: 'Anime characters (your images)', es: 'Personajes de anime (tus imágenes)', fr: 'Personnages d’anime (tes images)', de: 'Anime-Figuren (deine Bilder)', pt: 'Personagens de anime (suas imagens)', it: 'Personaggi anime (le tue immagini)', g: 'own', ic: '⭐', own: true },
    { id: 'movie', en: 'Movies (your images)', es: 'Películas (tus imágenes)', fr: 'Films (tes images)', de: 'Filme (deine Bilder)', pt: 'Filmes (suas imagens)', it: 'Film (le tue immagini)', g: 'own', ic: '🎬', own: true }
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
  patterns: ['waves', 'dots', 'stripes', 'circles', 'checker', 'notebook', 'grid', 'chalk', 'zigzag', 'bubbles', 'rays', 'hex', 'diamonds'],
  logoPos: ['tl', 'tr', 'bl', 'br', 'top', 'bottom', 'left', 'right', 'sides'],
  logoMotion: ['still', 'bounce', 'slide', 'fade', 'corners'],
  logoShape: ['rounded', 'circle'],
  ownMode: ['clues', 'blur', 'options'],
  titleStyle: ['white', 'color', 'dark', 'none'],
  titleColors: ['#f43f5e', '#f59e0b', '#facc15', '#22c55e', '#0ea5e9', '#8b5cf6', '#ffffff'],
  langs: [
    { id: 'en', n: 'English' }, { id: 'es', n: 'Español' }, { id: 'fr', n: 'Français' },
    { id: 'de', n: 'Deutsch' }, { id: 'pt', n: 'Português' }, { id: 'it', n: 'Italiano' },
    { id: 'ar', n: 'العربية' }, { id: 'nl', n: 'Nederlands' }, { id: 'tr', n: 'Türkçe' },
    { id: 'pl', n: 'Polski' }, { id: 'id', n: 'Bahasa Indonesia' }, { id: 'hi', n: 'हिन्दी' },
    { id: 'ru', n: 'Русский' }, { id: 'ja', n: '日本語' }, { id: 'ko', n: '한국어' }
  ],
  voices: [
    { id: 'Kore', g: 'f', st: 'calm' }, { id: 'Leda', g: 'f', st: 'young' }, { id: 'Zephyr', g: 'f', st: 'bright' },
    { id: 'Achird', g: 'm', st: 'friendly' }, { id: 'Puck', g: 'm', st: 'upbeat' }, { id: 'Orus', g: 'm', st: 'deep' }
  ],
  durs: [15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90],
  secs: [3, 4, 5, 6, 7, 8, 9, 10],
  prices: [5, 20, 35],
  /* segundos que añade cada pregunta además del tiempo para responder (lectura de la voz + respuesta) */
  extra: {tf: 5, abc: 4.5, ladder: 4.5, distance: 4.5, more: 4.5, fake: 4.5},
  pkgs: [1, 5, 10],
  /* orden fijo de los campos dentro del código */
  fields: ['fmt', 'theme', 'card', 'bgType', 'pattern', 'logoPos', 'logoMotion', 'lang', 'dur', 'secs', 'pkg', 'hasLogo', 'voice', 'logoShape', 'titleStyle', 'titleColor', 'ownMode'],
  D36: '0123456789abcdefghijklmnopqrstuvwxyz'
};

/* opciones -> código «QZ1-xxxxxxxxxxxxc[-nombre]» */
function qzEncode(s) {
  let body = QZ.fields.map(k => QZ.D36[s[k]]).join('');
  const name = (s.name || '').trim();
  const b = name ? btoa(String.fromCharCode(...new TextEncoder().encode(name))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') : '';
  body += QZ.D36[qzSum(body, b)];
  return 'QZ6-' + body.toUpperCase() + (b ? '-' + b : '');
}

/* cuántas preguntas caben en la duración elegida (5 s de inicio y final) */
function qzFit(fmtId, dur, secs) { const per = secs + (QZ.extra[fmtId] || 3.8); const n = Math.max(1, Math.floor((dur - 5) / per)); return {n, total: Math.round(5 + n * per)}; }

/* control: detecta códigos mal copiados o cambiados */
function qzSum(body, nameB64) {
  let sum = 0; for (const ch of body) sum += QZ.D36.indexOf(ch);
  for (let i = 0; i < nameB64.length; i++) sum += nameB64.charCodeAt(i) * (i + 7);
  return sum % 36;
}

/* código -> opciones (o null si no es válido) */
function qzDecode(code) {
  code = (code || '').trim();
  const m = code.match(/^QZ6-([0-9A-Za-z]{18})(?:-([A-Za-z0-9_-]+))?$/);
  if (!m) return null;
  const body = m[1].toLowerCase(); const vals = [...body.slice(0, 17)].map(ch => QZ.D36.indexOf(ch));
  if (QZ.D36[qzSum(body.slice(0, 17), m[2] || '')] !== body[17]) return null;
  const s = {}; QZ.fields.forEach((k, i) => s[k] = vals[i]);
  const lim = { fmt: QZ.formats.length, theme: QZ.themes.length, card: QZ.cards.length, bgType: QZ.bgTypes.length, pattern: QZ.patterns.length,
    logoPos: QZ.logoPos.length, logoMotion: QZ.logoMotion.length, lang: QZ.langs.length, dur: QZ.durs.length, secs: QZ.secs.length, pkg: QZ.pkgs.length, hasLogo: 2, voice: QZ.voices.length, logoShape: QZ.logoShape.length, titleStyle: QZ.titleStyle.length, titleColor: QZ.titleColors.length, ownMode: QZ.ownMode.length };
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
