/* eslint-disable */
// @ts-nocheck
export function initModuleIA(root: ShadowRoot) {
const z=root.getElementById('dz'),A={},esc=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const X={'Commerce et vente':'répondre aux clients, suivre le stock, préparer des promotions','Santé':'rédiger des protocoles et des plannings, sans données de patients','Administration publique':'résumer des dossiers, écrire des courriers, préparer des notes','Banque et assurance':'préparer des rapports, relire des procédures','Éducation et formation':'préparer des cours, des exercices et des évaluations','Agriculture et agro-industrie':'suivre les coûts, préparer un dossier de financement','BTP et industrie':'comparer des devis, suivre un chantier, écrire des rapports','Transport et logistique':'organiser les tournées, suivre les livraisons','ONG et projets':'écrire un rapport de projet, répondre à un appel à projets','Services et conseil':'préparer des offres, des comptes rendus et des présentations'};
const S=[['Votre secteur d’activité',[['secteur','r','',[...Object.keys(X),'Autre'],1],['poste','r','Votre poste',['Chef d’entreprise','Directeur','Haut cadre','Autre'],1]]],
['Votre problème actuel',[['temps','c','Qu’est-ce qui vous prend trop de temps ?',['Rapports et courriers','Réunions','Tableaux et chiffres','Relances et clients','Recrutement','Communication','Classement et dossiers'],1],['probleme','a','Expliquez-nous avec vos mots','Ex. : nos rapports sont toujours en retard',0]]],
['Vos attentes',[['attente','c','Qu’est-ce qui doit changer après la formation ?',['Gagner du temps','Automatiser des tâches','Mieux décider','Protéger nos données','Vendre plus'],1],['lieu','r','Où voulez-vous vous former ?',['Thiès','Dakar','En ligne'],1],['nom','t','Votre nom et votre entreprise','Awa Ndiaye, Entreprise Teranga',1]]]];
let i=0;
const fld=([k,t,l,o,q])=>{const v=A[k]||'',L=l?`<span class="lb" id="l_${k}">${l}${q?'':' (facultatif)'}</span>`:'';
if(t==='t')return `<label class="lb" for="f_${k}">${l}</label><input type="text" id="f_${k}" name="${k}" maxlength="120" placeholder="${o}" value="${esc(v)}">`;
if(t==='a')return `<label class="lb" for="f_${k}">${l}${q?'':' (facultatif)'}</label><textarea id="f_${k}" name="${k}" maxlength="500" placeholder="${o}">${esc(v)}</textarea>`;
return `${L}<div class="op" role="group" ${l?`aria-labelledby="l_${k}"`:''}>${o.map(x=>`<label><input type="${t==='r'?'radio':'checkbox'}" name="${k}" value="${x}" ${[].concat(v).includes(x)?'checked':''}><span>${x}</span></label>`).join('')}</div>`};
const save=()=>{S[i][1].forEach(([k,t])=>{const e=[...z.querySelectorAll(`[name=${k}]`)];A[k]=t==='c'?e.filter(x=>x.checked).map(x=>x.value):t==='r'?(e.find(x=>x.checked)||{}).value||'':e[0].value.trim()})};
const show=f=>{z.innerHTML=`<form novalidate><div class="bar"><i style="width:${(i+1)/S.length*100}%"></i></div><p class="n">Étape ${i+1} sur ${S.length}</p><fieldset><legend tabindex="-1">${S[i][0]}</legend>${S[i][1].map(fld).join('')}</fieldset><p class="er" role="alert"></p><div class="nv"><button class="go" type="submit">${i<S.length-1?'Continuer':'Voir mon point de départ'}</button>${i?'<button class="bk" type="button">Retour</button>':''}</div></form>`;
if(f)z.querySelector('legend').focus();const F=z.querySelector('form');F.oninput=()=>{z.querySelector('.er').textContent=''};F.onsubmit=e=>{e.preventDefault();save();if(S[i][1].some(([k,,,,q])=>q&&!A[k].length)){z.querySelector('.er').textContent='Il manque une réponse sur cette page.';return}i<S.length-1?(i++,show(1)):end()};const b=z.querySelector('.bk');if(b)b.onclick=()=>{save();i--;show(1)}};
const end=()=>{const R=[],has=x=>A.attente.includes(x);
if(X[A.secteur])R.push(`<b>Dans votre secteur :</b> ${X[A.secteur]}.`);
R.push(`<b>Vos problèmes à régler :</b> ${A.temps.map(x=>x.toLowerCase()).join(', ')}.`);
const p=[];if(has('Gagner du temps')||has('Vendre plus'))p.push('la session 2, sur le travail de chaque jour');if(has('Automatiser des tâches'))p.push('la session 3, avec une tâche de votre entreprise');if(has('Mieux décider')||has('Protéger nos données'))p.push('la session 4, sur vos données et vos décisions');
R.push(`<b>Le plus important pour vous :</b> ${p.join(' ; ')}.`);
R.push('<b>Votre formation :</b> 12 heures, 4 sessions de 3 heures, 149 000 F.');
const m=['Bonjour IBMS, voici mon diagnostic IA.','Nom : '+A.nom,'Poste : '+A.poste,'Secteur : '+A.secteur,'Problème actuel : '+A.temps.join(', '),A.probleme&&'En détail : '+A.probleme,'Attentes : '+A.attente.join(', '),'Lieu : '+A.lieu].filter(Boolean).join('\n');
z.innerHTML=`<div class="res"><h3 tabindex="-1">Votre point de départ</h3><ul>${R.map(x=>`<li>${x}</li>`).join('')}</ul><p style="font-size:15px;color:var(--g)">WhatsApp s’ouvre avec vos réponses déjà écrites. Rien ne part tant que vous n’appuyez pas sur envoyer.</p><div class="nv"><a class="go" target="_blank" rel="noopener" href="https://wa.me/221773962707?text=${encodeURIComponent(m)}">Envoyer à IBMS</a><button class="bk" type="button">Modifier</button></div></div>`;
z.querySelector('h3').focus();z.querySelector('.bk').onclick=()=>{i=0;show(1)}};
show()}
