// Script commun pour toutes les pages classe-*.html
// Génération automatique des chapitres depuis la configuration

// La configuration des chapitres doit être définie avant d'inclure ce script
// via une variable globale : window.configChapitres

document.addEventListener('DOMContentLoaded', function() {
    console.log('[classe-page.js] Script chargé');

    if (typeof configChapitres === 'undefined') {
        console.error('Configuration des chapitres non trouvée. Définissez window.configChapitres avant d\'inclure ce script.');
        return;
    }

    console.log('[classe-page.js] Configuration trouvée:', configChapitres);

    const container = document.getElementById('chaptersContainer');

    if (!container) {
        console.error('Element #chaptersContainer non trouvé dans la page.');
        return;
    }

    // Option « aPartirDu » ("AAAA-MM-JJ" ou "AAAA-MM-JJTHH:MM", heure locale) sur un item (exercice, activité,
    // évaluation, quiz) : l'item n'apparaît dans le menu qu'à partir de cette date / heure (ex. une correction).
    // Option « cachee: true » : l'item est masqué tant qu'on ne la passe pas à false (activation manuelle).
    function itemVisible(it) {
        if (!it) return true;
        if (it.cachee) return false;
        if (!it.aPartirDu) return true;
        return new Date() >= new Date(it.aPartirDu.indexOf('T') > 0 ? it.aPartirDu : it.aPartirDu + 'T00:00:00');
    }
    ['activites', 'exercices', 'evaluations', 'quiz'].forEach(function (k) {
        Object.keys(configChapitres).forEach(function (c) {
            const bloc = configChapitres[c][k];
            if (bloc && Array.isArray(bloc.items)) bloc.items = bloc.items.filter(itemVisible);
        });
    });

    // Devoirs : « aPartirDu » sur sujet ou correction → actif automatiquement à partir de cette date / heure
    if (typeof configDevoirs !== 'undefined' && Array.isArray(configDevoirs)) {
        configDevoirs.forEach(function (d) {
            ['sujet', 'correction'].forEach(function (k) {
                if (d[k] && !d[k].actif && d[k].aPartirDu && itemVisible({ aPartirDu: d[k].aPartirDu })) d[k].actif = true;
            });
        });
    }

    // Devoirs multi-chapitres (optionnel) : window.configDevoirs = [{ titre, chapitres:[1,2], sujet:{actif,fichier}, correction:{actif,fichier} }]
    const devoirsVisibles = (typeof configDevoirs !== 'undefined' && Array.isArray(configDevoirs))
        ? configDevoirs.filter(d => (d.sujet && d.sujet.actif) || (d.correction && d.correction.actif))
        : [];

    // Filtrer uniquement les chapitres disponibles
    const chapitresDisponibles = Object.keys(configChapitres).filter(key => configChapitres[key].disponible);

    chapitresDisponibles.forEach((key, index) => {
        const chapitre = configChapitres[key];
        const chapitreNum = index + 1;

        // Créer l'élément du chapitre
        const card = document.createElement('div');
        card.className = 'chapter-card';

        // Bouton cours (ne pas afficher si inactif et fichier vide)
        let coursBtn = '';
        if (chapitre.cours.actif) {
            coursBtn = `<a href="${chapitre.cours.fichier}" class="action-button cours">📖 Cours</a>`;
        } else if (chapitre.cours.fichier) {
            coursBtn = `<span class="action-button cours disabled">📖 Cours</span>`;
        }


        // Menu déroulant activités (fiches d'activité indépendantes, à côté du cours)
        let activitesBtn = '';
        if (chapitre.activites && chapitre.activites.actif && chapitre.activites.items.length > 0) {
            const activitesItems = chapitre.activites.items.map(act =>
                `<a href="${act.fichier}" class="dropdown-item activites-item">🧩 ${act.titre}</a>`
            ).join('');

            activitesBtn = `
                <div class="dropdown-wrapper">
                    <button class="action-button activites">
                        🧩 Activité <span class="dropdown-arrow">▼</span>
                    </button>
                    <div class="dropdown-menu">
                        ${activitesItems}
                    </div>
                </div>
            `;
        }

        // Menu déroulant exercices ou activité (pour Scratch)
        let exercicesBtn = '';
        if (chapitre.activite) {
            // Mode Scratch : bouton Activité
            if (chapitre.activite.actif) {
                console.log('[classe-page.js] Génération lien activité:', chapitre.activite.fichier);
                exercicesBtn = `<a href="${chapitre.activite.fichier}" class="action-button exercices">🎨 Activité</a>`;
            } else {
                exercicesBtn = `<span class="action-button exercices disabled">🎨 Activité</span>`;
            }
        } else if (chapitre.exercices && chapitre.exercices.actif && chapitre.exercices.items.length > 0) {
            const exercicesItems = chapitre.exercices.items.map(exo =>
                `<a href="${exo.fichier}" class="dropdown-item exercices-item">✏️ ${exo.titre}</a>`
            ).join('');

            exercicesBtn = `
                <div class="dropdown-wrapper">
                    <button class="action-button exercices">
                        ✏️ Exercices <span class="dropdown-arrow">▼</span>
                    </button>
                    <div class="dropdown-menu">
                        ${exercicesItems}
                    </div>
                </div>
            `;
        }
        // Si aucun exercice actif n'existe, on n'affiche rien (pas d'icône grisée)

        // Menu déroulant évaluations (sujet + correction)
        let evaluationsBtn = '';
        if (chapitre.evaluations && chapitre.evaluations.actif && chapitre.evaluations.items.length > 0) {
            const evaluationsItems = chapitre.evaluations.items.map(ev =>
                `<a href="${ev.fichier}" class="dropdown-item evaluations-item">📝 ${ev.titre}</a>`
            ).join('');

            evaluationsBtn = `
                <div class="dropdown-wrapper">
                    <button class="action-button evaluations">
                        📝 Évaluations <span class="dropdown-arrow">▼</span>
                    </button>
                    <div class="dropdown-menu">
                        ${evaluationsItems}
                    </div>
                </div>
            `;
        }
        // Si aucune évaluation active n'existe, on n'affiche rien (pas d'icône grisée)

        // Menu déroulant quiz ou correction (pour Scratch)
        let quizBtn = '';
        if (chapitre.correction) {
            // Mode Scratch : bouton Correction
            if (chapitre.correction.actif) {
                quizBtn = `<a href="${chapitre.correction.fichier}" class="action-button quiz">✅ Correction</a>`;
            } else {
                quizBtn = `<span class="action-button quiz disabled">✅ Correction</span>`;
            }
        } else if (chapitre.quiz && chapitre.quiz.actif && chapitre.quiz.items.length > 0) {
            const quizItems = chapitre.quiz.items.map(q =>
                `<a href="${q.fichier}" class="dropdown-item quiz-item">🎯 ${q.titre}</a>`
            ).join('');

            quizBtn = `
                <div class="dropdown-wrapper">
                    <button class="action-button quiz">
                        🎯 Quiz <span class="dropdown-arrow">▼</span>
                    </button>
                    <div class="dropdown-menu">
                        ${quizItems}
                    </div>
                </div>
            `;
        }
        // Si aucun quiz actif n'existe, on n'affiche rien (pas d'icône grisée)

        // Bouton événement
        let evenementBtn = '';
        if (chapitre.evenement && chapitre.evenement.actif) {
            // Nouveau format avec items (plusieurs fichiers)
            if (chapitre.evenement.items && chapitre.evenement.items.length > 0) {
                const evenementItems = chapitre.evenement.items.map(evt =>
                    `<a href="${evt.fichier}" class="dropdown-item evenement-item">📄 ${evt.titre}</a>`
                ).join('');

                evenementBtn = `
                    <div class="dropdown-wrapper">
                        <button class="action-button evenement">
                            📅 ${chapitre.evenement.titre} <span class="dropdown-arrow">▼</span>
                        </button>
                        <div class="dropdown-menu">
                            ${evenementItems}
                        </div>
                    </div>
                `;
            }
            // Ancien format avec un seul fichier (compatibilité)
            else if (chapitre.evenement.fichier) {
                evenementBtn = `<a href="${chapitre.evenement.fichier}" class="action-button evenement">📅 ${chapitre.evenement.titre}</a>`;
            }
        }

        // Lien vers les devoirs qui portent sur ce chapitre
        const numChap = parseInt(key.replace('chapitre', ''), 10);
        const devoirsLies = devoirsVisibles
            .map((d, i) => ({ d, i }))
            .filter(o => (o.d.chapitres || []).includes(numChap));
        const devoirsLien = devoirsLies.length
            ? `<div class="chapter-devoirs">${devoirsLies.map(o => `<a href="#devoir-${o.i}">📝 Devoir : ${o.d.titre}</a>`).join(' ')}</div>`
            : '';

        card.innerHTML = `
            <div class="chapter-number">${chapitreNum}</div>
            <div class="chapter-header">
                <div class="chapter-title">
                    <span class="emoji">${chapitre.emoji}</span>${chapitre.titre}
                </div>
                <div class="chapter-desc">${chapitre.description}</div>
            </div>
            <div class="chapter-actions">
                ${coursBtn}
                ${activitesBtn}
                ${exercicesBtn}
                ${evaluationsBtn}
                ${quizBtn}
                ${evenementBtn}
            </div>
            ${devoirsLien}
        `;

        container.appendChild(card);
    });

    // Sections « Devoirs » et « Semaine intense » : même présentation (cartes Sujet / Correction)
    // configSemaineIntense (optionnel) : [{ titre, description, sujet:{actif,fichier}, correction:{actif,fichier} }]
    let ancre = container;
    function afficherSection(liste, titreSection, emoji, prefixeId, descDefaut) {
        if (liste.length === 0) return;
        const titre = document.createElement('h2');
        titre.className = 'devoirs-titre';
        titre.textContent = titreSection;
        const zone = document.createElement('div');
        zone.className = 'chapters devoirs';

        liste.forEach((d, i) => {
            const chips = (d.chapitres || []).map(n => {
                const c = configChapitres['chapitre' + n];
                const label = c ? `Ch. ${n} · ${c.titre}` : `Ch. ${n}`;
                return (c && c.disponible && c.cours && c.cours.actif)
                    ? `<a class="devoir-chip" href="${c.cours.fichier}">${label}</a>`
                    : `<span class="devoir-chip">${label}</span>`;
            }).join('');
            const bouton = (o, txt) => {
                if (!o || !o.fichier) return '';
                return o.actif
                    ? `<a href="${o.fichier}" class="action-button evaluations">${txt}</a>`
                    : `<span class="action-button evaluations disabled">🔒 ${txt.replace(/^\S+\s/, '')}</span>`;
            };
            const card = document.createElement('div');
            card.className = 'chapter-card devoir-card';
            card.id = prefixeId + i;
            card.innerHTML = `
                <div class="chapter-header">
                    <div class="chapter-title"><span class="emoji">${emoji}</span>${d.titre}</div>
                    <div class="chapter-desc">${d.description || descDefaut}</div>
                </div>
                ${chips ? `<div class="devoir-chips">${chips}</div>` : ''}
                <div class="chapter-actions">
                    ${bouton(d.sujet, '📄 Sujet')}
                    ${bouton(d.correction, '✅ Correction')}
                </div>
            `;
            zone.appendChild(card);
        });

        ancre.after(titre, zone);
        ancre = zone;
    }

    afficherSection(devoirsVisibles, '📝 Devoirs', '📝', 'devoir-', 'Devoir sur plusieurs chapitres');

    // option « aPartirDu » ("AAAA-MM-JJTHH:MM", heure locale) sur une carte : masquée avant cette date/heure
    const semainesIntenses = (typeof configSemaineIntense !== 'undefined' && Array.isArray(configSemaineIntense))
        ? configSemaineIntense.filter(d => (!d.aPartirDu || new Date() >= new Date(d.aPartirDu))
            && ((d.sujet && d.sujet.actif) || (d.correction && d.correction.actif)))
        : [];
    afficherSection(semainesIntenses, '🎯 Semaine intense', '🎯', 'semaine-intense-', 'Préparation au DNB');

    // Bandeau d'annonce en haut de page pour les devoirs marqués « alerte: true »
    // (option « date » : texte libre affiché dans le bandeau, ex. "jeudi 8 octobre")
    // option « diffusion » ("AAAA-MM-JJ") : le bandeau ne s'affiche que pendant 7 jours à partir de cette date
    devoirsVisibles.forEach((d, i) => {
        if (!d.alerte) return;
        if (d.diffusion) {
            const debut = new Date(d.diffusion + 'T00:00:00');
            const fin = new Date(debut.getTime() + 7 * 24 * 3600 * 1000);
            const maintenant = new Date();
            if (isNaN(debut) || maintenant < debut || maintenant >= fin) return;
        }
        const lien = (d.sujet && d.sujet.actif) ? d.sujet.fichier : ('#devoir-' + i);
        const banniere = document.createElement('a');
        banniere.className = 'alerte-devoir';
        banniere.href = lien;
        banniere.innerHTML = `
            <span class="alerte-devoir-icone">📢</span>
            <span class="alerte-devoir-texte">
                <strong>Devoir à venir${d.date ? ' : ' + d.date : ''}</strong>
                <span>${d.titre}</span>
            </span>
            <span class="alerte-devoir-bouton">📄 Voir le sujet</span>
        `;
        container.before(banniere);
    });
});
