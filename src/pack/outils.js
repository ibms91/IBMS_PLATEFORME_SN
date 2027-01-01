// Outils pratiques des cours gratuits. Rien n'est envoyé : tout se calcule dans le navigateur.
const F = (n) => Math.round(n).toLocaleString('fr-FR');
const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const champ = (id, label, val, num) => `<label for="${id}">${label}<input id="${id}" ${num ? 'type="number" inputmode="numeric" min="0"' : 'type="text" maxlength="120"'} value="${val}"></label>`;
const table = (titres, lignes) => `<table class="sh"><thead><tr>${titres.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${lignes.map((l) => `<tr>${l.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const copier = async (texte, ok) => {
  try { await navigator.clipboard.writeText(texte); ok.textContent = 'Copié.'; }
  catch { ok.textContent = 'Appuie longtemps sur le texte pour le copier.'; }
};

/** Un petit générateur : des champs, un texte qui se met à jour, un bouton pour copier. */
const generateur = (titre, champs) => `<section class="ex mk-ou" id="gen"><h2>${titre}</h2><div class="mk-ch">${champs.map((x) => champ(...x)).join('')}</div><p class="mk-t" id="g-r"></p><button class="go" id="g-c">Copier le texte</button><span class="mk-ok" role="status"></span></section>`;
const activer = (app, composer) => {
  const v = (id) => app.querySelector('#' + id).value.trim();
  const r = app.querySelector('#g-r'), ok = app.querySelector('#gen .mk-ok');
  const maj = () => { r.innerHTML = composer(v).filter(Boolean).map(esc).join('<br>'); ok.textContent = ''; };
  app.querySelector('#gen').addEventListener('input', maj);
  app.querySelector('#g-c').addEventListener('click', () => copier(r.innerText, ok));
  maj();
};

const METIERS = [
  ['Community manager', 'Anime les pages, répond aux gens et prépare le calendrier.', 'Pour toi si tu aimes écrire et discuter.'],
  ['Créateur de contenu', 'Filme, monte et écrit des vidéos et des visuels.', 'Pour toi si tu aimes filmer et raconter.'],
  ['Chargé de publicité en ligne', 'Règle les campagnes, suit le budget et teste.', 'Pour toi si tu aimes les chiffres.'],
  ['Spécialiste du référencement', 'Aide un site à apparaître dans Google.', 'Pour toi si tu es patient et curieux.'],
  ['Responsable e-commerce', 'Tient une boutique en ligne, des photos aux livraisons.', 'Pour toi si tu aimes vendre et organiser.'],
  ['Chef de projet digital', 'Coordonne l’équipe, le client et les délais.', 'Pour toi si tu aimes piloter.'],
];

const SEMAINE = [
  ['Lundi', 'Conseil', 'Une astuce liée à ton produit'],
  ['Mardi', 'Coulisses', 'Comment tu prépares une commande'],
  ['Mercredi', 'Question', 'Demande un avis à tes abonnés'],
  ['Jeudi', 'Preuve', 'Un avis client ou un avant et après'],
  ['Vendredi', 'Offre', 'Un produit, un prix, une action'],
  ['Samedi', 'Réponse', 'La question qu’on te pose le plus'],
  ['Dimanche', 'Bilan', 'Tu ne publies pas : tu notes tes chiffres'],
];

const RACCOURCIS = [['Ctrl C', 'Copier'], ['Ctrl X', 'Couper'], ['Ctrl V', 'Coller'], ['Ctrl Z', 'Annuler'], ['Ctrl Y', 'Rétablir'], ['Ctrl S', 'Enregistrer'], ['Ctrl P', 'Imprimer'], ['Ctrl F', 'Chercher un mot (dans Word et le navigateur)'], ['Ctrl A', 'Tout sélectionner'], ['Ctrl Entrée', 'Nouvelle page dans Word'], ['Alt Tab', 'Changer de fenêtre'], ['Windows L', 'Verrouiller l’écran']];

const FORMULES = [['=SOMME(D2:D50)', 'Additionner'], ['=MOYENNE(D2:D50)', 'Calculer la moyenne'], ['=MAX(D2:D50)', 'Trouver le plus grand'], ['=MIN(D2:D50)', 'Trouver le plus petit'], ['=NB(D2:D50)', 'Compter les nombres'], ['=SI(D2>10000;"Bien";"À revoir")', 'Décider'], ['=NB.SI(E2:E50;"Payé")', 'Compter sous condition'], ['=SOMME.SI(B2:B50;"Thiès";D2:D50)', 'Additionner sous condition'], ['=RECHERCHEV(A2;G2:H50;2;FAUX)', 'Retrouver une information'], ['=AUJOURDHUI()', 'Afficher la date du jour'], ['=ARRONDI(D2;0)', 'Arrondir'], ['=SUPPRESPACE(A2)', 'Enlever les espaces en trop']];

const REPONSES = [
  ['Prix', 'Bonjour ! Cet article est à [prix] F. C’est pour vous ou pour offrir ?'],
  ['Livraison', 'Nous livrons à [ville] sous [délai]. La livraison coûte [prix] F. Vous préférez ce soir ou demain matin ?'],
  ['Confirmation', 'Je résume : [produit], [prix] F, livraison à [adresse], paiement par [moyen]. Vous confirmez ?'],
  ['Absence', 'Merci pour votre message. Nous sommes fermés et nous vous répondons demain à partir de [heure].'],
  ['Relance', 'Bonjour [prénom], [produit] est de nouveau disponible. Je vous le garde jusqu’à demain ?'],
  ['Demande d’avis', 'Bonjour [prénom], tout va bien avec votre commande ? Si oui, un petit avis nous aiderait beaucoup.'],
];

/** Par cours : a ancre, n titre, d résumé, p introduction, html, actif. */
export const OUTILS = {
  mk: [
    { a: 'outils', n: 'La boîte à outils', d: 'Un calculateur de publicité, un modèle de texte et une semaine de publications.', p: 'Remplis avec tes propres chiffres et tes propres mots. Rien n’est envoyé.',
      html: () => `<section class="ex mk-ou" id="calc"><h2>Ma publicité me rapporte-t-elle ?</h2><div class="mk-ch">${champ('k-b', 'Budget dépensé (F)', 10000, 1)}${champ('k-m', 'Messages reçus', 25, 1)}${champ('k-v', 'Ventes', 5, 1)}${champ('k-g', 'Bénéfice par vente, sans la publicité (F)', 3000, 1)}</div><div class="mk-r" role="status"></div></section>${generateur('Mon texte de vente', [['t-s', 'Le souci du client', 'Pas le temps de cuisiner le soir ?'], ['t-o', 'Ce que tu proposes', 'des plats maison prêts en 10 minutes'], ['t-p', 'Une preuve vraie', 'livrés à Thiès le jour même'], ['t-a', 'Le mot à t’écrire', 'MENU']])}<section class="mk-ou mk-se"><h2>Une semaine de publications</h2><p class="sm">Garde ce rythme, et change seulement les sujets.</p>${table(['Jour', 'Type', 'Idée'], SEMAINE)}</section>`,
      actif: (app) => {
        const v = (id) => Math.max(0, +app.querySelector('#' + id).value || 0);
        const calcul = () => {
          const b = v('k-b'), m = v('k-m'), n = v('k-v'), net = n * v('k-g') - b, L = [];
          if (m) L.push(['Un message te coûte', `${F(b / m)} F`]);
          if (n) L.push(['Un client te coûte', `${F(b / n)} F`]);
          if (m && n <= m) L.push(['Messages qui deviennent des ventes', `${F(n / m * 100)} %`]);
          L.push([net >= 0 ? 'Il te reste' : 'Tu perds', `${F(Math.abs(net))} F`]);
          const avis = n > m ? 'Vérifie tes chiffres : tu as plus de ventes que de messages.' : !n ? 'Aucune vente : arrête cette annonce, et regarde d’abord ton offre et tes réponses.' : net > 0 ? 'Ta publicité rapporte. Augmente le budget petit à petit.' : net === 0 ? 'Tu ne gagnes rien et tu ne perds rien. Améliore l’annonce avant de continuer.' : 'Tu perds de l’argent. Arrête, puis change l’annonce ou l’offre.';
          app.querySelector('.mk-r').innerHTML = `<dl>${L.map((x) => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl><p><b>${avis}</b></p>`;
        };
        app.querySelector('#calc').addEventListener('input', calcul);
        calcul();
        activer(app, (t) => [t('t-s'), t('t-o') && `On te propose ${t('t-o')}${t('t-p') ? `, ${t('t-p')}` : ''}.`, t('t-a') && `Écris « ${t('t-a')} » sur WhatsApp pour commander.`]);
      } },
    { a: 'metiers', n: 'Les métiers', d: 'Six métiers du marketing digital, et celui qui te ressemble.', p: 'Tu peux travailler pour une entreprise, une agence, une ONG, ou à ton compte.',
      html: () => `<div class="les mk-me">${METIERS.map((x) => `<section><h2>${x[0]}</h2><p>${x[1]}</p><p><b>${x[2]}</b></p></section>`).join('')}</div><section class="ex"><h2>Comment commencer sans expérience</h2><p>Aide gratuitement un petit commerce pendant un mois. Note ses chiffres au début et à la fin. Ce vrai résultat, avec ses captures d’écran, sera ta meilleure ligne de CV.</p></section>` },
  ],
  ia: [
    { a: 'demande', n: 'Créer une bonne demande', d: 'Remplis quatre cases et copie ta demande dans ChatGPT, Gemini ou Claude.', p: 'Les quatre morceaux d’une bonne demande, à remplir avec ta situation.',
      html: () => generateur('Ma demande', [['t-q', 'Qui es-tu ?', 'vendeur de jus de bissap à Thiès'], ['t-v', 'Que veux-tu ?', 'trois messages WhatsApp courts'], ['t-p', 'Pour qui ?', 'des directrices d’école'], ['t-f', 'Sous quelle forme ?', 'ton poli, moins de 40 mots chacun']]) + '<section class="mk-se"></section>',
      actif: (app) => activer(app, (t) => [t('t-q') && `Je suis ${t('t-q')}.`, t('t-v') && `Je veux ${t('t-v')}${t('t-p') ? ` pour ${t('t-p')}` : ''}.`, t('t-f') && `Forme : ${t('t-f')}.`, 'Si une information te manque, pose-moi une question avant de répondre.']) },
    { a: 'jeu', n: 'Le jeu : vas-y ou attention ?', d: 'Huit situations : peux-tu confier ça à une IA ?', p: 'Réponds vite, puis lis pourquoi.',
      html: () => '<section class="gm" id="gvf" style="margin-top:36px"></section>', actif: (app, aide) => aide.jeu() },
  ],
  bur: [
    { a: 'raccourcis', n: 'Les raccourcis à garder', d: 'Douze raccourcis pour Word, le navigateur et Windows.', p: 'Apprends-en trois par semaine. Fais une capture d’écran pour les garder.',
      html: () => `<section class="mk-ou mk-se">${table(['Touches', 'Effet'], RACCOURCIS.map((x) => [`<kbd class="f">${x[0]}</kbd>`, x[1]]))}</section>` },
    { a: 'email', n: 'Écrire un e-mail', d: 'Remplis quatre cases et copie un e-mail prêt à envoyer.', p: 'Un modèle court et poli, pour une demande de stage, d’emploi ou de rendez-vous.',
      html: () => generateur('Mon e-mail', [['t-o', 'L’objet', 'Candidature au stage de comptable'], ['t-d', 'Ta demande', 'effectuer un stage de trois mois dans votre service comptable'], ['t-r', 'Ta meilleure raison', 'je maîtrise Excel et je termine ma licence en comptabilité'], ['t-n', 'Ton nom et ton numéro', 'Awa Diop, 77 000 00 00']]) + '<section class="mk-se"></section>',
      actif: (app) => activer(app, (t) => [t('t-o') && `Objet : ${t('t-o')}`, 'Madame, Monsieur,', t('t-d') && `Je souhaite ${t('t-d')}.`, t('t-r') && `Mon atout : ${t('t-r')}.`, 'Je reste disponible pour un échange. Merci pour votre attention.', t('t-n')]) },
  ],
  xl: [
    { a: 'tableau', n: 'Le tableau à essayer', d: 'Change les nombres et regarde les formules se calculer.', p: 'Change les nombres en jaune, comme dans Excel. Les résultats se calculent tout seuls.',
      html: (aide) => `<section class="ex mk-ou">${aide.feuille()}</section><section class="mk-se"></section>`, actif: (app, aide) => aide.calculer() },
    { a: 'formules', n: 'L’aide-mémoire', d: 'Douze formules à garder sous la main.', p: 'Écris-les telles quelles dans Excel en français, puis change les cases.',
      html: () => `<section class="mk-ou mk-se">${table(['Formule', 'À quoi elle sert'], FORMULES.map((x) => [`<span class="f">${esc(x[0])}</span>`, x[1]]))}</section>` },
  ],
  wa: [
    { a: 'reponses', n: 'Six réponses à copier', d: 'Prix, livraison, confirmation, absence, relance et avis.', p: 'Copie-les dans tes réponses rapides et remplace ce qui est entre crochets.',
      html: () => `<div class="mk-rep">${REPONSES.map((x) => `<section class="ex"><h2>${x[0]}</h2><p class="mk-t">${x[1]}</p><button class="go" data-copie>Copier</button><span class="mk-ok" role="status"></span></section>`).join('')}</div>`,
      actif: (app) => app.querySelectorAll('[data-copie]').forEach((b) => b.addEventListener('click', () => copier(b.previousElementSibling.innerText, b.nextElementSibling))) },
    { a: 'lien', n: 'Créer mon lien WhatsApp', d: 'Un lien pour que les clients t’écrivent en un geste.', p: 'Mets ce lien sur Facebook, Instagram, TikTok et ta carte de visite.',
      html: () => generateur('Mon lien', [['t-n', 'Ton numéro WhatsApp', '77 123 45 67'], ['t-m', 'Le message déjà écrit pour le client', 'Bonjour, je veux voir le catalogue']]) + '<section class="mk-se"></section>',
      actif: (app) => activer(app, (t) => {
        const n = t('t-n').replace(/\D/g, '').replace(/^00/, '');
        const num = n.length === 9 ? '221' + n : n;
        return [num.length >= 11 ? `https://wa.me/${num}${t('t-m') ? `?text=${encodeURIComponent(t('t-m'))}` : ''}` : 'Écris ton numéro en entier, par exemple 77 123 45 67.'];
      }) },
  ],
};
