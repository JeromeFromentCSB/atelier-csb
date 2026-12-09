// Petit serveur WhatsApp pour l'Atelier CSB.
// ============================================================================
// Rôle : envoyer une photo (hébergée sur PocketBase) à un contact WhatsApp précis, sur demande
// de la page mobile "Photos commandes" (mobile/photo.html). Utilise whatsapp-web.js, qui pilote
// une session WhatsApp Web comme un vrai navigateur — pas l'API WhatsApp Business officielle
// (plus simple et gratuite, mais non officielle : à réserver à un usage ponctuel, pas massif).
//
// Démarrage :
//   cd whatsapp-server
//   npm install
//   npm start
// La première fois, un QR code s'affiche dans le terminal (et sur http://<ce-pc>:8092/qr) :
// à scanner depuis WhatsApp sur le téléphone du compte qui doit envoyer les photos
// (Réglages > Appareils liés > Lier un appareil). Ensuite, la session reste connectée toute
// seule (fichier .wwebjs_auth à côté de ce script) — plus besoin de rescanner, sauf si on
// déconnecte l'appareil lié depuis le téléphone.
//
// Ce serveur doit tourner en continu sur le PC de l'atelier (comme PocketBase), sur le même
// réseau que le téléphone qui utilise la page mobile.

const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const nodemailer = require('nodemailer');
const qrcode = require('qrcode');
const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');

const PORT = process.env.CSB_WHATSAPP_PORT || 8092;

const app = express();
app.use(express.json());
// La page mobile est servie par PocketBase (port 8090), ce serveur écoute sur un autre port
// (8092) : sans ces en-têtes, le navigateur du téléphone bloque silencieusement les requêtes
// (politique CORS "cross-origin"), ce qui donnait l'impression que le bouton "Envoyer" ne
// faisait rien.
app.use((_req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});
app.options('*', (_req, res) => res.sendStatus(204));

let lastQr = null;
let clientReady = false;
let clientError = null;

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { args: ['--no-sandbox'], protocolTimeout: 300000 },
});

// Une erreur WhatsApp (ex. chargement trop lent) ne doit pas arrêter tout le serveur
// (photos libres, envois...) : on la note et on réessaie.
process.on('unhandledRejection', (err) => {
  clientError = 'Erreur WhatsApp : ' + (err && err.message ? err.message : err);
  console.error(clientError);
});

client.on('qr', (qr) => {
  lastQr = qr;
  clientReady = false;
  console.log('\nScanne ce QR code depuis WhatsApp (Réglages > Appareils liés > Lier un appareil) :\n');
  require('qrcode-terminal').generate(qr, { small: true });
  console.log(`\nOu ouvre http://localhost:${PORT}/qr depuis un navigateur sur ce PC.\n`);
});
client.on('ready', () => {
  lastQr = null;
  clientReady = true;
  clientError = null;
  console.log('WhatsApp connecté — le serveur est prêt à envoyer des photos.');
});
client.on('auth_failure', (msg) => {
  clientError = 'Échec de connexion WhatsApp : ' + msg;
  console.error(clientError);
});
client.on('disconnected', (reason) => {
  clientReady = false;
  clientError = 'Déconnecté de WhatsApp : ' + reason;
  console.warn(clientError);
});
function startClient(attempt) {
  client.initialize().catch(async (err) => {
    clientError = 'Démarrage WhatsApp impossible : ' + (err && err.message ? err.message : err);
    console.error(clientError);
    try { await client.destroy(); } catch (e) { /* déjà fermé */ }
    if (attempt < 5) {
      console.log(`Nouvel essai dans 20 s (${attempt}/5)...`);
      setTimeout(() => startClient(attempt + 1), 20000);
    }
  });
}
startClient(1);

// Numéro saisi côté France (ex. "06 12 34 56 78", "0612345678", "+33612345678") -> numéro
// international sans le +. Un numéro déjà international (commençant par un indicatif pays
// autre que 0) est accepté tel quel.
function normalizePhoneDigits(rawPhone) {
  const digits = String(rawPhone || '').replace(/[^\d+]/g, '');
  if (!digits) return null;
  let national = digits.replace(/^\+/, '');
  if (national.startsWith('0')) national = '33' + national.slice(1);
  return national;
}

app.get('/status', (_req, res) => {
  res.json({ ready: clientReady, hasQr: !!lastQr, error: clientError });
});

