// Version anglaise et post LinkedIn des articles, rangés par slug.
// Un article absent de cette liste garde son affichage habituel.
export type ArticleTranslation = {
  category: string;
  date: string;
  readTime: string;
  title: string;
  authorRole?: string;
  excerpt: string;
  content: string[];
};

export type ArticleExtras = {
  en?: ArticleTranslation;
  linkedin?: { fr: string; en?: string };
  // PDF rangés dans public/articles, chargés seulement quand on clique.
  pdf?: { fr?: string; en?: string };
};

const pexels = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

export const articleExtras: Record<string, ArticleExtras> = {
  "lia-en-wolof-et-en-pulaar-comment-elle-peut-nous-profiter": {
    "pdf": {
      "fr": "/articles/lia-en-wolof-et-en-pulaar-comment-elle-peut-nous-profiter.pdf",
      "en": "/articles/lia-en-wolof-et-en-pulaar-comment-elle-peut-nous-profiter-en.pdf"
    },
    "linkedin": {
      "fr": "Mame Diarra a soixante ans. Elle parle un wolof magnifique, mais elle attend son petit-fils pour comprendre une ordonnance.\n\nEt si son téléphone lui répondait en wolof ?\n\nAu Sénégal, ce n'est plus un rêve lointain. Kiriku, une IA développée chez nous, écoute et parle en wolof, en pulaar et en sérère. Elle est ouverte à tous ceux qui veulent créer.\n\nEn octobre 2026, un concours a récompensé trois outils vocaux :\n\n1. TekTalma, pour trouver son chemin dans les transports.\n2. Tewlu Kaddu, pour que les petits commerçants suivent leurs ventes et leurs crédits.\n3. Sunuchat, un assistant santé sur WhatsApp, en wolof ou en pulaar.\n\nSanté, école, commerce, agriculture : une IA qui parle nos langues peut ouvrir le numérique à ceux qui sont restés à la porte.\n\nIl reste du travail. Un prototype n'est pas encore un service, une IA peut se tromper, et nos voix sont des données à protéger.\n\nMais je crois à une chose : la langue de nos grands-mères peut devenir la langue de nos innovations.\n\nEt vous, quel service aimeriez-vous utiliser dans votre langue ?\n\n#Sénégal #Wolof #Pulaar #IntelligenceArtificielle #Innovation #IBMS",
      "en": "Mame Diarra is sixty. She speaks beautiful Wolof, but she waits for her grandson to understand a prescription.\n\nWhat if her phone answered her in Wolof?\n\nIn Senegal, it is no longer a distant dream. Kiriku, an AI developed here, listens and speaks in Wolof, Pulaar and Serer. It is open to anyone who wants to build.\n\nIn October 2026, a competition rewarded three voice tools:\n\n1. TekTalma, to find your way on public transport.\n2. Tewlu Kaddu, to help small traders follow their sales and credit.\n3. Sunuchat, a health assistant on WhatsApp, in Wolof or Pulaar.\n\nHealth, school, trade, farming: an AI that speaks our languages can open the digital world to those left at the door.\n\nThere is work left. A prototype is not yet a service, an AI can be wrong, and our voices are data to protect.\n\nBut I believe one thing: our grandmothers' language can become the language of our innovations.\n\nWhat service would you like to use in your language?\n\n#Senegal #Wolof #Pulaar #ArtificialIntelligence #Innovation #IBMS"
    },
    "en": {
      "category": "Artificial intelligence",
      "date": "2 Jan 2027",
      "readTime": "6 min",
      "title": "AI in Wolof and Pulaar: how it can benefit us",
      "authorRole": "CEO, IBMS",
      "excerpt": "Health, school, trade, farming: what changes when technology finally speaks our languages.",
      "content": [
        "Mame Diarra is sixty. She speaks beautiful Wolof, but she does not read French. When she receives a prescription, she waits for her grandson to come home from school to understand it.",
        "She is not alone. In 2021, the national statistics agency counted nearly one person in two who could not read or write, and more than six in ten in rural areas. For them, voice is the simplest door into the digital world.",
        "Now imagine that she asks her phone, in Wolof, and that the phone answers in Wolof. It is no longer a distant dream. In Senegal, teams are already working on it.",
        "> A technology that does not speak your language leaves you at the door.",
        "## Kiriku, an AI born in Senegal",
        "Remember this name: Kiriku. It is a family of AI models developed in Senegal by AI Hub Senegal, with the ministry in charge of digital affairs and the French Embassy. Linguists from the Centre for Applied Linguistics in Dakar worked on it.",
        "Kiriku has two talents. The first is listening: it turns what you say in Wolof, Pulaar or Serer into text. The second is speaking: it reads a text aloud in these languages.",
        "Training it took 210 hours of speech. Part of it comes from Kallaama, a project in which the École polytechnique de Thiès took part: farmers recorded in Kaolack, Louga, Matam, Podor, Saint-Louis or Tambacounda. If Kiriku understands Pulaar, it is also thanks to them.",
        "Most important of all: Kiriku is open. A student in Thiès or a startup in Dakar can download it and build their own tool on top of it. In October 2026, a competition proved it: 74 applications, 15 teams selected and three projects rewarded.",
        "It is not perfect. In August, the model dedicated to Wolof still got about one word in five wrong. It is a solid start, not an end.",
        "> We are no longer only customers of AI. We are beginning to make it.",
        "## For our health",
        "Third prize in the competition went to Sunuchat. It is a WhatsApp assistant that answers by voice, in Wolof or Pulaar, using official sources. It helps people read a prescription, sends reminders and tells them which pharmacy is on duty.",
        "For a pregnant woman in a village in the Fouta, in northern Senegal, hearing the date of her next visit in Pulaar can change everything.",
        "Think of the hospital too. A patient who speaks only Pulaar arrives in front of a nurse who speaks Wolof. A tool that translates speech can help them understand each other from the reception desk.",
        "![A health worker takes a woman's blood pressure](https://images.pexels.com/photos/8248293/pexels-photo-8248293.jpeg?auto=compress&cs=tinysrgb&w=1200)",
        "A word of caution: an AI can be wrong. It informs, it reminds, it guides. It does not replace the nurse or the doctor.",
        "## For our education",
        "A child learns better when they understand what they are told. Senegalese schools have started down this path: more than 640,000 pupils in the first two years of primary school have textbooks in national languages. Those in charge of the programme speak of encouraging results in reading and mathematics. They also say that textbooks and training are still lacking.",
        "![A teacher at the blackboard in a classroom](https://images.pexels.com/photos/35610368/pexels-photo-35610368.jpeg?auto=compress&cs=tinysrgb&w=1200)",
        "The words of science are arriving too. In Dakar, the Sentermino platform gathers terms from mathematics, physics, chemistry and life sciences in Wolof, Pulaar and Serer. A teacher can finally name things in the language of their pupils.",
        "AI can help where resources are short: preparing an exercise in Pulaar, reading a story aloud, explaining an arithmetic lesson again as many times as needed. The teacher stays in charge, and saves time.",
        "> Understand in your own language, then open up to others.",
        "## For our trade",
        "Ibou runs a shop in Thiès. He counts fast, but he does not write down his credit sales. Second prize, Tewlu Kaddu, is made for traders like him: it records sales, credit and stock, and asks for confirmation before each operation.",
        "In the evening, Ibou can say: \"Fatou took two kilos of sugar on credit.\" At the end of the month, he knows who owes him what. He avoids arguments, and he has figures to show when he applies for a loan.",
        "First prize, TekTalma, helps people get around. You ask for directions by voice, and it gives you the line, the stop and the journey time.",
        "Companies are already paying for this know-how. The startup Andakia, with its Wolof-speaking assistant AWA, transcribes and analyses thousands of hours of recordings for its clients.",
        "## For our economy",
        "More than one person in two works, directly or indirectly, around agriculture. That is where voice can weigh heavily.",
        "Samba grows onions near Podor. If he receives the weather and advice about the disease affecting his plants, by voice and in Pulaar, he can act the same day and save part of his harvest.",
        "![A smiling farmer among his plants](https://images.pexels.com/photos/34705724/pexels-photo-34705724.jpeg?auto=compress&cs=tinysrgb&w=1200)",
        "At the end of October, Senegal and the Gates Foundation also launched a partnership on AI. The first trials announced concern agriculture, health and education.",
        "And it creates jobs: people to record and transcribe voices, correct texts, build applications and train traders. During the Youth Olympic Games, young Senegalese already showed their talent with Coumba IA, an assistant that spoke Wolof and Pulaar among 80 languages.",
        "## What could go wrong",
        "A prototype is not yet a service. It has to be tested with real people, corrected, and given the means to last.",
        "There is also trust. A voice is personal data. Before you speak to a tool, ask yourself who keeps the recording, and why.",
        "Finally, our languages are not limited to Wolof. Pulaar, Serer, Jola, Mandinka and Soninke also need voices, texts and people who look after them.",
        "## And you, what can you do?",
        "1. Try it: ask a question in Wolof or Pulaar to an assistant such as ChatGPT, Gemini or Claude. Note what it understands and what it misses.",
        "2. Learn to write your language well. People who can write Wolof and Pulaar will be valuable for correcting and training these tools.",
        "3. Look for a problem near you: a queue, a credit notebook, a leaflet that nobody reads. That is where a good project begins.",
        "> Your grandmother's language can become the language of your innovation.",
        "And if you want to learn to create this kind of tool, the next IBMS intake is on 18 January, in Dakar, in Thiès and online.",
        "And you, what service would you like to use in your language?",
        "Sources: OSIRIS, 19 August 2026 (Kiriku models) and 16 October 2026 (projects rewarded); Dakaractu, 16 October 2026 (voice data and competition); Gauthier, Ndiaye and Guissé, 2024 (Kallaama, ANSD figures and share of agriculture); APAnews, 2026 (pupils and textbooks); AllAfrica, 13 December 2026 (bilingual schooling), 17 September 2025 (Sentermino), 30 October 2026 (Gates Foundation) and 16 November 2026 (Coumba IA); OSIRIS, 1 July 2025 (AWA). Mame Diarra, Ibou, Fatou and Samba are imagined characters. Photos: Pexels."
      ]
    }
  },
  'ce-que-2026-nous-apprend-pour-mieux-se-comporter-en-2027': {
    pdf: {
      fr: '/articles/ibms-lecons-2026.pdf',
      en: '/articles/ibms-lessons-2026-en.pdf',
    },
    linkedin: {
      fr: `En Afrique francophone, ce qui freine le plus les entreprises face à l'IA, ce n'est pas le prix. C'est le manque de compétences.

C'est ce que montre une enquête menée auprès de 4 398 entreprises dans 20 pays, dont le Sénégal. Environ une sur trois utilise déjà l'IA.

Pour bien commencer 2027, je retiens trois leçons de 2026 :

1. Apprendre avant d'en avoir besoin. Une vraie compétence, trente minutes par jour, et un projet pour la montrer.

2. Noter avant de décider. Une vendeuse de jus qui écrit ses ventes chaque soir sait, au bout d'un mois, quoi acheter et quoi arrêter.

3. Protéger les siens. Un faux SMS qui vide la tontine d'une tante fait moins de bruit qu'une attaque contre une administration. C'est pourtant le même problème.

Trois décisions à prendre dès janvier : choisir une compétence, noter une chose chaque soir, et activer la double vérification sur WhatsApp, puis aider un parent à le faire.

Celui qui commence en janvier aura déjà un mois d'avance en février.

Bonne année 2027 ! Et vous, qu'est-ce que 2026 vous a appris ?

#Sénégal #IntelligenceArtificielle #Compétences #Cybersécurité #IBMS`,
      en: `In French-speaking Africa, the biggest thing keeping businesses away from AI is not the price. It is the lack of skills.

That is what a survey of 4,398 businesses in 20 countries, including Senegal, shows. About one in three already uses AI.

To start 2027 well, I am keeping three lessons from 2026:

1. Learn before you need it. One real skill, thirty minutes a day, and a project to show it.

2. Write it down before you decide. A juice seller who notes her sales every evening knows, after a month, what to buy and what to stop.

3. Protect your people. A fake text message that empties an aunt's savings circle makes less noise than an attack on a government office. Yet it is the same problem.

Three decisions for January: choose a skill, note one thing every evening, and turn on two-step verification on WhatsApp, then help a parent do the same.

Whoever starts in January will already be a month ahead in February.

Happy New Year 2027! What did 2026 teach you?

#Senegal #ArtificialIntelligence #Skills #Cybersecurity #IBMS`,
    },
    en: {
      category: 'Digital and society',
      date: '31 Dec 2026',
      readTime: '7 min',
      title: 'What 2026 teaches us about doing better in 2027: personal growth, business, society',
      authorRole: 'CEO, IBMS',
      excerpt: 'AI, cybersecurity, innovation: three lessons from the year, examples from home and a small dictionary to start well.',
      content: [
        'We have wished each other a happy new year. Now let\'s take five minutes to look at what 2026 taught us.',
        'Artificial intelligence became part of everyday work. Government services were attacked. Senegal bet on its own technologies. And human-shaped robots began to enter factories. None of this predicts the future. But all of it can help us decide better.',
        "> We don't choose what 2027 will bring. We choose how we prepare for it.",
        '## What 2026 showed us',
        'AI first. A survey questioned 4,398 businesses in 20 French-speaking African countries, including Senegal. About one in three uses AI. They use it mainly to sell and to communicate.',
        'And what holds the others back most is not the price. It is the lack of skills.',
        'Then security. In February, an attack hit the Direction de l\'automatisation des fichiers, the office that handles the State\'s identity files. The production of identity cards was suspended until April. In May, it was the public Treasury\'s turn. In August, members of parliament approved a law to protect the most sensitive systems.',
        'Finally, innovation. In October, a competition selected 15 teams out of 74 applications to create voice tools in Wolof, Pulaar and Serer. Technology is starting to speak like us.',
        '## Personal growth: learn before you need it',
        "Since skills are what is missing, that is where you can get ahead. You don't need to know everything. You need one skill, a real one, and a project to show it.",
        "Take an example. Moussa has just passed his baccalauréat. Every evening, he spends thirty minutes learning to build tables in a spreadsheet. In February, he offers to track the stock of his neighbourhood shop. He has no diploma in the field yet, but he already has something to show.",
        `![A young man working out a problem with his team, laptop in hand](${pexels(6490592)})`,
        'The tools come from all over the world: ChatGPT, Claude, Gemini, Canva, Google Sheets. The problems to solve are right here. That mix is your strength.',
        '> The tool comes from elsewhere. The idea can come from your neighbourhood.',
        '## Business: write it down, look, decide',
        'Data is information that is written down and easy to find again: a sale, a customer, a stock level, a late payment.',
        'Awa sells juice in Thiès. Every evening, she writes down four things: the date, the flavour, the quantity and the amount. After a month, she sees that bissap, the hibiscus juice, sells mostly on Fridays and that ginger is left over. She changes what she buys, and she throws less away.',
        `![A trader smiling behind her stall](${pexels(8637299)})`,
        'A dressmaker can ask an AI for three WhatsApp messages to announce her Korité designs, for the feast that ends Ramadan. She gives her prices and delivery times, corrects the text in her own words, then sends it.',
        "And this skill can be sold. You can keep a shop's sales table, prepare a monthly summary for a trader, or do a small neighbourhood study for someone who wants to open a business.",
        "Just one rule: you sell an analysis, never customers' names or numbers. In Senegal, the law protects personal data.",
        '> Without data, we guess. With four columns, we start to decide.',
        '## Society: protect your people',
        "When a big government office is attacked, everyone sees it. When your aunt loses the money of her tontine, her savings circle, because of a fake message, nobody talks about it. Yet it is the same problem.",
        'You receive this message: "Your account will be blocked, send us the code you received by text." It is a trap. Real customer service never asks for that code. Don\'t reply, and call the official number yourself.',
        `![A young man helping a woman use her phone](${pexels(8497851)})`,
        "Behaving better online also means checking before you share, asking before you post someone's photo, and taking the time to explain to those who know less.",
        'And tomorrow, imagine a shopkeeper who says in Wolof: "I sold three bags of rice", and the tool records the sale for him. Technology that speaks our languages can bring into the digital world those who were left at the door.',
        "And then there is Bouki. Thanks to AI, the hyena of Senegalese folk tales has become a TikTok star. In a boubou, as a policeman or fired on his first day at work, Bouki makes us laugh, often in Wolof.",
        '![Bouki in a white boubou, an AI-generated image seen on social media](/assets/images/bouki.jpg)',
        "For some children, this may also be their first encounter with AI. Do they know these images are made by a machine? What does it change in their minds, and in the way they live with others? We will soon devote a full article to Bouki and children, looking at psychology and sociology.",
        '## What to expect in 2027',
        'Here is our reading. These are assumptions, not certainties.',
        'There will be more AI, and more sorting. In the survey, 62% of the businesses that use it want to increase their spending. But the research firm Gartner expects more than 40% of AI agent projects to be abandoned by the end of 2027. A project without a clear need does not last.',
        'Attacks will also target the smallest. A shop or a school keeps names, numbers and payments. That is enough to interest a scammer.',
        'Tools will come closer to us. If the voice projects succeed, speaking to a digital service in your own language will become more common.',
        'And robots are arriving among us. More than five million robots already work in the world\'s factories. Human-shaped robots are starting to join them: one research firm expects 90,000 to be shipped in 2027, even though it has just lowered its figure.',
        'Perhaps one day we will pass them at work or in the street, like a new species among humans. The image makes us dream, and it is a little frightening. But a robot is still a machine: it is up to us to decide what we entrust to it.',
        'In Senegal, young people are already preparing. In 2026, a competition invited 10 to 18 year olds to build and program robots for food security. At its first World Robot Olympiad, in Singapore, Senegal came home with a bronze medal. And with us, through Force-n, young people have discovered robotics by doing.',
        'Imagine a small robot that measures soil moisture in a field in the Niayes, the market-gardening area along the coast, and turns on the water only when it is needed. You do not need a factory to start: an electronic board, a sensor, a motor and a little code are enough for a first project.',
        '> The robot of tomorrow can be born in a classroom in Thiès.',
        '## A small dictionary to start well',
        '1. AI: a program that writes, translates, sorts or creates images based on examples. You can have it prepare the description of a product you want to sell.',
        '2. Prompt: the instruction you give to an AI. "Write a 50-word ad for my bissap juice in Dakar."',
        '3. AI agent: an AI that carries out several tasks almost alone, such as sorting customer requests and preparing the replies.',
        '4. Data: information that is written down and easy to find again, such as the number of bags of rice sold on Monday.',
        '5. Phishing: a fake message that tries to steal a code or money, for example a text announcing a prize.',
        '6. Two-step verification: a second proof requested on top of the password, such as the WhatsApp PIN.',
        '7. Ransomware: software that locks your files and demands money. A school can no longer open its student lists.',
        '8. Backup: a copy of your files, kept somewhere else. Even a photographed sales notebook is a start.',
        '9. Robot: a machine that senses what is happening around it, decides using a program, then acts. It can water, sort or carry.',
        '## Three decisions to make in January',
        '1. Personal growth: choose one skill and give it thirty minutes a day.',
        '2. Business: write down just one thing every evening for a month, your sales or your spending.',
        '3. Society: turn on two-step verification on WhatsApp and on your email, then help a parent do it.',
        '> Whoever starts in January will already be a month ahead in February.',
        'And if you want to start with us, the next IBMS intake is on 18 January, in Dakar, in Thiès and online.',
        'Happy New Year 2027! And you, what did 2026 teach you?',
        'Sources: OSIRIS, 10 December 2026 (ITC and CPCCAF survey of small businesses in French-speaking Africa); OSIRIS, 23 August 2026 (attacks and digital security law); APS, republished by OSIRIS, 31 December 2026 (voice competition); APS, 15 October 2026, and TikTok (Bouki and AI); Propagated, December 2026 (Gartner forecast); Digital Business Africa, 2026 (robotics competition); Ndarinfo (World Robot Olympiad medal); Euronews, 29 September 2026 (robots in factories); eWeek, 23 December 2026, and TMC Insight, 26 December 2026 (human-shaped robots). Moussa, Awa and the dressmaker are imagined characters. Photos: Pexels.',
      ],
    },
  },
};
