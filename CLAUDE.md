# Instructions consolidées — MathsIORI & COURSPRESENTATION

> **Fichier maître.** Ce fichier existe à l'identique à trois endroits pour être sûr d'être lu quel que soit le dossier de travail :
> - `~/Documents/GitHub/CLAUDE.md` (racine)
> - `~/Documents/GitHub/MathsIORI/CLAUDE.md`
> - `~/Documents/GitHub/COURSPRESENTATION/CLAUDE.md`
>
> **En cas de modification** (nouvelle règle, erreur corrigée) : mettre à jour les **trois copies**, pas une seule.

---

## Vue d'ensemble des deux projets

- **MathsIORI** = les cours (`cours.html` par chapitre, par niveau `3°/4°/5°/6°`). C'est la **source**.
- **COURSPRESENTATION** = les mêmes cours reproduits en diaporama interactif (slides, étapes au clic). C'est une **copie fidèle**, jamais une réécriture.

### Source de référence académique (créé sept. 2026)
Site officiel de l'académie de Reims pour les mathématiques : **https://mathematiquesreims.fr/** (édité par l'IA-IPR de maths). Sections utiles : « Enseigner » (programmes officiels, ressources par niveau — école/collège/lycée), orientations sur l'évaluation et les automatismes.
→ À consulter, en complément du programme officiel BOEN (déjà cité dans `3°/audit_programme_3e.md`, `4°/audit_programme_4e.md`, `5°/audit_programme_5e.md`), pour vérifier que les cours, progressions, automatismes et autres contenus produits restent cohérents avec les attentes académiques de Reims — pas seulement avec le texte national brut.

**Documents déjà repérés et archivés (sept. 2026)** dans `MathsIORI/références_reims/` (pas besoin de re-parcourir le site pour ceux-ci) :
- `DNB_2026_liste_indicative_automatismes.pdf` — liste indicative d'automatismes DNB (toutes séries) : nombres et calculs, espace et géométrie, organisation/gestion de données et probabilités, proportionnalité/fonctions, algorithmique. Référence de contenu pour les automatismes 4e/3e — déjà globalement cohérente avec `automatismes/3e/` (créé sept. 2026).
- `Progression_6e_academie_reims_rentree2025.pdf` — proposition académique de progression 6e (19 séquences avec durées en semaines), incluant une liste officielle d'« automatismes pouvant être travaillés dès la rentrée de septembre » (réactivation des acquis du CM2). Confirme le principe « début d'année = révision du niveau précédent » déjà appliqué pour les automatismes 5e/3e créés sept. 2026.
  → Cette proposition Reims (19 séquences fines) est un recoupement pédagogique complémentaire ; elle ne remplace pas et n'a pas vocation à réordonner `progression_6eme_2026-2027.pdf` (progression perso en 17 chapitres, programme BO avril 2025, déjà dans MathsIORI) — les deux découpages sont juste différents, pas contradictoires.

### Règle n°0 — Déclencheur automatique
Dès qu'un `cours.html` dans MathsIORI est **terminé ou modifié** (contenu, image remplacée par une animation, correction quelconque), la présentation `COURSPRESENTATION` correspondante doit être créée ou mise à jour pour refléter exactement ce changement. **Ne pas attendre qu'on le demande.**

Même principe pour la fiche « images à coller » (voir section « MathsIORI — spécifique aux cours » ci-dessous) : dès qu'un `cours.html` avec des images statiques est terminé ou modifié, le PDF correspondant dans `Cours PDF/Chapitre <N> - <Nom>/A distribuer/` doit être créé ou mis à jour. **Ne pas attendre qu'on le demande.**

### Règle n°0 bis — Contrôle complet après TOUTE modification d'un cours (déc. 2026, demande expresse)
Après n'importe quelle modification d'un `cours.html` ou d'une présentation, même minime, et **avant de rendre la main** :
1. Relire et appliquer **toutes** les règles de ce fichier (règles communes, MathsIORI, COURSPRESENTATION 1 à 11, erreurs fréquentes, « jamais faire ») sur **tout le chapitre** (cours ET présentation), pas seulement la partie demandée. Des défauts déjà présents dans l'ancienne version doivent être repérés et corrigés, pas recopiés.
2. Lancer l'audit automatique : `python3 COURSPRESENTATION/outils/audit_cours.py "<cours.html>" "<présentation.html>"` et corriger chaque point signalé (ou justifier une exception, ex. énoncé affiché d'un coup → classe `step enonce`).
3. Relecture visuelle : capture de chaque slide avec toutes les étapes affichées + PDF du cours, pour repérer ce que l'audit ne voit pas (retours à la ligne dans les calculs, tableau qui déborde, titre collé à la ligne précédente, image qui ne correspond pas au texte).
4. Points oubliés le 01/12/2026 (chapitre 6 4e) à vérifier systématiquement :
   - une puce = une étape (jamais une liste entière dans un seul step) ;
   - une égalité par ligne et par étape (pas de « A = B = C » sur une ligne, pas de calcul coupé en plein milieu par le retour à la ligne) ;
   - jamais de cadre gris (`calcul-detail`) ni d'autre cadre à l'intérieur d'un cadre vert / bleu ;
   - une slide par titre (h2 ou h3, règle n°2 : le premier sous-titre qui suit directement son h2 partage sa slide), sans slide « suite » ni « fin » — ne jamais regrouper les 1), 2), 3) d'une partie sur une seule slide ;
   - chaque image correspond bien au texte qui l'annonce (images décalées d'un cran constatées) ;
   - tableau à compléter : vide dans l'énoncé, puis rempli case par case au clic dans la correction.
Ce contrôle fait partie de la tâche : ne pas attendre que l'enseignant le demande.

## Automatismes — règles spécifiques

Les fiches d'automatismes (`automatismes/<niveau>/data/N*.html`, plus leur copie intégrée dans `automatismes/<niveau>-automatisme.html` — les **deux fichiers doivent toujours être mis à jour ensemble**, le second n'est pas régénéré automatiquement à partir du premier) suivent ces règles :

**1. Toujours écrire les fractions en vraies fractions**
→ Jamais en écriture inline type `18/24`. Utiliser le patron déjà en place (`automatismes/5e/data/N01.html`) :
```html
<span class="frac"><span class="num">18</span><span class="fracbar">/</span><span class="den">24</span></span>
```
```css
.frac, .fraction { display: inline-block; margin-left: .1em; margin-right: .1em; vertical-align: middle; text-align: center; }
.frac > .num, .frac > .numerateur { display: block; padding: 0 .1em; border-bottom: 1px solid black; padding-bottom: 2px; }
.frac > .den, .frac > .denominateur { display: block; padding: 0 .1em; padding-top: 2px; }
.frac > .fracbar { display: block; height: 0; margin: 0; border: 0; border-bottom: .1em solid; overflow: hidden; }
```
→ Cette CSS doit être présente à **trois endroits** si elle n'y est pas déjà : le `<style>` du fichier `data/N*.html`, le `<style>` du fichier `<niveau>-automatisme.html`, et la variable JS `var css = "..."` de ce même fichier (utilisée pour l'impression/export) — sinon la fraction s'affiche correctement à l'écran mais pas à l'impression (ou inversement).

