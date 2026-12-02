# h4md1.fr v2 — proposition à valider

Branche `v2-rebranding` (worktree `~/git/killerwolf.github.io-v2`), partie de `main`. Rien n'est poussé ni publié.
Depuis la v2b, le site existe en anglais (`/`) et en français (`/fr/`), voir §10. `npm run build` passe.

## 1. Résumé

La v2 garde le style « papier découpé sur tapis de coupe vert ». Elle corrige la composition, la densité et le contenu.
- La demande (stage de 6 mois, mars–sept. 2027) est visible dès le premier écran.
- Il n'y a plus qu'un bouton jaune par écran.
- La page est plus courte : de 9 278 à 8 239 px sur ordinateur, de 13 621 à 11 890 px sur mobile.
- Les projets sont à jour : mcp-profiler-bundle est présenté honnêtement comme remplacé, et trois projets publics sont ajoutés.

## 2. Ce qui change, section par section

| Section | Avant | v2 | Pourquoi |
|---|---|---|---|
| Tokens | `tokens.css` sans les 3 derniers tokens du design system | `shadow-info`, `claude-orange` et `--font-sans` ajoutés, en-tête « Hamdi Personal Branding » | Aligner sur `tokens.json` du design system (`cut-paper.css` était déjà identique au `bundle.css` du design system) |
| Barre de navigation | Liens seuls, bouton CV jaune ; sur mobile les liens étaient coupés (« WOR… ») | Nom « HAMDI LAADHARI » sur une bande de papier, liens, bouton CV en papier ; sur mobile, le nom et le CV seulement | Le design system demande le nom en `display` sur papier, faute de logo, et un seul bouton jaune par vue |
| Hero | La demande de stage n'apparaissait qu'en bas de page ; deux boutons CV dans le même écran (barre et hero) | Phrase d'accroche gardée, suivie de deux bandes « OPEN TO A 6-MONTH INTERNSHIP · MAR–SEP 2027 » et « PARIS, EUROPE OR REMOTE » ; boutons « Let's connect » (jaune) et vidéo ; le CV reste dans la barre | Un recruteur voyait la demande seulement à 9 000 px, dans Contact |
| Story | Carte du chapitre 1 de ~85 caractères de large | Cartes limitées à 66 caractères, chapitre 1 en deux paragraphes, texte inchangé | Règle du design system : 60–70 caractères |
| What I bring | Bande « TECH DEPTH × BUSINESS SENSE » sous la liste, moitié droite vide | Deux bandes encre « TECH DEPTH × » et « BUSINESS SENSE » à droite sur grand écran, chacune sur une ligne | Remplir le tapis, effet collage |
| GenAI work | Grille de 4 cartes identiques, 4 étiquettes « LIVE » jaunes | Collage : mcp-profiler-bundle en grande carte (« SHIPPED 2025 · 5.7K INSTALLS »), invoice et skills décalés, « Currently building » dans la colonne libre ; étiquettes en encre | Mettre en avant le chiffre approuvé ; « collage, pas grille » ; le jaune est réservé à l'action principale |
| Side projects | 3 boutons jaunes « Landing page » ; pastilles d'outils qui ressemblaient à des boutons | Boutons en encre ; une ligne « Built with Claude Code · GitHub Copilot » ; titres en majuscules ; 3 projets ajoutés en bandes compactes (« More on the table ») | Un seul jaune par vue, `display` toujours en majuscules, ajouter les projets sans allonger la page |
| Video | Moitié droite presque vide | Le photographe (variante « off duty » du design system) est posé en bas de la section avec la phrase « Runner, boulderer, and a freelance video and photo maker… », déplacée depuis Contact | Le design system prévoit les variantes hors travail pour les sections perso ; cette phrase parle de vidéo et de photo |
| Skills | 6 groupes de grandes notes : ~2 000 px sur ordinateur, ~3 000 px sur mobile ; « MCP » en double | Notes seulement pour GenAI & ML et Agentic coding ; Production, Shipping, Business et Languages sur des cartes en mono ; doublon retiré | Une section d'environ un écran |
| Contact | Deuxième titre en bandes avec une deuxième bande bleue, étiquette jaune | Un seul titre « LOOKING FOR AN INTERNSHIP » + bande encre « APPLIED / FORWARD DEPLOYED AI ENGINEER » ; étiquette en papier | Design system : un seul Headline et une seule bande bleue par page |
| Bandeau cookies | Texte clair sur papier clair, presque illisible (bug déjà en ligne), penché, bouton « Accept » jaune | Droit, plus fin, texte encre, « Accept » et « Decline » de même poids, sans jaune | Contraste au moins 4,5:1 ; un seul jaune par vue ; même poids pour accepter et refuser |

