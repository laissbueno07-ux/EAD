const express = require('express');
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const db = new Database('ead.db');
db.exec(`
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT, email TEXT UNIQUE, hash TEXT);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, user_id INTEGER);
CREATE TABLE IF NOT EXISTS levels(id INTEGER PRIMARY KEY, title TEXT, description TEXT);
CREATE TABLE IF NOT EXISTS lessons(id INTEGER PRIMARY KEY, level_id INTEGER, title TEXT, content TEXT);
CREATE TABLE IF NOT EXISTS exercises(id INTEGER PRIMARY KEY, level_id INTEGER, question TEXT, options TEXT, answer INTEGER);
CREATE TABLE IF NOT EXISTS done(user_id INTEGER, lesson_id INTEGER, PRIMARY KEY(user_id, lesson_id));
CREATE TABLE IF NOT EXISTS results(user_id INTEGER, exercise_id INTEGER, correct INTEGER, PRIMARY KEY(user_id, exercise_id));
`);

// ---------- Conteúdo inicial (10 níveis, em content.js) ----------
const D = require('./content');
if (db.prepare('SELECT COUNT(*) c FROM levels').get().c !== D.length) {
  // recarrega o conteúdo (mantém os usuários cadastrados)
  db.exec('DELETE FROM levels; DELETE FROM lessons; DELETE FROM exercises; DELETE FROM done; DELETE FROM results;');
  const L = db.prepare('INSERT INTO levels(id,title,description) VALUES(?,?,?)');
  const A = db.prepare('INSERT INTO lessons(level_id,title,content) VALUES(?,?,?)');
  const E = db.prepare('INSERT INTO exercises(level_id,question,options,answer) VALUES(?,?,?,?)');
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const rows = s => s.split(';').map(p => p.split('='));
  D.forEach(([title, desc, lessons, qs], i) => {
    L.run(i + 1, title, desc);
    lessons.forEach(([t, intro, vocab, ex]) => A.run(i + 1, t,
      `<p>${intro}</p><h4>📝 Vocabulário</h4><table>${rows(vocab).map(([a, b]) => `<tr><td><b>${a}</b></td><td>${b}</td></tr>`).join('')}</table>` +
      `<h4>💬 Exemplos</h4><ul>${rows(ex).map(([a, b]) => `<li><b>${a}</b><br><small>${b}</small></li>`).join('')}</ul>`));
    qs.trim().split('\n').forEach(line => {
      const [q, right, ...wrong] = line.split('|');
      const o = shuffle([right, ...wrong]);
      E.run(i + 1, q, JSON.stringify(o), o.indexOf(right));
    });
  });
}

// ---------- API ----------
const app = express();
app.use(express.json());
app.use(express.static('public'));

const newSession = uid => {
  const t = crypto.randomBytes(24).toString('hex');
  db.prepare('INSERT INTO sessions VALUES(?,?)').run(t, uid);
  return t;
};
const auth = (req, res, next) => {
  const t = (req.headers.authorization || '').slice(7);
  const s = db.prepare('SELECT user_id FROM sessions WHERE token=?').get(t);
  if (!s) return res.status(401).json({ error: 'Faça login para continuar' });
  req.uid = s.user_id;
  next();
};

app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6)
    return res.status(400).json({ error: 'Preencha todos os campos (senha com no mínimo 6 caracteres)' });
  try {
    const r = db.prepare('INSERT INTO users(name,email,hash) VALUES(?,?,?)')
      .run(name.trim(), email.trim().toLowerCase(), bcrypt.hashSync(password, 10));
    res.json({ token: newSession(r.lastInsertRowid), name: name.trim() });
  } catch {
    res.status(400).json({ error: 'Este e-mail já está cadastrado' });
  }
});

app.post('/api/login', (req, res) => {
  const u = db.prepare('SELECT * FROM users WHERE email=?').get((req.body.email || '').trim().toLowerCase());
  if (!u || !bcrypt.compareSync(req.body.password || '', u.hash))
    return res.status(400).json({ error: 'E-mail ou senha incorretos' });
  res.json({ token: newSession(u.id), name: u.name });
});

app.get('/api/levels', auth, (req, res) => {
  res.json(db.prepare(`SELECT l.*,
    (SELECT COUNT(*) FROM lessons WHERE level_id=l.id) lessons,
    (SELECT COUNT(*) FROM done d JOIN lessons x ON x.id=d.lesson_id WHERE x.level_id=l.id AND d.user_id=?) done,
    (SELECT COUNT(*) FROM exercises WHERE level_id=l.id) ex,
    (SELECT COUNT(*) FROM results r JOIN exercises e ON e.id=r.exercise_id WHERE e.level_id=l.id AND r.user_id=? AND r.correct=1) hits
    FROM levels l`).all(req.uid, req.uid));
});

app.get('/api/levels/:id/lessons', auth, (req, res) => {
  res.json(db.prepare(`SELECT id,title,
    EXISTS(SELECT 1 FROM done WHERE user_id=? AND lesson_id=lessons.id) done
    FROM lessons WHERE level_id=?`).all(req.uid, req.params.id));
});

app.get('/api/lessons/:id', auth, (req, res) => {
  const l = db.prepare('SELECT * FROM lessons WHERE id=?').get(req.params.id);
  l ? res.json(l) : res.status(404).json({ error: 'Aula não encontrada' });
});

app.post('/api/lessons/:id/complete', auth, (req, res) => {
  db.prepare('INSERT OR IGNORE INTO done VALUES(?,?)').run(req.uid, req.params.id);
  res.json({ ok: true });
});

app.get('/api/levels/:id/exercises', auth, (req, res) => {
  res.json(db.prepare('SELECT id,question,options FROM exercises WHERE level_id=?').all(req.params.id)
    .map(e => ({ ...e, options: JSON.parse(e.options) })));
});

app.post('/api/exercises/:id/answer', auth, (req, res) => {
  const e = db.prepare('SELECT answer FROM exercises WHERE id=?').get(req.params.id);
  if (!e) return res.status(404).json({ error: 'Exercício não encontrado' });
  const correct = req.body.choice === e.answer;
  db.prepare('INSERT OR REPLACE INTO results VALUES(?,?,?)').run(req.uid, req.params.id, correct ? 1 : 0);
  res.json({ correct, answer: e.answer });
});

app.listen(3000, () => console.log('Plataforma rodando em http://localhost:3000'));