**2. Vérifier systématiquement que chaque notion utilisée a déjà été vue**
→ Avant d'inclure un exercice, vérifier qu'il ne fait appel qu'à des notions déjà traitées en classe à ce moment de l'année scolaire — jamais une notion du chapitre en cours (sauf si l'exercice révise volontairement ce qui a déjà été fait dans ce chapitre) ou d'un chapitre à venir. Se référer à la progression du niveau (`progression_<niveau>eme_2026-2027.pdf/docx`) et à l'ordre des chapitres du dossier `<niveau>°/` pour savoir ce qui est déjà acquis.
→ Rappel du principe déjà appliqué pour les automatismes 5e/6e/3e créés sept. 2026 : **début d'année = révision du niveau précédent**, jamais d'anticipation sur une notion du programme de l'année en cours qui n'a pas encore été enseignée.
→ Exception accordée par l'enseignant (sept. 2026) : en 4e, les statistiques et probabilités simples (moyenne, probabilité d'un événement équiprobable — dé, pièce, sac de boules) sont autorisées en révision même si les chapitres 5e correspondants (`5°/chapitre07 - Statistiques`, `5°/chapitre17 - Probabilites`) n'ont pas de `cours.html` rédigé — privilégier les probabilités aux statistiques pour ce niveau, sur demande expresse de l'enseignant. Cette exception est spécifique à la 4e ; pour les autres niveaux, continuer à exiger un chapitre rédigé (`cours.html` non vide) avant d'utiliser une notion en révision.
→ Erreur commise (sept. 2026, automatisme 4e N2) : une question sur l'hypoténuse (théorème de Pythagore, chapitre 2 non traité à ce stade de l'année), un calcul `3&sup2; + 2&sup3;` (puissances, chapitre 10, très loin dans l'année) et une fraction écrite en `18/24` au lieu d'une vraie fraction. Corrigé en remplaçant Pythagore par un calcul d'aire du même triangle (formule déjà connue) et les puissances par un calcul avec priorités opératoires.

**3. Éviter les lignes blanches inutiles à l'impression (bug rencontré sept. 2026, fiches 6e N06-N21)**
→ **Problème** : à l'impression, `<niveau>-automatisme.html` force chaque fiche dans une case de hauteur fixe (`.print-grid` : 3 cases par page A4, `.cell table{height:100%}`). Si le contenu d'une fiche (figures SVG, texte) est trop petit pour cette case, le navigateur étire quand même le tableau pour remplir toute la hauteur disponible (redistribution proportionnelle entre les lignes, CSS 2.1 §17.5.3) → gros espaces blancs autour de petites figures/petits textes, très visible sur papier même si ça semblait correct à l'écran.
→ **Piège de vérification** : mesurer `table.scrollHeight` directement ne suffit PAS pour détecter ce problème — cette valeur est elle-même plafonnée par le `height:100%` dès que le contenu réel est plus petit que la case (elle retombe systématiquement à la même valeur, ~316-341px selon le padding, quel que soit le contenu réel). Ça a fait passer inaperçu le problème sur 21 fiches d'affilée dans une session de sept. 2026, jusqu'à ce que l'enseignant le remarque à l'impression papier.
→ **Bonne méthode de vérification** (à utiliser systématiquement pour toute nouvelle fiche `automatismes/<niveau>/data/N*.html`) : dans le script Playwright de contrôle, avant de lire `scrollHeight`, forcer temporairement `table.style.height = 'auto'` pour obtenir la hauteur *naturelle* du contenu, la comparer à la hauteur réelle de la case (`.print-grid .cell` en `emulate_media('print')`, environ 341px pour une grille 3 lignes/page A4), puis remettre `table.style.height` à sa valeur d'origine :
```js
const cell = document.querySelector('.print-grid .cell');
const cellH = cell.getBoundingClientRect().height;
const table = cell.querySelector('table');
const prev = table.style.height;
table.style.height = 'auto';
const naturalH = table.scrollHeight;   // vraie taille du contenu
table.style.height = prev;
```
→ **Cible** : viser un `naturalH` proche de `cellH` (écart de quelques px, jamais plus d'une vingtaine), sans jamais le dépasser (sinon débordement/coupure à l'impression). En pratique : dimensionner les figures SVG et le texte **directement à une taille généreuse dès la première version** de la fiche (pas une taille "prudente" qu'on agrandira seulement si on remarque le problème) — plus lisible pour l'élève et ça évite l'aller-retour de correction. Ajuster ensuite par petits pas (taille de police en `em`/`pt` inline sur chaque `<td>`, dimensions `width`/`height` du `<svg>`) en resynchronisant `FRAGMENTS` et en re-testant à chaque itération, jusqu'à tomber dans la fourchette cible.
→ Rappel : toute taille de police doit être posée en `style="font-size:...em"` **inline directement sur l'élément** (jamais dans un `<style>` du fichier `data/N*.html`, qui est ignoré par le lecteur — voir règle de synchronisation ci-dessus) car `<niveau>-automatisme.html` impose `font-size:10pt` en impression via `.cell td` ; seul un style inline sur l'élément lui-même (spécificité supérieure) peut l'emporter.
→ **Second piège de vérification, plus grave (découvert sept. 2026 sur N07)** : la largeur du viewport Playwright utilisée pendant la mesure change directement le nombre de lignes sur lesquelles le texte se replie, donc `naturalH`. Un viewport trop large (ex. 1200px) fait tenir le texte sur moins de lignes qu'à l'impression réelle → `naturalH` mesuré artificiellement bas → le script dit « ça rentre » alors que ça déborde et coupe une ligne/question au papier. Une première correction (N06-N21, même session) avait réglé le problème des lignes blanches en trop mais avait été **validée avec un viewport trop large**, laissant 6 fiches (N06, N07, N12, N14, N15, N20) réellement en débordement à l'impression malgré des mesures "OK". Toujours fixer le viewport Playwright à la largeur imprimable réelle avant de mesurer :
```js
// largeur imprimable réelle = largeur A4 (210mm) moins les marges @page (5mm de chaque côté), en px CSS (96px/pouce)
const PRINT_PX_WIDTH = Math.round(200 * 96 / 25.4); // ≈ 756
// → page = await browser.newPage({ viewport: { width: PRINT_PX_WIDTH, height: 1400 } })
```
→ En cas de doute, valider en plus par un rendu PDF réel (`page.pdf({ preferCSSPageSize: true })` + `pdftoppm`) plutôt que de faire confiance uniquement à la mesure DOM — c'est ce contrôle visuel qui a révélé le débordement que la mesure à 1200px avait caché.
→ **Troisième piège de vérification, le plus grave des trois (découvert sept. 2026 sur N10, signalé par l'enseignant via une capture d'écran montrant "F1/F2/F3" coupés en bas d'une case)** : `cell.getBoundingClientRect().height` (utilisé comme `cellH` dans le snippet du point 2 ci-dessus) donne la hauteur de la **boîte englobante** de `.cell`, *padding compris* (`.cell { padding: 3mm; }`). Mais `.cell table { height:100% }` se calcule par rapport à la **boîte de contenu** de `.cell` (hauteur totale moins le padding, moins la bordure) — donc le vrai budget disponible pour le tableau est `cellH` moins environ 2×3mm de padding et 2×1px de bordure, soit **~316px et non ~341px** pour une grille 3 lignes/page A4. Comparer `naturalH` à `cellH` (341px) au lieu du vrai budget (316px) fait croire à ~25px de marge qui n'existent pas → toutes les fiches "corrigées" avec cette mesure (marge mesurée ≤25px) débordaient en réalité, même celles qui semblaient avoir une marge confortable. Toujours mesurer la hauteur *disponible pour le tableau*, pas la boîte externe de `.cell` :
```js
const cell = document.querySelector('.print-grid .cell');
const cs = getComputedStyle(cell);
const availableH = cell.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom); // budget réel (~316px), PAS cell.getBoundingClientRect().height (~341px)
const table = cell.querySelector('table');
const prev = table.style.height;
table.style.height = 'auto';
const naturalH = table.scrollHeight;
table.style.height = prev;
// viser naturalH <= availableH - 20 (marge réelle d'au moins 20px), jamais se contenter d'une marge de quelques px
```
→ Cible révisée : viser au moins ~20-25px de marge réelle (`availableH - naturalH`), pas seulement un chiffre positif — les trois pièges ci-dessus se cumulent facilement et une marge mesurée à 5-10px s'est déjà révélée être un débordement réel une fois le bon calcul fait.

**4. Chantier futur — refaire proprement les images et les tableaux, tous niveaux** (sept. 2026)
→ Constat : les fiches `automatismes/6e/data/N*.html` (96 fichiers) sont un export Word/LibreOffice brut (`<font>` imbriqués, images `<img align="left">` flottantes, mise en page en `pt`/`in`). C'est fragile et déjà source de bugs corrigés au cas par cas (mots coupés par une image mal placée type « Q uelle » au lieu de « Quelle », espaces vides en excès sous les tableaux) — patché sur les 96 fiches sept. 2026, mais le problème de fond reste l'export d'origine.
→ `automatismes/3e/data/`, `4e/data/` et `5e/data/` sont déjà propres (HTML/CSS natif, vrais SVG, aucune balise `<font>`) : c'est le modèle à suivre.
→ À faire plus tard, niveau par niveau (y compris 6e) : recréer les images en vrai SVG et les tableaux en HTML/CSS natif propre, sur ce modèle, au lieu de rustiner l'export Word. Pas encore planifié — à reprendre quand l'enseignant le décide.

---

## Règles communes aux deux projets (animations, notation)

**1. Point en mathématiques**
→ Toujours une croix `×` (deux `<line>` en diagonale), jamais un cercle.
→ Référence : `MathsIORI/6°/chapitre03 - Bases de geometrie/animations/animation-angles-droites-secantes.html`

**2 bis. Codage d'un angle sur une figure** (déc. 2026, demande expresse)
→ Un angle se code par un **arc de cercle seul** (contour coloré, `fill="none"`), jamais par un secteur colorié ni un arc rempli : le remplissage ne sert à rien. Appliqué au chapitre 7 de 6e (cours, présentation, animations).

**2. Notation d'un angle**
→ Utiliser la classe `.angle` déjà définie dans `styles.css` (chapeau `^` étiré via `::before`), jamais le symbole `∠` ni un dessin fait main.
→ Couleurs reprises à l'identique du cours (`red`, `blue`, `black`, `green`...), jamais de teinte inventée.

**3. Iframe d'animation collée à gauche avec espace vide à droite** (bug rencontré juillet 2026)
→ Un `<iframe>` sans `display:block; margin:auto` reste aligné à gauche même dans un conteneur large → grand espace vide à droite, animation qui semble minuscule.
→ Toujours centrer comme les images (`display:block; margin:0 auto` ou `margin:16px auto 0`) et choisir une `width` qui remplit réellement l'espace disponible (pas une valeur arbitrairement petite comme 480px si le conteneur fait plus de 1000px). Adapter en conséquence le `max-width` du `.wrap` interne.
→ Toujours ajouter `scrolling="no"`. La **hauteur** n'a plus besoin d'être devinée à la main : voir Règle n°9 ci-dessous (redimensionnement automatique). Le `height="..."` mis dans l'attribut de l'`<iframe>` ne sert plus que de valeur de repli avant que le script de redimensionnement ne s'exécute — inutile de chercher à le rendre exact.

**9. Redimensionnement automatique des iframes d'animation** (sept. 2026 — remplace le calcul manuel de hauteur de la Règle n°3)
→ **Problème résolu** : deviner à la main une `height` pour chaque `<iframe>` d'animation finissait presque toujours par couper le bas du contenu (boutons manquants, texte tronqué) ou par laisser un espace vide généreux « au cas où ». La hauteur réelle d'une animation dépend de son contenu (nombre de lignes de texte, taille du SVG...), pas d'une estimation a priori.
→ **Mécanisme** : chaque fichier `animations/*.html` (MathsIORI **et** COURSPRESENTATION) mesure sa propre hauteur (`document.body.scrollHeight`, avec un `ResizeObserver` sur `document.body` pour réagir aux changements en cours d'animation) et l'envoie à la page parente via `postMessage({ type: 'iframe-resize', height })`. La page parente écoute ce message, retrouve l'iframe correspondante (`frames[i].contentWindow === e.source`) et ajuste sa hauteur exactement (`height + 4px`).
→ **Obligatoire dans toute nouvelle animation** (`animations/*.html`, MathsIORI et COURSPRESENTATION) : ajouter ce bloc juste avant `</body>`, tel quel, sans l'adapter au cas par cas :
```html
<script>
/* === Redimensionnement automatique (hauteur) === */
(function () {
    if (window.parent === window) return;
    function postH() {
        window.parent.postMessage({ type: 'iframe-resize', height: document.body.scrollHeight }, '*');
    }
    if (window.ResizeObserver) new ResizeObserver(postH).observe(document.body);
    window.addEventListener('load', postH);
    if (document.readyState !== 'loading') postH(); else document.addEventListener('DOMContentLoaded', postH);
})();
</script>
```
→ **Côté MathsIORI** : la page parente (`cours.html`) doit charger le script partagé `MathsIORI/iframe-autoresize.js` (jamais dupliqué) via une seule ligne avant `</body>` : `<script src="../../iframe-autoresize.js"></script>` (adapter le nombre de `../` à la profondeur du chapitre, comme pour `styles.css`). Obligatoire dès qu'un `cours.html` contient au moins une iframe d'animation — ne pas attendre qu'on le demande (même principe que la Règle n°0).
→ **Côté COURSPRESENTATION** : rien à ajouter sur la présentation elle-même — l'écoute du message `iframe-resize` a été intégrée directement dans `COURSPRESENTATION/floating-anim-controls.js`, déjà chargé par toute présentation ayant une animation (voir Règle n°8 ci-dessous). Le pont resize et le bouton volant sont deux blocs indépendants dans ce même fichier partagé.
→ Déployé rétroactivement en sept. 2026 sur la totalité des animations existantes (49 fichiers MathsIORI, 44 fichiers COURSPRESENTATION) et sur les 16 `cours.html` concernés.

**4. `.step-box` avec `display: flex` → espaces avalés autour des `<strong>`**
→ Toujours garder `display: block` sur `.step-box` (centrage vertical via `min-height` + `line-height`, jamais `flex`). Avec `flex`, les nœuds de texte ne contenant qu'un espace deviennent des items flex vides et disparaissent dans certains navigateurs.
→ Audit complet effectué le 19/07/2026 sur les 24 fichiers `.step-box` du projet (MathsIORI + COURSPRESENTATION) : tous conformes.

**5. Boutons obligatoires des animations pas-à-pas** (juillet 2026)
→ Toute animation `animation-*.html` doit avoir **4 boutons**, dans cet ordre, avec ces couleurs exactes :
```html
<button class="btn-anim" id="btnPrec" onclick="prevStep()" disabled>◀ Étape précédente</button>
<button class="btn-anim" onclick="nextStep()">Étape suivante ▶</button>
<button class="btn-auto" id="btnAuto" onclick="toggleAuto()">⏵ Automatique</button>
<button class="btn-reset" onclick="resetAnimation()">Recommencer ↺</button>
```
```css
.btn-reset { background: #e74c3c; color: white; }
.btn-reset:hover { background: #c0392b; }
.btn-auto  { background: #4caf50; color: white; }
.btn-auto:hover { background: #388e3c; }
```
→ **Recommencer = rouge** (`#e74c3c`), **Automatique = vert** (`#4caf50`), qui passe en orange (`#ff9800`) + texte `⏸ Pause` pendant la lecture automatique (`toggleAuto()`/`stopAuto()`).
→ **5e bouton « 🔁 En boucle »** (déc. 2026, violet `#8e44ad`, orange + « ⏹ Arrêter la boucle » quand il tourne) : ajouté automatiquement par le fichier partagé `boucle.js` (racine de MathsIORI et de COURSPRESENTATION, **deux copies identiques**), jamais codé dans l'animation. Chaque `animations/*.html` charge, juste avant `</body>` : `<script src="../../../boucle.js"></script>` — **à mettre dans toute nouvelle animation**. Il clique lui-même sur Recommencer puis sur Étape suivante jusqu’à la dernière étape, pause 1,5 s, et recommence (fin détectée quand « Suivant » reste grisé et que plus rien ne bouge pendant 1,5 s, ou quand un clic ne change plus rien) ; un clic sur un autre bouton l'arrête ; masqué à l'impression. Une animation dont une étape dure longtemps (balayage, crayon…) met `document.body.dataset.occupe = '1'` pendant l'étape et `'0'` à la fin : la boucle attend. Dans ce cas, protéger aussi les `setTimeout` de l'étape par `if (step !== n) return;` pour que rien n'apparaisse en retard si l'élève clique vite (erreur corrigée déc. 2026 sur 6e ch7 « tracer un angle » : le repère à 72° apparaissait à la fin). Dans les présentations, la barre flottante a un bouton « 🔁 Boucle » (commande `symAnimCmd` `loop`, retour d'état `boucleState`).
→ `nextStep()` garde le comportement animé d'origine (CSS keyframes, `setTimeout` en cascade) — ne jamais le modifier pour l'avance normale.
→ `prevStep()` ne peut pas "rejouer à l'envers" une animation faite de classes CSS/`setTimeout` chaînés (ordre non déterministe). Utiliser une fonction `renderStep(n)` qui recalcule **instantanément** (sans classes d'animation ni délais) l'état visuel final de l'étape `n`, en repartant de zéro (tout cacher, puis ne montrer que ce qui doit l'être à `n`). `toggleAuto()` relance simplement `nextStep()`/`advanceStep()` à intervalle régulier.
→ Piège : un élément dont la visibilité ne dépend **que** d'une classe d'animation CSS (ex. `#sweepLine72.sweep-active { animation: ... forwards; }`, sans règle `#sweepLine72 { opacity: 0; }` par défaut) réapparaît à son état de repos si on retire juste la classe dans `renderStep()` — il faut le masquer explicitement (`el.style.opacity = '0'`).
→ Exemples de référence complets : `MathsIORI/6°/chapitre07 - Les angles/animations/` (6 fichiers) et `MathsIORI/6°/chapitre08 - Fractions partie 1/animations/animation-placer-fraction-demi-droite.html`.
→ Mise en conformité nov. 2026 : 32 anciennes animations (MathsIORI + COURSPRESENTATION : 6e ch2 diagramme circulaire, ch6 opérations, ch13 symétrie axiale ; 5e ch2 ; 4e ch1 coordonnées, ch9 translation) ont reçu les boutons manquants via un bloc générique `/* === Boutons « Étape précédente » / « Automatique » (ajout générique, nov. 2026) === */` placé avant le pont bouton volant / le redimensionnement. Il enveloppe `nextStep()`/`resetAnimation()` sans les modifier ; Précédent = recommencer puis rejouer instantanément n−1 étapes (setTimeout neutralisés). Pour une **nouvelle** animation, préférer le vrai `renderStep(n)` décrit ci-dessus.
→ **Cette règle s'applique dès qu'un contenu est interactif pas-à-pas, pas seulement aux fichiers déjà nommés `animation-*.html`.** Dès qu'on ajoute un widget cliquable qui révèle du contenu étape par étape (ex. décomposition en facteurs premiers, division posée, etc.), il doit être créé comme un **vrai fichier séparé** dans un dossier `animations/` du chapitre, avec les 4 boutons ci-dessus, puis appelé par `<iframe>` dans `cours.html` **et** dans la présentation COURSPRESENTATION correspondante — jamais codé en CSS/JS dupliqué directement dans `cours.html` ou dans la présentation.
→ Erreur commise (sept. 2026, chapitre3 4e) : un widget de décomposition en facteurs premiers a d'abord été codé en inline (CSS + JS collés dans `cours.html`, puis recopiés à la main dans la présentation) avec un seul bouton "Suivant", puis avec 4 boutons mais toujours inline — au lieu d'être une vraie animation dans `animations/`. Corrigé en extrayant le tout dans `animations/animation-decomposition-facteurs-premiers.html` (même patron que `6°/chapitre01 - Les nombres entiers/animations/animation-decomposition.html`), appelé par iframe des deux côtés.
→ En cas de doute sur l'état d'un chapitre existant, se référer en priorité aux chapitres les plus récemment repris avec les conventions actuelles (ex. les premiers chapitres de chaque niveau retravaillés en 2026), pas aux anciens chapitres non encore mis à jour — ces derniers peuvent contenir des patrons obsolètes (ex. widget à un seul bouton) qu'il ne faut pas reproduire.

**6. Animations compas — règles absolues** (juin 2026, long à corriger)
→ Le compas ne se referme **jamais** pendant une animation. L'écartement, une fois pris, reste constant jusqu'au prochain "prise d'écartement" explicite.
→ Séquence correcte pour le symétrique avec compas seul (arcs en A puis en B) :
1. Pointe en A, **ouvrir** jusqu'à M (`compassOpen`) — montre la prise d'écartement AM
2. **Pivoter** autour de A à écartement constant (`compassPivot`) — jamais `compassMove` pour un pivot
3. Tracer l'arc en A (`compassSweep`)
4. **Transporter** de A→B en gardant la même direction (dxA, dyA = direction fin d'arc A) — écartement R_A constant
5. En B, **ajuster** la mine de sa direction vers M (`compassMove(B, penAtB, B, M)`) — montre la prise d'écartement BM
6. **Pivoter** autour de B à écartement constant R_B (`compassPivot`)
7. Tracer l'arc en B (`compassSweep`)

→ Pourquoi `compassMove` est interdit pour les pivots : interpole la position en ligne droite (corde < arc) → écartement diminue → compas semble se refermer. `compassPivot` interpole l'angle → écartement exactement constant.
```javascript
async function compassPivot(tip, radius, a1, a2, duration) {
    const N = 50;
    for (let i = 0; i <= N; i++) {
        const angle = a1 + (a2 - a1) * (i / N);
        setCompass(tip, { x: tip.x + radius * Math.cos(angle),
                          y: tip.y + radius * Math.sin(angle) });
        await sleep(duration / N);
    }
}
```
(Dupliquer avec le préfixe adapté : `eqCompassPivot`, `csCompassPivot`, etc.)

→ Séquence correcte équerre + compas :
1. Équerre le long de (d), glisse jusqu'à aligner avec M
2. Tracer la perpendiculaire (droite rouge pointillés **prolongée** au-delà de M et M')
3. **Ranger l'équerre EN PREMIER**, puis faire apparaître le codage de l'angle droit — jamais l'inverse
4. Compas : `compassOpen` de I vers M, `compassPivot`, `compassSweep`

**7. Calculs détaillés (`calcul-detail` / `calcul-etapes`) : soulignement, jamais surlignage** (sept. 2026, corrigé sept. 2026)
→ **Pas de boîte grise par ligne** : chaque ligne de calcul est un `<div class="step">` **simple, sans classe `calcul-detail`** sur le step lui-même. Mettre `calcul-detail` (ou toute autre classe de boîte définie en Règle n°10) sur chaque step individuel empile une boîte grise par ligne à l'intérieur de la boîte qui contient déjà l'exemple/le cours (ex. plusieurs cadres gris dans le cadre vert) — c'est une régression visuelle constatée et corrigée en sept. 2026 sur `Chapitre2_Pythagore_Partie1` et 14 autres présentations. La classe `calcul-detail` peut toujours servir de **wrapper englobant unique** autour de plusieurs `.step` simples si on veut un seul encadré visuel autour de tout le calcul (les lignes apparaissent alors les unes après les autres à l'intérieur de cette unique boîte).
→ Ce qu'on s'apprête à calculer se marque par un **soulignement rouge**, jamais par un fond jaune (`background-color: yellow` ou classe `.highlight`) :
```html
<span style="text-decoration: underline; text-decoration-color: red; text-decoration-thickness: 2px; text-underline-offset: 3px;">4 × 7</span>
```
→ **Jamais de ligne redondante** : ne jamais afficher deux fois la même expression (une fois normale, une fois soulignée). Le soulignement se pose directement sur la ligne qui affiche déjà le résultat du calcul précédent — chaque ligne montre un état nouveau.
→ **Regrouper les opérations indépendantes de même priorité sur une seule ligne** (ex. deux multiplications séparées et sans lien l'une avec l'autre) plutôt que de les traiter une par une sur des lignes séparées. **Exception** : dans un chapitre d'introduction/fondamental où la notion est vue pour la première fois (ex. `5°/chapitre01 - Priorites operatoires`), garder une étape par opération, même si elles sont indépendantes — l'enseignant peut demander explicitement ce rythme plus lent.
→ **Corrections de devoirs, DM et évaluations : une seule étape par ligne de calcul** (déc. 2026, demande expresse sur le DM 5e pixel art) : ne jamais effectuer deux opérations sur la même ligne, même indépendantes (ex. P = 18 ÷ 3 − 5 × 2 + 8 → P = 6 − 5 × 2 + 8 → P = 6 − 10 + 8). Une transformation (soustraction → addition de l'opposé) compte aussi comme une étape.
→ Si une valeur calculée reprend par coïncidence les mêmes chiffres qu'un nombre déjà présent ailleurs dans l'expression d'origine (ex. `2 − 12 = −10` qui tombe sur les mêmes chiffres qu'un `−10` déjà écrit plus loin dans l'expression), l'entourer de parenthèses `(−10)` pour montrer que c'est une valeur calculée, pas un reste recopié de l'expression de départ.
→ **Dans COURSPRESENTATION**, le soulignement doit apparaître **une étape après le texte** (le texte est visible immédiatement, le soulignement se révèle au clic suivant). Implémentation :
```css
.ul-reveal {
    text-decoration: underline;
    text-decoration-color: transparent;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
    transition: text-decoration-color 0.4s;
}
```
```html
<div class="step"><em>A</em> = <span class="ul-reveal ulg1">...</span></div>
<div class="step ul-trigger" data-target="ulg1" style="height:0;overflow:hidden;margin:0;padding:0;"></div>
```
Puis dans `updateSlide()` du script du chapitre, juste après la boucle qui bascule `.visible` sur les `.step` :
```js
currentSlide.querySelectorAll('.ul-trigger').forEach(t => {
    const active = t.classList.contains('visible');
    const grp = t.dataset.target;
    currentSlide.querySelectorAll('.' + grp).forEach(el => {
        el.style.textDecorationColor = active ? 'red' : 'transparent';
    });
});
```
→ Exemples de référence complets (aucune classe `calcul-detail` sur les steps individuels) : `MathsIORI/4°/chapitre1 - Les nombres relatifs/cours.html` (+ présentation `COURSPRESENTATION/4/Chapitre1_Nombres_Relatifs/`) et `MathsIORI/5°/chapitre01 - Priorites operatoires/cours.html` (+ présentation `COURSPRESENTATION/5/Chapitre1_Priorites_Operatoires/`).
→ Cette règle ne concerne que le marquage "ce qu'on calcule ensuite" dans une trace de calcul pas-à-pas. Un `.highlight` utilisé pour un tout autre usage (ex. suivre visuellement un même opérateur d'une ligne à l'autre, comme dans `4°/chapitre2 - Le theoreme de Pythagore partie 1`) n'est pas concerné et n'a pas besoin d'être changé.

**8. Bouton volant (contrôle flottant des animations) — COURSPRESENTATION uniquement** (sept. 2026)
→ **Ne concerne pas MathsIORI.** Dans MathsIORI, les animations gardent uniquement leurs 4 boutons propres (Règle n°5) ; le bouton volant n'a de sens qu'en présentation, où l'animation peut remplir tout l'écran et rendre ses propres boutons hors champ.
→ Système généralisé (sept. 2026, après une première version faite à la main uniquement pour `5/Chapitre2_Symetrie_Centrale`) : quand une iframe d'animation (`animations/*.html`) est visible dans la slide active d'une présentation, une petite barre flottante (◀ Préc. / Suiv. ▶ / 🔄 Reprendre) apparaît en superposition et pilote cette animation à distance, sans qu'on ait besoin de faire défiler jusqu'à ses propres boutons ni à ceux de la présentation.
→ **Fichiers partagés, jamais dupliqués par chapitre** :
  - `COURSPRESENTATION/floating-anim-controls.js` — logique complète (détection de l'iframe visible, création de la barre, envoi/réception des commandes). Un seul fichier pour toute la présentation.
  - `COURSPRESENTATION/styles.css` — bloc `#floatAnimCtrl` (déjà présent, ne pas le redupliquer dans un `<style>` de chapitre).
  - Chaque présentation ayant au moins une animation ajoute une seule ligne avant `</body>`, après son script de chapitre :
    ```html
    <script src="script-<nom>.js"></script>
    <script src="../../floating-anim-controls.js"></script>
    ```
    (deux niveaux à remonter, comme pour `styles.css`). Aucune autre modification de la présentation n'est nécessaire — pas de CSS, pas de div, pas de script inline : `floating-anim-controls.js` injecte lui-même la barre dans le DOM.
→ **Protocole postMessage** entre la présentation (page parente) et chaque animation (iframe) :
  - Présentation → animation : `{ type: 'symAnimCmd', cmd: 'next'|'prev'|'reset'|'sync' }`
  - Animation → présentation : `{ type: 'symAnimState', nextText, nextDisabled, prevDisabled }`
  (noms historiques conservés depuis la première implémentation `Chapitre2_Symetrie_Centrale`, à garder pour toute nouvelle animation.)
→ **Chaque fichier `animations/*.html` de COURSPRESENTATION** doit avoir, avant `</body>`, le pont générique qui répond à ce protocole (voir le fichier ci-dessous en référence : il détecte les boutons précédent/suivant/reset par id connu, puis par attribut `onclick`, puis par le texte du bouton — fonctionne quels que soient les noms choisis dans l'animation, pas besoin d'adapter le snippet au cas par cas). Référence complète : `COURSPRESENTATION/4/Chapitre3_Fractions_Partie1/animations/animation-decomposition-facteurs-premiers.html` (dernier fichier ajouté, sept. 2026) ou n'importe quelle animation du dossier `COURSPRESENTATION` — les 44 fichiers existants au sept. 2026 l'ont tous.
→ **Nouvelle animation créée après sept. 2026** : dès qu'un fichier `animations/*.html` est créé dans COURSPRESENTATION (jamais dans MathsIORI), lui ajouter ce pont dès sa création — ne pas attendre qu'on le demande (même logique que la Règle n°0).
→ Le côté MathsIORI de la même animation (copié à l'identique par ailleurs, Règle n°4) n'a pas besoin de ce pont — mais l'avoir ne pose aucun problème puisque `window.parent === window` fait sortir la fonction immédiatement quand l'animation n'est pas dans une iframe pilotée par une présentation.
→ Erreur commise avant la généralisation : le bouton volant avait été codé à la main, en dur, dans chaque présentation concernée (CSS + JS + HTML dans `Chapitre2_symetrie_presentation.html`), avec un sélecteur `iframe.sym-anim-frame` nécessitant d'ajouter une classe spécifique à chaque iframe — au lieu d'un sélecteur générique `iframe[src*="animations/"]` qui fonctionne sans toucher aux balises `<iframe>` existantes. Corrigé en extrayant tout dans `floating-anim-controls.js` (sélecteur générique) et en migrant `Chapitre2_Symetrie_Centrale` vers ce fichier partagé.

---

## MathsIORI — spécifique aux cours

**Au début d'une session de travail sur un `cours.html`**
→ Archiver d'abord la version actuelle, avec la date **et l'heure** (pas de suffixe a/b/c) :
```
Archives/MathsIORI/<niveau>°/chapitre<N> - <Nom>/cours_<YYYY-MM-DD>_<HHhMM>.html
```
Exemple : `Archives/MathsIORI/6°/chapitre10 - Les angles/cours_2026-05-06_14h32.html`

→ **Une seule archive par session de travail**, pas une à chaque modification. Si on enchaîne plusieurs modifications d'affilée sur le même chapitre dans la même session, on archive uniquement au début (avant la toute première modification). On réarchive seulement quand une **nouvelle session de travail** démarre sur ce chapitre (reprise un autre jour, ou après une interruption nette du travail).

**Numérotation des titres h2/h3**
→ `MathsIORI/styles.css` ajoute **automatiquement** le préfixe via CSS counter : `h2::before` → `I.`, `II.`... et `h3::before` → `1)`, `2)`...
→ Conséquence : les `<h2>` et `<h3>` dans `cours.html` ne doivent **jamais** contenir le préfixe en dur.
  - ✅ `<h2>Construction du symétrique d'un point</h2>`
  - ❌ `<h2>II. Construction du symétrique d'un point</h2>` → affiche "II. II. Construction…"

**Fiche « images à coller » (PDF à imprimer, à découper et coller dans le cahier)** (créé sept. 2026)
→ Dès qu'un `cours.html` contenant des images statiques (`images/*.png`, schémas/tableaux trop complexes à redessiner à la main) est terminé ou modifié, générer/mettre à jour automatiquement le PDF correspondant — **ne pas attendre qu'on le demande** (même principe que la Règle n°0).
→ Script réutilisable : `MathsIORI/build_a_coller_pdf.py "<dossier du chapitre>"`. Il lit toutes les `<img src="images/...">` du `cours.html` dans leur ordre d'apparition et génère le PDF.
→ **Une seule page A4, sans titre.** Chaque image entourée d'une bordure pointillée (guide de découpe) avec une petite marge intérieure.
→ Taille par défaut par image : largeur max ~420pt, hauteur max ~130pt → les images presque carrées (ex. cubes de numération) sont donc automatiquement plus petites que les images larges (tableaux, demi-droites graduées), pour rester proportionnées entre elles.
→ Si tout ne tient pas sur une page à taille normale, réduction **uniforme** de toutes les images (jamais de passage à une 2ᵉ page).
→ Réglage manuel possible image par image (`img_overrides` dans le script) si le rendu automatique ne convient pas pour un chapitre précis — cas vécu : chapitre 1 (6ème), 2 premières images réduites à la main.
→ Nom de sortie : `Chapitre_<N>_<niveau>_images_a_coller.pdf`, dans `MathsIORI/<niveau>°/Cours PDF/Chapitre <N> - <Nom>/A distribuer/`.
→ **Dossier `Cours PDF`** (oct. 2026) : `<niveau>°/Cours PDF/Chapitre <N> - <Nom>/` avec les sous-dossiers `Cours/`, `Activite/`, `Exercices/`, `A distribuer/`. Les PDF/DOCX imprimables à distribuer vont dans `A distribuer/`. **Plus de dossier `a distribuer/` dans les chapitres** (déc. 2026, supprimés) : chaque HTML va dans le sous-dossier standard du chapitre (`exercices/`, `activite/`, `evaluation/`, `animations/`, `quiz/`, `images/`), jamais à la racine du chapitre ni dans un dossier `devoirs/`. Les versions imprimables d'un cours (cours à trous, version élève) vont dans `Cours PDF/Chapitre <N> - <Nom>/Cours/`.
→ **PDF toujours à jour** (oct. 2026) : dès qu'un HTML est modifié (cours, exercices, activité, fiche…), régénérer aussi le(s) PDF correspondant(s) dans `<niveau>°/Cours PDF/Chapitre <N> - <Nom>/` (Cours/, Exercices/, Activite/, A distribuer/), sans attendre qu'on le demande. Cours : impression Chromium de `cours.html` via le bouton « Imprimer » d'`impression.js` (animations terminées et réduites), servi en http (pas file://). Si le cours change, refaire aussi la fiche « images à coller ». Un PDF ouvert sur le PC est verrouillé : demander de le fermer.
→ **Marges des PDF générés** (oct. 2026) : `page.pdf()` de Playwright met des marges à 0 par défaut si la page n'a pas de `@page { margin }` (cas de tous les `cours.html`) → texte coupé à l'impression. Toujours passer `margin={'top':'14mm','bottom':'14mm','left':'10mm','right':'10mm'}`. Pour les fiches/exercices avec leur propre `@page`, utiliser `@page { margin: 14mm 10mm; }` (10 mm en haut/bas est trop juste à l'impression).
→ **Bouton « 🖨️ Imprimer » obligatoire** (oct. 2026) : tout devoir, évaluation, interrogation ou test (sujet ET correction, `<niveau>°/Devoir/` et `chapitreXX/evaluation/`) doit avoir en haut de page `<div class="toolbar"><button onclick="window.print()">🖨️ Imprimer</button></div>`, masqué à l'impression (`@media print{ .toolbar{ display:none; } }`). L'ajouter dès la création, sans attendre qu'on le demande (oubli constaté sur le devoir 4e Calculs/Pythagore et 12 évaluations).
→ **Lettres en italique mathématique en calcul littéral** (oct. 2026, règle permanente — l'appliquer à tout nouveau contenu sans attendre qu'on le demande) : dans les exercices, devoirs, évaluations et automatismes, toute lettre désignant une variable, une inconnue ou une fonction (𝑥, 𝑦, 𝑎, 𝑏, 𝑛, 𝑡, ℎ, 𝑓, 𝑔, 𝑘…) s'écrit avec les caractères mathématiques Unicode italiques (minuscules U+1D44E à U+1D467, sauf h = ℎ U+210E), jamais en lettre simple (le x simple ressemble au signe ×). Ex. : 3𝑥 + 2𝑦, 𝑓(𝑥) = 5𝑥 − 3, « Soit 𝑓 la fonction… », « image de 5 par 𝑔 ». Ne pas les entourer de `<i>`/`<em>`/`.math` (double inclinaison). Restent droits : le signe ×, les unités (m, cm, km/h, s), les étiquettes de question (a), b.), « 3e », les noms d'expressions/points en majuscules (A = …). Automatismes 6e : « x » y est le signe de multiplication, ne pas convertir. Fichiers MathJax : ne rien changer. PDF générés sous Linux : forcer 'Latin Modern Math' sur ces caractères (sinon rendu sans-serif).
→ **Développements : appliquer directement la règle des signes** (oct. 2026) : dans les corrections de calcul littéral, ne jamais écrire −(−4) × 𝑎 ou + (−2) × 6 ; écrire directement + 4 × 𝑎, − 2 × 6. Ex. : −4(3 − 𝑎) = −4 × 3 + 4 × 𝑎 = −12 + 4𝑎.
→ **Racines carrées** (oct. 2026) : toujours utiliser la classe `.sqrt` de `styles.css` (`<span class="sqrt">36</span>`, sans caractère √ ni &radic; ; pour une somme, `<span class="sqrt">36 + 64</span>` sans parenthèses). Si la page ne charge pas `styles.css` (ex. automatismes), y recopier les règles `.sqrt` et `.sqrt:before`.
→ **Exercices en ligne = toujours une page HTML** (oct. 2026) : si des exercices mis en ligne n'existent qu'en PDF (ou iframe vers un PDF), les refaire en page HTML dans `exercices/` (`Exercices_<Nom>.html` + `Exercices_<Nom>_Correction.html`, sur le modèle de `6°/chapitre03 - Bases de geometrie/exercices/`, figures en SVG), mettre à jour classe-Xe.html, et ranger le PDF d'origine dans `Cours PDF/Chapitre <N> - <Nom>/Exercices/`.
→ Certains chapitres n'ont aucune image statique à coller (tout est en animations interactives, ex. chapitre07 - Les angles) : dans ce cas, rien à générer.

**🔒 Corrections d'évaluations et de devoirs = TOUJOURS CHIFFRÉES** (déc. 2026, règle absolue)
→ Pourquoi : le site est public (GitHub Pages) ; des élèves ont trouvé les corrections en remplaçant « Sujet » par « Correction » dans l'adresse. Le cadenas et `aPartirDu` cachent seulement le bouton, pas le fichier.
→ Concerne toute correction de `chapitreXX/evaluation/` et de `<niveau>°/Devoir/`. **Jamais de correction en clair dans le dépôt** (même un instant : l'historique git est public). Les corrections d'exercices restent en clair.
→ Version en clair (celle qu'on modifie) : `~/Documents/GitHub/Archives/corrections_en_clair/<même chemin>`. Après création ou modification : `CLE_MAITRE_FICHIER=../Archives/corrections_chiffrees_secret/cle_maitre_NE_PAS_PUBLIER.txt python3 outils/corrections_chiffrees.py chiffrer <clair> <fichier du dépôt>` (dans MathsIORI), puis `… cles` pour mettre à jour `cles.json`, et ajouter son code à `Archives/corrections_chiffrees_secret/codes_corrections.txt`. PDF de la correction : depuis la version en clair, jamais publié dans le dépôt.
→ Mise en ligne automatique : `.github/workflows/publier-corrections.yml` (toutes les 15 min) ajoute dans `cles.json` le code des corrections dont `aPartirDu` est passé ou dont le devoir a `correction: { actif: true }` ; elles s'ouvrent alors sans code. Clé maître = secret GitHub `CLE_MAITRE` (jamais dans le dépôt). Le code d'une correction (`… code <nom.html>`) permet à Anthony de l'ouvrir plus tôt en le donnant aux élèves.
→ Le nom du fichier sert à calculer le code : deux corrections ne doivent pas avoir le même nom de fichier (éviter `correction.html`).

**Évaluations (dossier `evaluation/`)** (créé sept. 2026)
→ Structure : `MathsIORI/<niveau>°/chapitre<N> - <Nom>/evaluation/Interrogation_<Nom>_Sujet.html` + `..._Correction.html`, sur le modèle de `6°/chapitre01 - Les nombres entiers/evaluation/`.
→ **Sobriété obligatoire** — ne pas ajouter, même par réflexe :
  - de titre de chapitre (`<h1>`) ni de ligne sous-titre du type « Interrogation · niveau · durée » : la page commence directement par l'encadré Nom/Classe/Date/Note ;
  - d'indications d'aide dans les consignes (ex. « aide-toi des carrés parfaits ») : l'énoncé reste sobre, sans donner la méthode ;
  - de pied de page établissement/enseignant.
→ **Laisser de la place pour écrire** : hauteur de cellule et sauts de ligne suffisants sous chaque question pour que l'élève pose son calcul, pas juste un blanc symbolique après le signe =.
→ **Notation identique au cours** : reprendre exactement les classes `.frac`/`.exposant`/`.sqrt` de `styles.css` (jamais de fraction en écriture inline `a/b`), et respecter la forme utilisée dans le cours pour une opération donnée (ex. un quotient de puissances `aⁿ/aᵖ` s'écrit en fraction, pas avec `÷`, car c'est ainsi que `cours.html` le présente).
→ Une question peut reprendre un exemple du cours (même énoncé, mêmes valeurs) si la notion a été vue ainsi en classe — dans ce cas, la placer en dernière question de l'exercice (la plus difficile), avec assez de place pour le développement.
→ **Marge d'impression obligatoire** (bug rencontré sept. 2026) : le bloc `@media print` doit toujours fixer explicitement `@page{ margin:10mm; }`, jamais laisser le navigateur appliquer sa marge d'impression par défaut. Sans cette règle, la marge du navigateur s'ajoute au `padding` du `.page`, ce qui double les marges à l'impression par rapport à l'aperçu écran. En conséquence, réduire le `padding` du `.page` en impression à une petite valeur (ex. `4mm`) puisque la vraie marge est désormais portée par `@page`. Patron :
```css
@media print{
  @page{ margin:10mm; }
  body{ background:#fff; padding:0; }
  .page{ box-shadow:none; border-radius:0; padding:4mm; }
}
```

---

## COURSPRESENTATION — spécifique aux présentations

**Présentations d'exercices** (nov. 2026) : une feuille d'exercices MathsIORI (+ sa correction) se présente en classe exercice par exercice, avec stylo et bouton « Correction » (touche C). Fichier autonome, marche hors ligne, généré par :
`python3 outils/generer_exercices.py <sujet.html> <correction.html> <niveau>/<ChapitreN_…>/exercices/<Nom>.html`
→ Sujet et correction : exercices dans des `<div class="exercice">` avec `<div class="exercice-titre">`, dans le même ordre. Images intégrées en base64.
→ Pour TOUTES les feuilles en ligne d'un coup (chapitres disponibles, exercices actifs dans les classe-Xe.html de MathsIORI) : `python3 outils/generer_tous_exercices.py` — génère tout et met à jour les liens « 📝 » de `index.html` (clé `exercices` des cartes). À relancer à chaque création ou modification d'une feuille ou de sa correction, comme les PDF.
→ Formats reconnus : `div.exercice` + `.exercice-titre`, ou un titre `<h2>Exercice N</h2>` dans un bloc (`div.bloc`…) ou suivi de ses éléments. Exercices appariés sujet/correction par leur numéro. Ce qui précède le 1er exercice (figure commune) est repris en tête de chaque exercice.

**Titre de la première diapo** (nov. 2026) : toujours `<h1>Chapitre N : Titre du chapitre</h1>`, avec le numéro du chapitre dans MathsIORI. À vérifier et corriger au fur et à mesure, à chaque fois qu'une présentation est créée ou modifiée. Restent à corriger (5e) : ch. 6 « Les triangles » et ch. 13 « Calcul littéral 1 » (sans numéro), ch. 8 (affiche « Chapitre 9 »).

**Références absolues (modèles à toujours relire avant de produire/corriger une présentation)** :
- Chapitre 11 Proportionnalité 4ᵉ (`COURSPRESENTATION/4/Chapitre11_Proportionnalite/`)
  - Source : `MathsIORI/4°/chapitre11 - Proportionnalite/cours.html`
  - Cible : `Chapitre_11_proportionnalite_presentation.html` + `script-proportionnalite.js`
- Chapitres 1 à 4 — 6ᵉ (`COURSPRESENTATION/6/Chapitre1_Nombres_Entiers/`, `Chapitre2_Gestion_De_Donnees/`, `Chapitre3_Bases_Geometrie/`, `Chapitre4_Nombres_Decimaux/`) — vérifiés et corrigés le 2026-07-21, servent aussi de modèle.

### Règle n°1 — Aucune initiative
La présentation contient **exactement** le même contenu que le cours : mêmes phrases, définitions, valeurs, exemples, SVG, animations, couleurs.
- Pas de reformulation, simplification, ajout d'explications, remplacement de valeurs, modification d'images/SVG.
- Si doute → poser une question, ne **jamais** improviser.

### Règle n°2 — Découpage en slides
**Une slide par titre.** Chaque nouveau titre (`h2`, `h3`, `h4`) démarre une nouvelle slide, **sauf le premier sous-titre qui suit immédiatement son parent sans contenu intercalaire** (dans ce cas il partage la slide du parent).
> Si du contenu (intro, exemple, définition…) se glisse entre le `h2` et son premier `h3`, le `h2` reste seul sur sa slide avec ce contenu, et le `h3` démarre une nouvelle slide. Idem entre `h3` et premier `h4`.

Exemple concret (Chapitre 11) :
| Slide | Titres présents |
|---|---|
| 1 | `h1` Titre du chapitre |
| 2 | `h2` I. + `h3` 1) |
| 3 | `h3` 2) |
| 4 | `h3` 3) |
| 5 | `h2` II. + intro (sans son h3, intro entre les deux) |
| 6 | `h3` 1) |
| 7 | `h3` 2) |
| 8 | `h2` III. + `h3` 1) |
| 9-10 | `h3` 2), 3) |
| 11 | `h3` 4) + `h4` a) |
| 12 | `h4` b) |
| 13 | `h3` 5) |