app.get('/qr', async (_req, res) => {
  if (clientReady) return res.status(200).send('<p style="font-family:sans-serif">✔ Déjà connecté à WhatsApp — rien à scanner.</p>');
  if (!lastQr) return res.status(202).send('<p style="font-family:sans-serif">QR code pas encore prêt, réessaie dans quelques secondes…</p>');
  const dataUrl = await qrcode.toDataURL(lastQr, { width: 320 });
  res.status(200).send(`<!doctype html><html><body style="display:flex;align-items:center;justify-content:center;height:100vh;margin:0;font-family:sans-serif;flex-direction:column;gap:16px;">
    <img src="${dataUrl}" width="320" height="320">
    <p>Scanne avec WhatsApp → Réglages → Appareils liés → Lier un appareil</p>
  </body></html>`);
});

// Envoi par email (alternative à WhatsApp, dont l'envoi de pièces jointes est cassé pour le
// moment — voir /send). Réutilise le compte Gmail déjà configuré dans le module Email de
// l'appli (adresse + mot de passe d'application, dans le fichier de réglages de l'appli sur ce
// PC), pour ne rien avoir à ressaisir : la photo part en vraie pièce jointe.
function readAppEmailCreds() {
  const appData = process.env.APPDATA || '';
  for (const dir of ['Atelier CSB', 'atelier-csb']) {
    try {
      const cfg = JSON.parse(fs.readFileSync(path.join(appData, dir, 'csb-config.json'), 'utf-8'));
      const c = cfg.email_imap;
      if (c && c.email && c.appPassword) return c;
    } catch (e) { /* on essaie le dossier suivant */ }
  }
  return null;
}

app.post('/send-email', async (req, res) => {
  const { to, photoUrl, subject, text } = req.body || {};
  console.log(`[email] demande reçue — to=${to} photoUrl=${photoUrl}`);
  if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(to).trim())) {
    return res.status(400).json({ error: 'Adresse email manquante ou invalide.' });
  }
  if (!photoUrl) return res.status(400).json({ error: 'Photo manquante.' });
  const creds = readAppEmailCreds();
  if (!creds) {
    return res.status(503).json({ error: "Aucun compte email configuré dans l'appli (module Email, réglages ⚙︎) sur le PC de l'atelier." });
  }
  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com', port: 465, secure: true,
      auth: { user: creds.email, pass: creds.appPassword },
    });
    const filename = decodeURIComponent(photoUrl.split('?')[0].split('/').pop() || 'photo.jpg');
    await transporter.sendMail({
      from: creds.email,
      to: String(to).trim(),
      subject: subject || 'Photo commande — Atelier CSB',
      text: text || 'Voici la photo de la commande, en pièce jointe.',
      attachments: [{ filename, path: photoUrl }],
    });
    console.log('[email] ✔ envoyé');
    res.json({ ok: true });
  } catch (e) {
    console.error('[email] ✘ échec :', e);
    res.status(500).json({ error: "Échec de l'envoi : " + e.message });
  }
});

app.post('/send', async (req, res) => {
  const { phone, photoUrl, caption } = req.body || {};
  console.log(`[send] demande reçue — phone=${phone} photoUrl=${photoUrl}`);
  if (!clientReady) {
    console.log('[send] refusé : WhatsApp pas connecté');
    return res.status(503).json({ error: "WhatsApp n'est pas connecté sur ce PC — scanne le QR code sur http://<ce-pc>:" + PORT + "/qr" });
  }
  const normalized = normalizePhoneDigits(phone);
  if (!normalized) return res.status(400).json({ error: 'Numéro de téléphone manquant ou invalide.' });
  if (!photoUrl) return res.status(400).json({ error: 'Photo manquante.' });
  try {
    // On laisse WhatsApp résoudre lui-même le numéro (plutôt que de construire "<numéro>@c.us"
    // à la main) : depuis leur système "LID", un identifiant construit à la main fait échouer
    // l'envoi avec "No LID for user" pour un numéro pas déjà connu du compte lié.
    const numberId = await client.getNumberId(normalized);
    if (!numberId) return res.status(404).json({ error: `Le ${phone} ne semble pas être sur WhatsApp.` });
    const chatId = numberId._serialized;
    console.log(`[send] téléchargement de la photo depuis ${photoUrl}…`);
    const media = await MessageMedia.fromUrl(photoUrl, { unsafeMime: true });
    console.log(`[send] photo téléchargée (${media.mimetype}, ${Math.round((media.data.length * 3 / 4) / 1024)} Ko) — envoi à ${chatId}…`);
    try {
      // Bug connu et non résolu de whatsapp-web.js (leurs issues GitHub, correctifs encore en
      // révision) : l'envoi de média plante pour les comptes WhatsApp utilisant leur nouveau
      // système d'identifiants "LID". On tente quand même l'envoi direct de la photo…
      await client.sendMessage(chatId, media, { caption: caption || '' });
      console.log('[send] ✔ photo envoyée');
    } catch (mediaErr) {
      // Bug connu et non résolu de whatsapp-web.js (leurs issues GitHub, correctifs encore en
      // révision) : l'envoi de média — et la reconnaissance des liens — échoue pour les comptes
      // WhatsApp utilisant leur nouveau système d'identifiants "LID". En attendant un correctif
      // de leur côté, on se rabat sur un message texte avec l'adresse de la photo : elle part
      // bien, mais il faut la copier-coller à la main dans un navigateur (pas cliquable pour
      // l'instant).
      console.warn('[send] envoi de la photo en pièce jointe impossible (bug LID connu), repli en lien texte :', mediaErr.message);
      await client.sendMessage(chatId, `📷 Photo commande Atelier CSB : ${photoUrl}`);
      console.log('[send] ✔ lien envoyé en repli (à copier-coller)');
    }
    res.json({ ok: true });
  } catch (e) {
    console.error('[send] ✘ échec :', e);
    res.status(500).json({ error: "Échec de l'envoi : " + e.message });
  }
});