## 3. Projets

Source : `gh repo list killerwolf --visibility public`, les README et les pages `h4md1.fr/<dépôt>/` (toutes vérifiées en 200).

**Gardés**
- **mcp-profiler-bundle** (GenAI work) : il est maintenant marqué *deprecated* sur GitHub. Le README dit qu'il est sorti en mars 2025, avant l'outil officiel Symfony AI Mate (fin 2025). Il est présenté comme « shipped 2025 · 5.7k installs », avec cette précision dans le texte, et non plus comme « LIVE ».
- **AI invoice transcription** (invoice-ai) : en ligne (ai-invoice-transcribe.h4md1.fr répond 200).
- **skills** : le titre devient « Claude Code skills ».
- **WatchMe**, **QuickToss**, **SuperScroll** : pages et captures inchangées.

**Ajoutés** (pages en ligne, et commits « Co-Authored-By: Claude » dans l'historique)
- **Ressource Utility** : utilitaire macOS en Rust, avec des conseils IA qui peuvent tourner en local. Projet récent (nov. 2026).
- **Visual Image Tool** : paquet npm `@h4md1/visual-image-tool`. Un vrai paquet publié.
- **StudioVisualIdentity** : 20 styles de vidéos verticales, 55 vidéos. Montre le travail avec des agents. Son README est en français ; le texte du site est en anglais.

**Retirés**
- La carte **« This video »** de GenAI work : elle doublait la section Video.

**Pas ajoutés** (à trancher, voir les questions)
- ~~**matter-home-desktop / Ostal**~~ : ajouté en v2b (§10).
- **chrome-extension-annotation-app** : a une page, mais n'est pas sur le Chrome Web Store, et rien dans l'historique ne montre un agent de code (titre de section « built with coding agents »).
- **pdfclean**, **node-sea** (5 étoiles), **draft-to-html-previewer**, **youtube-free-pip**, **eth_new_token**, **gmx-unstaking** : sans page ou anciens.

## 4. CV (dépassé : depuis la v2b, plus aucun CV sur le site public, voir §10)

- **Pas de version plus récente trouvée.** J'ai cherché un fichier dont le nom contient cv, resume, curriculum ou laadhari dans `~/.claude/shared-memory`, `~/Documents`, `~/Downloads`, iCloud Drive, `~/Desktop`, `~/git` et `~/Projects`. Je n'ai trouvé que des pièces administratives, aucun CV. LinkedIn refuse les accès automatiques (code 999) ; je n'ai pas insisté.
- Le PDF `public/cv/hamdi-laadhari-ai-engineer.pdf`, ajouté le 1/10/2026, est **gardé tel quel**. Je ne l'ai pas régénéré.
- **Écarts relevés entre le CV et le site**, à régler dans le CV :
  1. Titre : « Data / AI Engineer » sur le CV, « AI Engineer » sur le site. Stage visé : « Data / AI Engineering » sur le CV, « Applied / Forward Deployed AI Engineer » sur le site.
  2. mcp-profiler-bundle apparaît comme projet actif sur le CV (« 11 GitHub stars ») ; il est déprécié depuis.
  3. Le CV n'a ni Claude Code, ni Ressource Utility, ni StudioVisualIdentity, ni Visual Image Tool.
  4. La période de stage (mars–sept. 2027) n'est pas sur le CV.
  5. Le PDF contient le téléphone et l'adresse e-mail en clair ; il est déjà public. Je le signale sans rien changer.
- **Ce qu'il me faut pour mettre le CV à jour** : la source à jour (Word, Google Doc ou PDF récent, sans doute chez Melchior, agent employabilité), ou ton accord sur les points 1 à 4 pour qu'on le refasse à partir de la source.

## 5. Écarts avec le design system

- **ChatWindow pas utilisé** pour GenAI work, alors que la « page recipe » le prévoit. Le design system exige de vrais échanges, et je n'en ai pas. L'app invoice (vraie facture anonymisée → texte) pourrait en fournir un.
- **Pas d'e-mail sur le site**, alors que la recipe demande l'URL et l'e-mail en texte sélectionnable dans Contact. C'est ton choix (risque de spam).
- **Contact** : on passe de 3 bandes à 1 bande `display` + 1 bande mono, pour respecter « un seul Headline par page ». Le contenu est le même.
- **Langue** (réglé en v2b) : le site reste en anglais. La charte permet le français pour LinkedIn et les candidatures pendant la recherche de stage ; je n'ai pas tranché pour le site.
- **Cycliste et bricoleur non utilisés** : le vélo n'est pas dans les faits approuvés. Le bricoleur n'a pas de section qui lui corresponde.
- **Personnage** : le photographe est copié tel quel depuis le magasin d'assets du design system (sha256 identique). Les personnages déjà présents sont aussi identiques octet pour octet à ceux du design system.

## 6. Relecture par Fable (2 passages)

Comme tu l'as demandé, un sous-agent Fable a relu le travail deux fois. Il n'a reçu que le design system, les captures et le code, sans mes conclusions.

**Passage 1, sur le plan, avant le code.**

Relevé et corrigé :
- Le bouton CV de la barre de navigation était jaune : un deuxième jaune dans chaque vue.
- La demande de stage n'apparaissait qu'à 9 000 px.
- Les étiquettes « LIVE » et le sur-titre de Contact étaient jaunes, alors que le jaune n'est pas fait pour ça.
- Les pastilles d'outils ressemblaient à des boutons.
- Les titres de cartes étaient en minuscules.
- La carte du chapitre 1 était trop large.
- « MCP » était en double dans Skills.
- Contact avait un deuxième Headline avec une deuxième bande bleue.
- Les liens de la barre de navigation étaient coupés sur mobile.
- Mettre StudioVisualIdentity en vedette dans GenAI work était une erreur : c'est mcp-profiler-bundle (5.7k installs) qui porte la preuve. J'ai changé la vedette.
- Une section « Off duty » à part allongeait la page : la phrase et le photographe vont dans la section Video, dont la moitié droite était vide.
- Les nouveaux projets en cartes complètes avec capture allongeaient le mobile : ils sont devenus des bandes compactes.

Écarté :
- Ajouter l'e-mail en clair dans Contact. C'est à toi de décider (question 7).
- Une ChatWindow pour l'app invoice. Il faut un vrai échange (question 8).

**Passage 2, sur les captures avant/après.**

Son verdict : nettement meilleur pour un recruteur, mais pas encore propre.

Relevé et corrigé :
- Le bandeau cookies cachait les boutons du hero sur mobile, avait un bouton jaune en plus et était penché : il est maintenant droit, plus fin, avec deux boutons de même poids.
- La phrase d'accroche du hero avait disparu : elle est rétablie au-dessus de la demande de stage, et le bouton CV en double est retiré du hero.
- La carte mcp-profiler-bundle finissait sur « now supersede it » : elle finit maintenant sur « 5.7k installs on Packagist ».
- Dans GenAI work, les cartes 1 et 2 se cognaient et « Currently building » était posé directement sur le tapis : il y a maintenant un vrai espace, et « Currently building » est sur une carte de papier.
- Le photographe était trop petit et flottait ; le badge de lecture cachait le « TO » de l'affiche ; le personnage de Contact flottait au-dessus du bas de section : tout est corrigé.
- Sur mobile, le bouton CV de la barre touchait le bord, les notes « Agentic coding » étaient plus petites et la bande « TECH DEPTH × BUSINESS SENSE » s'étalait sur 3 lignes : corrigé, la bande est coupée en deux.

Écarté, avec la raison :
- **Personnages de Story qui flottent** : ce sont les emplacements de la mascotte animée au défilement (`Mascot.astro`). Sur le site réel, ils sont masqués et remplacés par la mascotte qui suit le défilement. Ils n'apparaissent que dans les captures, faites en « mouvement réduit ». Je n'ai pas touché à ce script.
- **Boutons encre sur papier**, qui ne sont pas une variante du design system : ils existaient déjà en v1 (`.hm-paper .hm-button`). Je le signale comme écart, sans le changer.
- **Bande bleue « MSc AIMS »** dans Story, deuxième bande bleue de la page : elle existait déjà et elle colle au rôle du bleu (l'IA). Je la garde et je la signale.
- **Grandes bandes qui passent sur deux lignes** (« SOFTWARE ENGINEER », « 12 YEARS AT PRISMA MEDIA ») : c'était déjà le cas en v1, et c'est voulu pour la taille. Je ne les ai pas changées.
- **Side projects en grille** plutôt qu'en collage : les trois cartes sont légèrement décalées. Une vraie mise en collage les rendrait moins lisibles. Je les ai laissées.

## 7. Questions pour Hamdi

1. Tu valides la direction v2 telle qu'elle est sur les captures (oui / à retoucher) ?
2. (réglé en v2b : plus de CV sur le site) CV : où est la version la plus récente (chez Melchior ?) ? Faut-il aligner son titre sur « AI Engineer » et le stage sur « Applied / Forward Deployed AI Engineer » ?
3. mcp-profiler-bundle : la formule « Shipped 2025 · 5.7k installs, now superseded by Symfony AI Mate » te va ?
4. (réglé en v2b : bloc retiré) « Currently building : an evaluation harness for prompts… and a RAG pipeline » est-il encore vrai ? Sinon, quoi mettre ?
5. (réglé en v2b : ajouté) Ajouter Ostal (matter-home-desktop) ? Il faudrait d'abord une page `h4md1.fr/matter-home-desktop/` ou un lien vers le dépôt, et ton accord sur sa marque.
6. Ajouter l'extension Annotation (pas sur le Store, pas faite avec un agent) ? Ou pdfclean ?
7. (réglé : non) Afficher ton e-mail en clair dans Contact, comme le demande le design system ?
8. Un vrai échange (prompt et réponse) pour une ChatWindow, par exemple une facture anonymisée de l'app invoice ?
9. Ajouter Rust aux compétences ? Ressource Utility et Ostal sont en Rust, mais le CV n'en parle pas.
10. (réglé en v2b : les deux) Garder le site en anglais, ou faire une version française pendant la recherche de stage ?

## 8. Captures

Dans `captures-v2/` (non commitées) : `avant/` (build de `main` = site en ligne) et `apres/` (v2). Pour chaque largeur (1440 px et 390 px), une capture pleine page (`*-full.png`) et une par section (`*-NN-<section>.png`). S'y ajoutent `apres/apres-*-premier-ecran.png` (premier écran, avec le bandeau cookies) et `apres/apres-*-nav-scroll.png`.

**À regarder en premier :**
- `captures-v2/avant/avant-desktop-full.png` → `captures-v2/apres/apres-desktop-full.png`
- `captures-v2/avant/avant-mobile-full.png` → `captures-v2/apres/apres-mobile-full.png`
- `captures-v2/avant/avant-desktop-03-work.png` → `captures-v2/apres/apres-desktop-03-work.png`
- `captures-v2/avant/avant-mobile-06-skills.png` → `captures-v2/apres/apres-mobile-06-skills.png`

## 9. Petits écarts techniques restants

- (réglé en v2b) Sur mobile (≤ 480 px), la bande du nom dans la barre est à 20 px pour tenir à côté du bouton CV, alors que le design system fixe 22 px au minimum pour Dela Gothic One. Autre solution : un bouton « CV » plus court.
- (réglé en v2b) Sur mobile, au premier écran, le bandeau cookies (affiché tant qu'on n'a pas choisi) cache encore le bouton « Let's connect » ; le titre et la demande de stage restent visibles.
- Une règle CSS `.tag-row` ne sert plus dans `site.css`. Elle ne gêne pas.

## 10. v2b (2/12/2026) — bilingue, drapeaux, Ostal, plus de CV

Décisions d'Hamdi appliquées : direction v2 validée, site en anglais **et** en français, Ostal ajouté, drapeaux pour changer de langue, pas d'e-mail en clair, bloc « Currently building » retiré, **plus aucun CV sur le site public**.

**Ce qui change**
- **Deux langues.** L'anglais reste à `/` (aucune URL ne change), le français est à `/fr/` (accueil et confidentialité). Routage i18n intégré d'Astro, sans nouvelle dépendance. Chaque composant porte son texte EN et FR.
  - `<html lang>`, une canonique par langue, `hreflang` en/fr/x-default, `og:locale`, titre et description traduits.
  - Les `alt`, les `aria-label` et le bandeau cookies sont traduits. La page 404 propose les deux langues. Le sitemap liste les deux versions.
  - Typographie française : espaces insécables avant `: ; ? !`.
  - La vidéo est en anglais ; la page FR le dit et propose une traduction de la transcription.
- **Drapeaux** 🇬🇧 / 🇫🇷 dans la barre, en SVG (les émojis drapeaux ne s'affichent pas sous Windows).
  - Langue active : opaque, soulignée en papier, `aria-current`. Pas de jaune.
  - Visibles sur mobile. Changer de langue garde l'ancre (`#work` reste `#work`).
- **CV retiré** : le PDF est supprimé, ainsi que les boutons de la barre et de Contact et l'évènement `download_cv`. Le seul appel principal est « Let's connect » (LinkedIn).
- **GenAI work** : le bloc « Currently building » est retiré. Le collage est rééquilibré (2 cartes en haut, la 3ᵉ décalée en dessous).
- **Ostal** (dépôt `matter-home-desktop`, public), dans Side projects, entre les 3 cartes et « More on the table ».
  - Logotype officiel copié tel quel, capture recadrée sur le plan de la maison (mode démo).
  - Liens : le dépôt GitHub et la dernière version (v2.0.0). Aucune page publique n'existe : h4md1.fr/matter-home-desktop/ renvoie 404.
  - Le texte reprend uniquement le README : app domotique macOS en Rust, contrôleur de plus pour les appareils Matter déjà dans Maison, mesures, plan, automatisations, serveur et client, pas de cloud de l'éditeur.
- **Mobile, premier écran.** La demande de stage et « Let's connect » passent juste après le titre ; l'étiquette du nom, en double avec la barre, est masquée. Le bandeau cookies est plus fin.
  - Mesuré : le bouton reste au-dessus du bandeau à 390×844, 390×664 (Safari avec barres), 375×667 et 360×740, en EN et en FR.
  - Sur ordinateur, le bandeau est une petite carte en bas à droite : il couvre le personnage, plus le texte.
- **Nom dans la barre à 22 px sur mobile** (minimum du design system), à côté des drapeaux, sans débordement jusqu'à 360 px.
- La carte de la page Confidentialité ne déborde plus sur téléphone (le bug existait déjà en v1).

**Relecture Fable (1 passage, sur captures, design system et diff)**

Appliqué :
- **Hauteur Safari.** Le bouton passait sous le bandeau à 390×664. J'ai resserré le hero mobile (la demande de stage tient sur une ligne) et vérifié par mesure.
- **Formulations FR corrigées** :
  - « garanti la performance » (au lieu de « gardé rapides » ou « assuré la vitesse ») ;
  - « Aucune pression » ;
  - « à distance » et « en télétravail » ;
  - « au croisement de l'IA générative et de la production » ;
  - « PROJETS D'IA GÉNÉRATIVE », « applications à base de LLM », « double diplôme (MSc) » ;
  - « Faites-lui signe » ;
  - « mémorisé » ;
  - « Cap sur l'IA » sur le panneau ;
  - « dans l'app Maison d'Apple » ;
  - la virgule de « Coureur, grimpeur et… ».
- **Chiffres** : « 5 700 installations » au lieu de « 5,7k ». Même chiffre.
- **Bandeau FR** : boutons « Accepter » / « Refuser », de même taille. La page Confidentialité cite le nouveau libellé.
- **Ostal** : la capture montrait l'ancien nom « Matter Home Desktop » dans la barre de titre. Elle est recadrée sur le plan, plus lisible. Le texte est raccourci.

Écarté :
- **« Aucune espace insécable »** : faux. Elles sont dans les fichiers et dans le HTML construit (vérifié octet par octet).
- **« cloud d'éditeur » → « cloud de fabricant »** : le README d'Ostal dit lui-même « Aucun cloud de l'éditeur ». J'ai gardé ses mots.
- **`og:image:alt` « de software engineer à AI engineer »** : il décrit l'image, qui est en anglais.
- **Bandes de titre sur deux lignes sur mobile** (« 12 ANS CHEZ PRISMA MEDIA », « JE CHERCHE UN STAGE »…) : c'était déjà le cas en anglais, et c'était accepté en v2.
- **Drapeaux remplacés par des étiquettes EN / FR en DM Mono** : Hamdi a demandé des drapeaux.
- **Zone de clic des drapeaux à 40 px de large** : impossible à 360 px avec le nom à 22 px. Elle fait 32 × 40 px, au-dessus du minimum WCAG de 24 px.

**Points ouverts**
- Le **titre FR du hero** est « De développeur à ingénieur IA ». L'étiquette, la casquette et la bande Contact gardent « AI Engineer », que les recruteurs cherchent. À confirmer.
- **Couleurs des drapeaux** : ce sont les vraies (bleu et rouge), hors palette, et c'est voulu.
- **Ostal n'a pas de page publique.** Une page `h4md1.fr/matter-home-desktop/` serait un plus, comme pour les autres projets.
- **Toujours ouverts** : extension Annotation, pdfclean, projets Rust ; Rust dans les compétences.

**Captures** : `captures-v2/v2b/` (non commitées). Format `<en|fr>-<desktop|mobile>-<partie>.png`, plus `*-premier-ecran.png` (avec le bandeau cookies), `*-mobile360-premier-ecran.png` et `*-1024-nav.png`.