Numérotation en dur dans le HTML de la présentation (contrairement à MathsIORI) :
- `h2` → `I.`, `II.`, `III.` (chiffres romains)
- `h3` → `1)`, `2)`, `3)` (réinitialisé à chaque `h2`)
- `h4` → `a)`, `b)`... (numérotation conservée du cours)

### Règle n°3 — Apparition étape par étape
Le contenu apparaît **phrase par phrase / bloc par bloc** à la flèche droite ou Espace.
> ⚠️ **OBLIGATION ABSOLUE** : chaque phrase dans son propre `<div class="step">`. Toujours. Sans exception. Ne jamais regrouper deux phrases dans un même step. C'est la règle la plus importante de toute la présentation.

- Chaque phrase / bloc logique distinct = `<div class="step">…</div>`
- **Calcul (étapes de calcul)** : chaque ligne d'égalité = un `<div class="step">` séparé, **sans classe de boîte** (`calcul-detail` ou autre) sur les steps individuels — sinon chaque ligne empile sa propre boîte grise à l'intérieur de la boîte (verte/etc.) qui contient déjà l'exemple ("cadres gris dans le cadre vert"). Une classe de boîte ne peut être posée qu'une seule fois, comme **wrapper englobant** autour de plusieurs `.step` simples, si on veut un seul encadré visuel autour de tout le calcul. Voir détail complet en section « 7. Calculs détaillés » ci-dessus.
- **Chaîne d'égalités inline** (ex. `a/b = a×k/b×k = c/d`) : première fraction dans le step parent, puis chaque terme après `=` dans un `<span class="step-inline">`.
- **Méthode** : intro = un step, puis chaque item de liste = un step séparé (`<ol start="N">` pour la numérotation).
- **Propriété** : intro = un step, chaque règle/puce = un step séparé.
- **Remarque** : deux phrases distinctes = deux steps.
- **Exercice** : énoncé = un step, chaque question/puce = un step séparé.
- **Règle absolue** : un `<br><br>` ou `<br>` entre deux phrases = signal de deux steps distincts.
- Pour faire apparaître un mot précis dans une phrase déjà visible (résultat numérique en vert) : `<span class="step-inline" style="color:green;"><strong>X</strong></span>`.