// ---------- Photos libres (sans commande) : dossiers du réseau ----------
// La page mobile (photo.html, onglet « Photo libre ») choisit un dossier / sous-dossier et y envoie
// une photo. Racine : variable CSB_PHOTOS_ROOT, sinon le dossier Photos de l'atelier sur le réseau.
const PHOTOS_ROOT = path.resolve(process.env.CSB_PHOTOS_ROOT || '\\\\SB-CONFECTION\\Atelier CSB\\Photos');
// Photos et vidéos acceptées (la 1re expression capture l'extension)
const MEDIA_RE = /\.(jpe?g|png|heic|heif|webp|gif|mp4|mov|m4v|webm|3gp)$/i;
const VIDEO_RE = /\.(mp4|mov|m4v|webm|3gp)$/i;
const cleanName = (s) => String(s || '').replace(/[\\/:*?"<>|\x00-\x1f]/g, ' ').replace(/\s+/g, ' ').trim().replace(/[. ]+$/, '');
// « a/b/c » -> chemin réel sous la racine (jamais en dehors : « .. » et caractères interdits sont écartés)
function photosDir(rel) {
  const parts = String(rel || '').split(/[\\/]+/).map(cleanName).filter(Boolean);
  if (parts.some((p) => p === '.' || p === '..')) throw new Error('Chemin invalide.');
  const full = path.resolve(PHOTOS_ROOT, ...parts);
  if (full !== PHOTOS_ROOT && !full.startsWith(PHOTOS_ROOT + path.sep)) throw new Error('Chemin invalide.');
  return { full, rel: parts.join('/') };
}
app.get('/photos/folders', (req, res) => {
  try {
    const { full, rel } = photosDir(req.query.path);
    if (!fs.existsSync(full)) {
      if (!rel) fs.mkdirSync(full, { recursive: true });
      else return res.status(404).json({ error: 'Dossier introuvable.' });
    }
    const folders = fs.readdirSync(full, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
      .map((d) => d.name)
      .sort((a, b) => a.localeCompare(b, 'fr', { sensitivity: 'base', numeric: true }));
    const files = fs.readdirSync(full, { withFileTypes: true })
      .filter((d) => d.isFile() && MEDIA_RE.test(d.name))
      .map((d) => { let t = 0; try { t = fs.statSync(path.join(full, d.name)).mtimeMs; } catch (e) { /* ignoré */ } return { name: d.name, t }; })
      .sort((a, b) => b.t - a.t)
      .map((f) => f.name);
    // nombre de photos dans chaque sous-dossier (affiché sur la page mobile)
    const counts = {};
    folders.forEach((n) => {
      try { counts[n] = fs.readdirSync(path.join(full, n)).filter((f) => MEDIA_RE.test(f)).length; } catch (e) { counts[n] = 0; }
    });
    res.json({ path: rel, folders, files, counts });
  } catch (e) {
    res.status(e.message === 'Chemin invalide.' ? 400 : 500).json({ error: e.message.startsWith('Chemin') ? e.message : "Dossier inaccessible : " + e.message });
  }
});
// Affichage d'une photo (clic sur son nom dans la page mobile)
app.get('/photos/file', (req, res) => {
  try {
    const { full } = photosDir(req.query.path);
    const name = path.basename(String(req.query.name || ''));
    if (!name || !MEDIA_RE.test(name)) return res.status(400).json({ error: 'Fichier invalide.' });
    const file = path.join(full, name);
    if (!fs.existsSync(file)) return res.status(404).json({ error: 'Photo introuvable.' });
    res.sendFile(file);
  } catch (e) {
    res.status(500).json({ error: 'Lecture impossible : ' + e.message });
  }
});
// Suppression d'une photo / vidéo : le fichier est déplacé dans le dossier caché « .corbeille » de la racine
// (récupérable depuis l'explorateur), il n'est pas effacé définitivement.
app.post('/photos/delete', (req, res) => {
  try {
    const { full, rel } = photosDir((req.body || {}).path);
    const name = path.basename(String((req.body || {}).name || ''));
    if (!name || !MEDIA_RE.test(name)) return res.status(400).json({ error: 'Fichier invalide.' });
    const file = path.join(full, name);
    if (!fs.existsSync(file)) return res.status(404).json({ error: 'Fichier introuvable.' });
    const bin = path.join(PHOTOS_ROOT, '.corbeille');
    fs.mkdirSync(bin, { recursive: true });
    const d = new Date(), p2 = (n) => String(n).padStart(2, '0');
    const stamp = d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + '_' + p2(d.getHours()) + p2(d.getMinutes()) + p2(d.getSeconds());
    const target = path.join(bin, stamp + '__' + (rel ? rel.replace(/\//g, '_') + '__' : '') + name);
    try { fs.renameSync(file, target); } catch (e) { fs.copyFileSync(file, target); fs.unlinkSync(file); }
    console.log('[photos] 🗑 ' + (rel || '(racine)') + '/' + name + ' -> .corbeille');
    res.json({ ok: true });
  } catch (e) {
    console.error('[photos] ✘', e);
    res.status(500).json({ error: 'Suppression impossible : ' + e.message });
  }
});
app.post('/photos/folders', (req, res) => {
  try {
    const name = cleanName((req.body || {}).name);
    if (!name || name === '.' || name === '..') return res.status(400).json({ error: 'Nom de dossier invalide.' });
    const { full, rel } = photosDir((req.body || {}).path);
    fs.mkdirSync(path.join(full, name), { recursive: true });
    res.json({ ok: true, path: rel ? rel + '/' + name : name });
  } catch (e) {
    res.status(500).json({ error: 'Création impossible : ' + e.message });
  }
});
// Photo ou vidéo reçue en flux (une vidéo peut peser plusieurs centaines de Mo : pas de chargement en mémoire)
app.post('/photos/upload', (req, res) => {
  let tmp = null;
  const fail = (code, msg, e) => { if (e) console.error('[photos] ✘', e); if (tmp) { fs.unlink(tmp, () => {}); tmp = null; } if (!res.headersSent) res.status(code).json({ error: msg }); };
  try {
    const { full, rel } = photosDir(req.query.path);
    fs.mkdirSync(full, { recursive: true });
    const m = MEDIA_RE.exec(String(req.query.name || ''));
    const ext = (m ? m[1] : (/^video\//i.test(req.headers['content-type'] || '') ? 'mp4' : 'jpg')).toLowerCase().replace('jpeg', 'jpg');
    const kind = VIDEO_RE.test('.' + ext) ? 'Video' : 'Photo';
    const d = new Date(), p2 = (n) => String(n).padStart(2, '0');
    const stamp = d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + '_' + p2(d.getHours()) + p2(d.getMinutes()) + p2(d.getSeconds());
    const label = cleanName(req.query.label);
    const base = kind + '_' + stamp + (label ? '_' + label : '');
    let file = base + '.' + ext, n = 2;
    while (fs.existsSync(path.join(full, file))) file = base + '_' + n++ + '.' + ext;
    tmp = path.join(full, '.' + file + '.part');
    const out = fs.createWriteStream(tmp);
    let size = 0;
    req.on('data', (c) => { size += c.length; });
    req.on('aborted', () => { out.destroy(); fail(499, 'Envoi interrompu.'); });
    out.on('error', (e) => fail(500, 'Enregistrement impossible : ' + e.message, e));
    out.on('finish', () => {
      if (!size) return fail(400, 'Fichier vide.');
      try { fs.renameSync(tmp, path.join(full, file)); tmp = null; } catch (e) { return fail(500, 'Enregistrement impossible : ' + e.message, e); }
      console.log('[photos] ✔ ' + (rel || '(racine)') + '/' + file + ' (' + Math.round(size / 1024) + ' Ko)');
      res.json({ ok: true, path: rel, file });
    });
    req.pipe(out);
  } catch (e) {
    fail(500, 'Enregistrement impossible : ' + e.message, e);
  }
});

app.listen(PORT, () => {
  console.log(`Serveur WhatsApp Atelier CSB démarré sur le port ${PORT}.`);
});
