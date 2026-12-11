/* === Bouton « 🔁 En boucle » des animations (déc. 2026) ===
   Fichier partagé, chargé par chaque animations/*.html : <script src="../../../boucle.js"></script>
   Ajoute un 5e bouton après « Recommencer » : lecture automatique jusqu'à la dernière étape,
   pause, retour au début, et ainsi de suite jusqu'à ce qu'on reclique (ou qu'on touche un autre bouton).
   Ne modifie aucune fonction de l'animation : il clique sur ses propres boutons. */
(function () {
    if (window.__boucleIORI) return;
    window.__boucleIORI = true;

    var PAUSE_ETAPE = 1600;   // temps de lecture entre deux étapes (ms)
    var PAUSE_FIN = 1500;     // pause sur la dernière étape avant de recommencer (ms)
    var CALME = 1500;         // bouton « Suivant » grisé et plus rien ne bouge pendant ce temps = fin de l'animation

    function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
    function boutons() { return Array.prototype.slice.call(document.querySelectorAll('button')).filter(function (b) { return b !== btn; }); }

    function trouver(ids, reOnclick, reTexte) {
        for (var i = 0; i < ids.length; i++) { var el = document.getElementById(ids[i]); if (el) return el; }
        var bs = boutons();
        for (var j = 0; j < bs.length; j++) if (reOnclick.test(bs[j].getAttribute('onclick') || '')) return bs[j];
        for (var k = 0; k < bs.length; k++) if (reTexte.test(bs[k].textContent)) return bs[k];
        return null;
    }
    function suivant() { return trouver(['nextBtn', 'btnNext', 'btnSuivant', 'btnSuiv'], /nextStep|suivant\s*\(|next\s*\(|goNext|advanceStep/i, /suivant/i); }
    function recommencer() { return trouver(['resetBtn', 'btnReset', 'btnRecommencer'], /reset|recommencer|restart/i, /recommencer/i); }

    var derniereModif = Date.now();
    new MutationObserver(function () { derniereModif = Date.now(); })
        .observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });

    // Attend que le bouton redevienne actif ; renvoie false s'il reste grisé alors que plus rien ne bouge (fin de l'animation)
    async function attendreActif(b, maxMs) {
        var t = 0;
        while (b.disabled && t < maxMs) {
            if (Date.now() - derniereModif > CALME) return false;
            await sleep(100); t += 100;
        }
        return !b.disabled;
    }

    // Une animation peut mettre document.body.dataset.occupe = '1' pendant une étape longue
    // (balayage, crayon…) et '0' à la fin : la boucle attend avant de passer à l'étape suivante.
    async function attendreLibre(maxMs) {
        var t = 0;
        while (document.body.dataset.occupe === '1' && t < maxMs) { await sleep(100); t += 100; }
    }

    var actif = false, jeton = 0, btn;

    function majBouton() {
        btn.textContent = actif ? '⏹ Arrêter la boucle' : '🔁 En boucle';
        btn.style.background = actif ? '#ff9800' : '#8e44ad';
        try { window.parent.postMessage({ type: 'boucleState', actif: actif }, '*'); } catch (e) {}
    }

    function arreter() { actif = false; jeton++; majBouton(); }

    async function boucle(monJeton) {
        var reset = recommencer();
        while (actif && monJeton === jeton) {
            if (reset) { reset.click(); await sleep(400); }
            for (var i = 0; i < 300 && actif && monJeton === jeton; i++) {
                var next = suivant();
                if (!next || next.offsetParent === null) break;
                if (!(await attendreActif(next, 15000))) break;          // bouton resté grisé : fin
                await attendreLibre(15000);                               // l'animation peut signaler une étape en cours
                if (!actif || monJeton !== jeton) return;
                var avant = document.body.innerHTML;
                next.click();
                await sleep(150);
                if (!(await attendreActif(next, 15000))) break;          // dernière étape atteinte
                if (document.body.innerHTML === avant) break;   // le clic n'a rien changé : dernière étape atteinte
                await sleep(PAUSE_ETAPE);
            }
            if (!reset) { arreter(); return; }                        // pas de retour possible : une seule lecture
            await attendreLibre(15000);
            await sleep(PAUSE_FIN);
        }
    }

    function basculer() {
        if (actif) { arreter(); return; }
        try { if (typeof window.stopAuto === 'function') window.stopAuto(); } catch (e) {}
        actif = true; jeton++; majBouton();
        boucle(jeton);
    }

    function installer() {
        var ref = recommencer(), next = suivant();
        if (!next) return;                                            // animation sans étapes : rien à ajouter
        var modele = ref || next;
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = (modele.className || '').replace(/\bbtn-(reset|auto|anim)\b/g, '').trim() + ' btn-boucle';
        btn.style.color = '#fff';
        btn.style.border = 'none';
        if (!modele.className) { btn.style.padding = '8px 16px'; btn.style.borderRadius = '6px'; btn.style.cursor = 'pointer'; btn.style.fontSize = '15px'; }
        var cs = getComputedStyle(modele);
        ['padding', 'borderRadius', 'fontSize', 'fontFamily', 'fontWeight', 'margin', 'cursor', 'minWidth'].forEach(function (p) { btn.style[p] = cs[p]; });
        btn.addEventListener('click', basculer);
        modele.insertAdjacentElement('afterend', btn);
        modele.insertAdjacentText('afterend', ' ');
        var st = document.createElement('style');
        st.textContent = '.btn-boucle:hover{filter:brightness(.9)} @media print{.btn-boucle{display:none!important}}';
        document.head.appendChild(st);
        majBouton();

        // Un clic de l'utilisateur sur un autre bouton arrête la boucle
        document.addEventListener('click', function (e) {
            if (!actif || !e.isTrusted) return;
            var b = e.target.closest && e.target.closest('button');
            if (b && b !== btn) arreter();
        }, true);

        // Pilotage depuis la barre flottante des présentations
        window.addEventListener('message', function (e) {
            if (!e.data || e.data.type !== 'symAnimCmd') return;
            if (e.data.cmd === 'loop') basculer();
            else if (e.data.cmd === 'sync') majBouton();
            else if (actif && e.data.cmd !== 'loop') arreter();
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installer);
    else installer();
})();