CSS minimal (en complément de `../../styles.css`) :
```css
.step-inline { opacity: 0; transition: opacity 0.5s; }
.step-inline.visible { opacity: 1; }
tr.step { display: table-row !important; opacity: 0; transition: opacity 0.5s; }
tr.step.visible { opacity: 1; }
.anim-fullbleed { display: block; width: 100%; }
```

### Règle n°4 — Animations interactives identiques
Tous les SVG, boutons, fonctions d'animation du cours sont **recopiés à l'identique** : mêmes IDs, coordonnées, couleurs, JS. Aucune simplification.
- Animations synchronisées aux steps (ex. pilules de coefficient) : steps invisibles déclencheurs `<div class="step pilule-trigger" data-pid="1" style="height:0;overflow:hidden;margin:0;padding:0;"></div>`, puis dans `updateSlide` compter les `.pilule-trigger.visible` et appeler `syncPiluleAnim(n)`.
- Animations indépendantes (graphique, produit en croix) gardent leurs boutons interactifs, fonctionnent comme dans le cours.
- Squelette de boutons obligatoire : voir section « Règles communes » n°5 ci-dessus — toute animation MathsIORI qui suit ce patron doit être copiée telle quelle ici.

### Règle n°5 — Architecture des fichiers
```
COURSPRESENTATION/
├── styles.css                          ← feuille commune
├── <niveau>/                           ← 3, 4, 5, 6
│   └── Chapitre<N>_<Nom>/
│       ├── Chapitre_<N>_<nom>_presentation.html
│       └── script-<nom>.js

Archives/COURSPRESENTATION/                  ← dossier séparé, au même niveau que MathsIORI/ et COURSPRESENTATION/
└── <niveau>/
    └── Chapitre<N>_<Nom>/
        ├── Chapitre_<N>_<nom>_presentation_<YYYY-MM-DD>_<HHhMM>.html
        └── script-<nom>_<YYYY-MM-DD>_<HHhMM>.js
```
Chemin CSS dans le HTML : `<link rel="stylesheet" href="../../styles.css">` (deux niveaux à remonter).

