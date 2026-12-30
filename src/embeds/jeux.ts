/* eslint-disable */
// @ts-nocheck
const E=[['mohamed','Mohamed Ndiaye','CEO d’IBMS','Qui dirige IBMS ?'],['abdou','Abdou Aziz Seck','Développeur full-stack et spécialiste en machine learning','Qui crée des applications complètes et fait apprendre les machines ?'],['justesse','Justesse Imelda Oyenga','Formatrice senior','Qui est formatrice senior ?'],['sidy','Sidy Wade','Coach-formateur et doctorant en IA','Qui prépare un doctorat en intelligence artificielle ?'],['salimata','Salimata Traoré','Développeuse','Qui est développeuse ?']];
const M=[['« J’aime les réseaux sociaux et je veux animer la page d’une marque. »',['Community manager','Excel avancé','Cybersécurité'],0,'Le community manager crée les contenus et répond aux clients.'],['« Mon patron me demande des tableaux de bord chaque lundi. »',['UX design','Excel avancé','Modélisation et animation 3D'],1,'Formules, graphiques et tableaux croisés : c’est le bon module.'],['« Je veux protéger les comptes et le réseau de mon entreprise. »',['Marketing digital','Bureautique','Cybersécurité'],2,'On y apprend à repérer une attaque et à réagir.'],['« Je dirige un service et je veux gagner du temps avec l’IA. »',['L’IA pour les hauts cadres et les dirigeants','Développeur Fullstack','Community manager'],0,'Quatre sessions de 3 heures, sur de vrais dossiers.'],['« J’ai une idée de commerce, mais je ne sais pas par où commencer. »',['Data Analyst','Entreprendre avec l’IA','Cybersécurité'],1,'Étude du marché, offre, prix et communication.']];
const $ = (r,s)=>r.querySelector(s),mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const game=(root,box,qs,opts,good,txt,end)=>{let i=0,s=0,L=[];const P=$(root,'.pts'),Q=$(root,'.qs'),B=$(root,box),R=$(root,'.fb');
const show=()=>{const q=L[i];P.textContent=`Question ${i+1} sur ${L.length}. Score : ${s}`;Q.textContent=q[qs];R.innerHTML='';B.innerHTML=opts(q);[...B.children].forEach(b=>b.onclick=()=>{const ok=b.dataset.v===String(good(q));if(ok)s++;[...B.children].forEach(x=>{x.disabled=true;if(x.dataset.v===String(good(q)))x.classList.add('ok');else if(x===b)x.classList.add('no')});P.textContent=`Question ${i+1} sur ${L.length}. Score : ${s}`;R.innerHTML=`<p>${ok?'Bravo !':'Presque.'} ${txt(q)}</p><button class="go">${i+1<L.length?'Suivant':'Voir mon score'}</button>`;$(R,'button').onclick=()=>{i++;i<L.length?show():done()}})};
const done=()=>{P.textContent='';Q.textContent=`Ton score : ${s} sur ${L.length}`;B.innerHTML='';R.innerHTML=`<p>${end(s)}</p><button class="go">Rejouer</button>`;$(R,'button').onclick=go};
const go=()=>{i=0;s=0;L=mix(qs===3?E:M);show()};go()};

export function initJeuModules(root: ShadowRoot) {
game(root.getElementById('gm'),'.ch',0,q=>q[1].map((a,j)=>`<button data-v="${j}">${a}</button>`).join(''),q=>q[2],q=>q[3],s=>s===5?'Tu connais nos modules par cœur. Et toi, lequel est fait pour toi ?':'Regarde nos modules : l’un d’eux est peut-être fait pour toi.');
}

export function initJeuEquipe(root: ShadowRoot) {
game(root.getElementById('ge'),'.fa',3,()=>mix(E).map(e=>`<button data-v="${e[0]}"><img src="/assets/images/equipe/${e[0]}-2027.jpg" alt=""><span>${e[1]}</span></button>`).join(''),q=>q[0],q=>`${q[1]} : ${q[2]}.`,s=>s===5?'Tu connais toute l’équipe. Viens nous voir !':'Maintenant, tu nous connais un peu mieux. Viens nous voir !');
}
