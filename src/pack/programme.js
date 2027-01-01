// Affichage commun des cours gratuits : programme, modules, outils et examen final.
import { OUTILS } from './outils.js';

const INS = 'https://tally.so/r/Nq0240';
const WA = 'https://wa.me/221773962707?text=';

export const resume = (c) => `${c.m.length} modules, ${c.m.reduce((n, m) => n + m.l.length, 0)} leçons, des outils et un examen final`;

/** Affiche le cours `c` ; `ancre` choisit la vue : #module-2, #examen, ou l'ancre d'un outil. */
export function monterCours(app, k, c, ancre, D, save, aide) {
  const base = `/ressources-gratuites/${c.h}`;
  const outils = OUTILS[k] || [];
  const nb = c.x.length;
  const $ = (s) => app.querySelector(s);
  const vus = () => (Array.isArray(D['m_' + k]) ? D['m_' + k] : []);
  const versCours = `<a class="retour" href="${base}">Tout le programme</a>`;
  const tete = (retour, h1, p) => `<header class="top" style="--c:${c.c};--t:${c.t || '#fff'}"><div class="w">${retour}<h1>${h1}</h1><p>${p}</p></div></header>`;
  const suite = () => `<a class="go" href="${INS}" target="_blank" rel="noopener">M’inscrire à IBMS</a><a class="go v" href="${WA + encodeURIComponent(`Bonjour IBMS, j’ai suivi le cours gratuit « ${c.n} » et j’ai une question : `)}" target="_blank" rel="noopener">Poser une question sur WhatsApp</a>`;

  const quiz = (questions, fin) => {
    const zone = $('.qz');
    const rep = {};
    zone.insertAdjacentHTML('beforeend', questions.map((q, i) => `<div class="q"><h3>${q[0]}</h3>${q[1].map((a, j) => `<button class="a" data-mq="${i}" data-ma="${j}">${a}</button>`).join('')}<div role="status"></div></div>`).join(''));
    zone.addEventListener('click', (e) => {
      const b = e.target.closest('[data-mq]');
      if (!b) return;
      const i = +b.dataset.mq, j = +b.dataset.ma, q = questions[i];
      if (rep[i] != null) return;
      rep[i] = j;
      const bloc = b.closest('.q');
      bloc.querySelectorAll('.a').forEach((x, n) => { x.disabled = true; if (n === q[2]) x.classList.add('ok'); else if (n === j) x.classList.add('no'); });
      const w = bloc.lastElementChild;
      w.className = 'why';
      w.innerHTML = `<b>${j === q[2] ? 'Bravo.' : 'Pas tout à fait.'}</b> ${/^Modules? [\d et]+\.$/.test(q[3]) ? `C’est dans le ${q[3].toLowerCase()}` : q[3]}`;
      if (Object.keys(rep).length < questions.length) return;
      const d = document.createElement('div');
      d.className = 'res';
      d.setAttribute('role', 'status');
      d.innerHTML = fin(questions.filter((x, n) => rep[n] === x[2]).length);
      zone.append(d);
      d.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    });
  };

  const programme = () => {
    const v = vus().length, total = c.m.length;
    const prochain = c.m.findIndex((_, i) => !vus().includes(i));
    app.innerHTML = `${tete('<a class="retour" href="/ressources-gratuites">Tous les cours</a>', c.n, c.d)}
<div class="w"><section class="mk-av"><p><b>${v} module${v > 1 ? 's' : ''} terminé${v > 1 ? 's' : ''} sur ${total}</b></p><div class="mk-ba" role="img" aria-label="${v} sur ${total}"><i style="width:${v / total * 100}%"></i></div><a class="go" href="${base}${prochain < 0 ? '#examen' : `#module-${prochain + 1}`}">${prochain < 0 ? 'Passer l’examen final' : v ? `Continuer : module ${prochain + 1}` : 'Commencer le module 1'}</a></section>
<ol class="mk-li">${c.m.map((m, i) => `<li><a href="${base}#module-${i + 1}"><b class="mk-n">${i + 1}</b><span><strong>${m.n}</strong><em>${m.d}</em></span>${vus().includes(i) ? '<small>Terminé</small>' : ''}</a></li>`).join('')}</ol>
<div class="mk-x">${outils.map((o) => `<a href="${base}#${o.a}"><h2>${o.n}</h2><p>${o.d}</p></a>`).join('')}<a href="${base}#examen"><h2>L’examen final</h2><p>${D['f_' + k] != null ? `Ton meilleur score : ${D['f_' + k]} sur ${nb}. Refais-le.` : `${nb} questions sur tout le programme.`}</p></a></div>
<section class="plus"><h2>Tu veux pratiquer avec un formateur ?</h2><p>Notre module « ${c.f[0]} » : ${c.f[1]}</p>${suite()}</section></div>`;
  };

  const module = (i) => {
    const m = c.m[i];
    const apres = i + 1 < c.m.length ? `<a class="go" href="${base}#module-${i + 2}">Module ${i + 2} : ${c.m[i + 1].n}</a>` : `<a class="go" href="${base}#examen">Passer l’examen final</a>`;
    app.innerHTML = `${tete(versCours, `${i + 1}. ${m.n}`, m.d)}<div class="w"><div class="les">${m.l.map((x) => `<section><h2>${x[0]}</h2><p>${x[1]}</p>${x[2] ? `<p${x[2].startsWith('<kbd') ? '' : ' class="mk-ex"'}>${x[2]}</p>` : ''}</section>`).join('')}</div><section class="ex"><h2>À toi de jouer</h2><p>${m.e}</p></section><section class="qz"><h2>Vérifie</h2><p class="sm">Trois questions. La correction arrive tout de suite.</p></section></div>`;
    quiz(m.q, (s) => {
      if (!vus().includes(i)) { D['m_' + k] = [...vus(), i]; save(); }
      return `<h2>${s} sur ${m.q.length}</h2><p>${s === m.q.length ? 'Parfait, ce module est terminé.' : 'Module terminé. Relis les corrections avant de continuer.'}</p>${apres}<a class="go v" href="${base}">Tout le programme</a>`;
    });
  };

  const examen = () => {
    const bon = Math.ceil(nb * 0.8);
    app.innerHTML = `${tete(versCours, 'L’examen final', `${nb} questions sur tout le programme. À partir de ${bon} sur ${nb}, tu as de bonnes bases.`)}<div class="w"><section class="qz"></section></div>`;
    quiz(c.x, (s) => {
      D['f_' + k] = Math.max(D['f_' + k] || 0, s); save();
      return `<h2>${s} sur ${nb}</h2><p>${s >= bon ? 'Bravo, tu as de bonnes bases. Passe à la pratique.' : s >= nb / 2 ? 'C’est bien parti. Chaque correction indique le module à relire.' : 'Reprends les modules tranquillement, puis réessaie. C’est fait pour ça.'}</p><p><b>Pour aller plus loin :</b> notre module « ${c.f[0]} ». ${c.f[1]}</p>${suite()}<a class="go v" href="${base}">Tout le programme</a>`;
    });
  };

  const n = /^#module-(\d+)$/.exec(ancre || '');
  const outil = outils.find((o) => `#${o.a}` === ancre);
  if (n && c.m[n[1] - 1]) module(n[1] - 1);
  else if (ancre === '#examen') examen();
  else if (outil) {
    app.innerHTML = `${tete(versCours, outil.n, outil.p)}<div class="w">${outil.html(aide)}</div>`;
    outil.actif?.(app, aide);
  } else programme();
}