### Règle n°6 — Squelette HTML obligatoire
```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Chapitre N - Nom</title>
    <link rel="stylesheet" href="../../styles.css">
    <style>
        /* CSS minimal de la règle 3 */
    </style>
</head>
<body>
    <div class="container">
        <div class="content">

            <div class="slide active">
                <h1>Chapitre N : Nom</h1>
            </div>

            <div class="slide">
                <h2>I. ...</h2>
                <h3>1) ...</h3>
                <div class="definition">
                    <div class="step">…</div>
                </div>
                <div class="example">
                    <div class="step">…</div>
                </div>
            </div>

            <!-- … autres slides … -->

        </div>

        <div class="controls">
            <div class="controls-left">
                <button id="prevBtn" onclick="changeSlide(-1)">← Précédent</button>
                <button class="btn-reset" onclick="resetSlide()">⟲</button>
            </div>
            <div class="progress">
                <span><span id="currentSlide">1</span> / <span id="totalSlides">N</span></span>
                <span class="step-indicator" id="stepIndicator"></span>
            </div>
            <div class="controls-right">
                <button class="btn-menu" onclick="openMenu()">📋 Menu</button>
                <button class="btn-menu" onclick="openHelp()">❓ Aide</button>
                <button id="nextBtn" onclick="changeSlide(1)">Suivant →</button>
            </div>
        </div>
    </div>

    <div class="slide-menu" id="slideMenu">
        <div class="menu-content">
            <h2>Sélectionner une diapositive</h2>
            <div class="slide-list" id="slideList"></div>
            <button class="close-menu" onclick="closeMenu()">Fermer</button>
        </div>
    </div>

    <div class="help-overlay" id="helpOverlay">
        <div class="help-content">
            <h2>Raccourcis clavier</h2>
            <ul>
                <li><kbd>→</kbd> ou <kbd>Espace</kbd> : Étape/Slide suivante</li>
                <li><kbd>←</kbd> : Étape/Slide précédente</li>
                <li><kbd>M</kbd> : Ouvrir le menu des slides</li>
                <li><kbd>R</kbd> : Réinitialiser la slide actuelle</li>
                <li><kbd>H</kbd> ou <kbd>?</kbd> : Afficher cette aide</li>
                <li><kbd>Échap</kbd> : Fermer les menus</li>
            </ul>
            <button class="close-menu" onclick="closeHelp()">Fermer</button>
        </div>
    </div>

    <script src="script-<nom>.js"></script>
</body>
</html>
```

### Règle n°7 — Squelette du script JS
Toujours présent, structure identique d'un chapitre à l'autre. Copier depuis `COURSPRESENTATION/4/Chapitre11_Proportionnalite/script-proportionnalite.js` puis adapter :
- `slideTitles` (un titre par slide, dans l'ordre)
- Les fonctions d'animations spécifiques (`init...`, `show...`, `reset...`, `sync...`)
- Tout le reste (navigation, raccourcis clavier, menu, aide) reste **identique mot pour mot**.

### Règle n°8 — Au début d'une session de travail : archiver (les deux fichiers)
**S'applique aux DEUX fichiers : présentation ET cours source.**

Structure archive COURSPRESENTATION (date **et heure** dans le nom de fichier, pas de suffixe a/b/c) :
```
Archives/COURSPRESENTATION/<niveau>/Chapitre<N>_<Nom>/
    Chapitre_<N>_<nom>_presentation_<YYYY-MM-DD>_<HHhMM>.html
    script-<nom>_<YYYY-MM-DD>_<HHhMM>.js
```
Exemple : `Archives/COURSPRESENTATION/6/Chapitre10_Angles/Chapitre_10_angles_presentation_2026-05-06_14h32.html`

Structure archive MathsIORI : voir section « MathsIORI » ci-dessus.

→ **Une seule archive par session de travail** (au début, avant la première modification), pas une à chaque modification individuelle — voir section « MathsIORI » ci-dessus pour le détail de cette règle, qui s'applique identiquement ici.

> **Erreur commise (mai 2026)** : cours.html modifié sans archive → impossible de revenir à l'état précédent sans reconstruire manuellement. Archiver TOUJOURS les deux fichiers au début d'une session de modification.

### Règle n°9 — Workflow type pour produire une nouvelle présentation
1. Lire le fichier source `MathsIORI/<niveau>°/chapitre<N> - <Nom>/cours.html`.
2. Si une présentation existe déjà → l'archiver d'abord.
3. Créer le dossier `COURSPRESENTATION/<niveau>/Chapitre<N>_<Nom>/`.
4. Découper le contenu en slides selon la règle n°2.
5. Copier-coller chaque section, en encapsulant chaque phrase/bloc dans un `<div class="step">` (règle n°3).
6. Recopier à l'identique SVG / animations / boutons / fonctions JS (règle n°4).
7. Créer `script-<nom>.js` à partir du modèle, mettre à jour `slideTitles`, porter les animations spécifiques.
8. Vérifier visuellement que rien n'a été ajouté/retiré par rapport au cours.

### Règle n°10 — Classes CSS disponibles dans styles.css
Classes de boîtes définies dans `COURSPRESENTATION/styles.css` (`font-size: 2.5em`, fond coloré, bordure gauche). Utiliser **uniquement** ces classes — jamais en inventer une nouvelle sans l'ajouter en même temps dans `styles.css` :

| Classe | Fond | Bordure | Texte | Usage |
|---|---|---|---|---|
| `.definition` | bleu clair `#d4ebf7` | bleu `#2980b9` | bleu | Définitions |
| `.example` | vert clair `#e8f8f0` | vert `#27ae60` | noir | Exemples |
| `.important` | jaune `#fff3b8` | orange `#f39c12` | bleu | Points importants |
| `.remarque` | gris clair `#e8e8e8` | gris `#555` | noir | Remarques |
| `.method` | gris `#c8c8c8` | noir `#000` | noir | Méthodes |
| `.calcul-detail` | gris `#f0f0f0` | gris `#7f8c8d` | noir | Détails de calcul |
| `.property` | jaune `#fff3b8` | orange `#e67e22` | bleu | Propriétés |
| `.exercice` | rose `#fce4ec` | rose foncé `#c2185b` | noir | Exercices |

> **Erreur courante (Chapitre 12, mai 2026)** : `.property` utilisée dans le HTML sans être définie dans le CSS → texte minuscule. Toujours vérifier que la classe HTML existe dans `styles.css`.

### Règle n°11 — Numérotation des titres h2/h3 : deux CSS différents
- **MathsIORI** : préfixe ajouté automatiquement par CSS counter → jamais de préfixe en dur dans `cours.html` (voir section « MathsIORI » ci-dessus).
- **COURSPRESENTATION** : aucun CSS counter → le préfixe **doit** être écrit en dur dans le HTML de la présentation.
  - ✅ `<h2>II. Construction du symétrique d'un point</h2>`
  - ❌ `<h2>Construction du symétrique d'un point</h2>` → titre sans numéro

> **Erreur commise (juin 2026)** : chapitre 12, les h2/h3 de `cours.html` écrits avec préfixes en dur → doublon visible ("III. III. Construction…").

---

## Erreurs fréquentes supplémentaires (COURSPRESENTATION uniquement)

**1. Bouton "Étape suivante" qui disparaît hors écran**
→ Quand une animation révèle plusieurs `calcul-detail` successifs (ex. résolution d'équation), le bouton doit se déplacer physiquement dans le DOM après chaque nouvelle étape.
→ Patron : `id` sur le conteneur du bouton (ex. `s3btnContainer`) et sur chaque étape (`s3step0`, `s3step1`…). Dans `nextStepX()`, après affichage de l'étape, `el.after(btnContainer)`. Scroller avec `el.scrollIntoView({ behavior: 'smooth', block: 'center' })`. Dans `resetSolveX()`, remettre le bouton avant la première étape (`step0.before(btnContainer)`).

**2. Numéros de liste `<ol>` coupés par la bordure gauche des boîtes**
→ `padding-left: 80px` sur `ul` ET `ol` dans `styles.css`. Ne jamais réduire cette valeur.

**3. Titre `h2` combiné (`— N) Mot`) qui se coupe mal à la ligne**
→ Quand le libellé après le tiret est court (un mot), le navigateur peut couper entre le numéro `N)` et son mot.
→ Remplacer l'espace par une espace insécable : `— 1)&nbsp;Définitions`.

---

## Ce qu'il ne faut JAMAIS faire (COURSPRESENTATION)
- Ajouter du contenu absent du cours (exemples, définitions, transitions, slides de récap, "à retenir"…).
- Reformuler ou raccourcir des phrases.
- Remplacer un SVG par une version simplifiée.
- Changer les couleurs ou la typographie.
- Ajouter des slides de plan / sommaire / conclusion absentes du cours.
- Modifier la numérotation des sections par rapport au cours.
- Oublier d'archiver avant modification.

- Angles : `.angle` = chapeau fin en deux traits (::before et ::after, rotate ±11°), défini dans styles.css (MathsIORI et COURSPRESENTATION) et recopié en ligne dans les pages autonomes. Ne plus utiliser le « ^ » agrandi.
- Regénération automatique : un hook `post-commit` dans `MathsIORI/.git/hooks/` relance `outils/generer_tous_exercices.py` à chaque commit de MathsIORI touchant des exercices, une page classe-*.html ou styles.css (log : /tmp/generer_exercices.log).

## ✅ Checklist avant de livrer une page imprimable (exercices, correction, activité, évaluation, fiche à distribuer) — nov. 2026
À relire à CHAQUE nouvelle page, avant de générer le PDF :
1. `<script src="../../../impression.js"></script>` juste avant `</body>` (bouton « Imprimer » + lien « ← Retour » masqué à l'impression).
2. PDF : vérifier avec `pdftotext` que « Retour au » n'apparaît pas en haut de la page 1.
3. Figures géométriques : un point d'intersection n'est PAS marqué ; tout autre point est marqué d'une croix (×), jamais d'un rond.
4. Démonstrations « en deux étapes » : vérifier qu'il n'existe pas de chemin direct en une étape (ex. angle donné et angle cherché correspondants ou alternes-internes).
5. Pythagore : figure à main levée dans les corrections, jamais l'étiquette « figure à main levée » côté élève.
6. Angles : `<span class="angle">ABC</span>` (chapeau fin défini dans styles.css), pas de « ^ » agrandi.
7. Après modification : PDF dans `Cours PDF/…`, puis `python3 outils/generer_tous_exercices.py` dans COURSPRESENTATION si la fiche est en ligne.
8. **Différenciation (règle permanente, nov. 2026)** : pour chaque nouvelle fiche d'exercices, penser aux élèves en difficulté et PROPOSER systématiquement une version « coup de pouce » `<Nom>_Aide.html` (mêmes numéros d'exercices, même titre, figures colorées : droites/éléments clés en couleur, éléments à comparer de la même couleur, rédaction à trous sur le modèle du cours, démonstrations découpées en « Étape 1 / Étape 2 »), imprimée en cartes à découper (1 jeu par classe) ; elle donne automatiquement le bouton « 💡 Coup de pouce » dans COURSPRESENTATION. Proposer aussi le `proprietes.html` du chapitre (bouton « 📘 Propriétés »).
- Vocabulaire (6e et suivants) : dans les programmes de construction, écrire « Place un point A appartenant au segment [CD] / à la droite (d) » et jamais « sur le segment / sur la droite ».
- Bouton « 📘 Propriétés » (touche R) dans les présentations d'exercices : ajouté automatiquement par le générateur si le dossier du chapitre contient `proprietes.html` (fragment HTML : <h2> + <p>). Exemple : `5/Chapitre4_Angles_Parallelisme/proprietes.html`. Fichier côté COURSPRESENTATION uniquement (pas visible des élèves).
- Règle (nov. 2026) : quand une feuille d'exercices s'appuie sur des propriétés/définitions du cours, PROPOSER à Anthony de créer le proprietes.html du chapitre (sans attendre qu'il le demande).
- Bouton « 💡 Coup de pouce » (touche A) : ajouté automatiquement si un fichier <sujet>_Aide.html existe à côté du sujet dans MathsIORI (mêmes numéros d'exercices) ; il remplace l'énoncé par l'énoncé guidé (trames, figures colorées).
- Différenciation (règle permanente) : à chaque nouvelle feuille d'exercices, proposer la version « coup de pouce » (_Aide.html) et le proprietes.html du chapitre (voir checklist du CLAUDE.md de MathsIORI).
- Brouillon (stylo.js, bouton 📝 / touche B) : feuille plein écran par-dessus la diapo, fonds blanc/petits carreaux/Seyès/repère, plusieurs pages, mêmes outils d'écriture ; un brouillon commun à toute la présentation, gardé tant que la page est ouverte.
- Captures d'exercices (générateur, présentations d'exercices) : Cmd+V colle une capture d'écran, bouton « 📸 Capture » = capture d'onglet/fenêtre + recadrage ; chaque capture devient une diapo « Capture N » (menu, stylo, zone d'écriture, 🗑 Supprimer), enregistrée dans IndexedDB du navigateur (base presentations-captures, clé captures:<chemin>).
- Règle (nov. 2026, oubli constaté sur la trigo 3e) : dès qu'on touche une présentation de cours, même pour une petite modification, comparer TOUTE la présentation avec son cours.html (règles 1, 2 et 3 : contenu identique, découpage, un step par ligne) et signaler/corriger les écarts, pas seulement la partie demandée.
- Stylo dans les automatismes (nov. 2026) : MathsIORI/stylo.js est une COPIE de COURSPRESENTATION/stylo.js, chargée par automatismes/<niveau>-automatisme.html (zone .sheet marquée data-stylo). Toute modification de stylo.js doit être recopiée dans les deux dépôts.
