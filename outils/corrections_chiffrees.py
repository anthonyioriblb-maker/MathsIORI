#!/usr/bin/env python3
"""Corrections chiffrées de MathsIORI.

Les corrections d'évaluations et de devoirs sont publiées CHIFFRÉES : le fichier
en ligne est illisible sans son code (AES-256-GCM, clé dérivée du code par PBKDF2).
Le code de chaque correction est calculé à partir d'une clé maître secrète
(jamais dans le dépôt : secret GitHub CLE_MAITRE + copie hors dépôt sur le Mac).

  python3 outils/corrections_chiffrees.py cles
      → met à jour cles.json : codes des corrections dont la date de mise en ligne
        est passée (aPartirDu) ou dont le devoir a « correction: { actif: true }».
        Lancé automatiquement par .github/workflows/publier-corrections.yml.
  python3 outils/corrections_chiffrees.py code <nom_du_fichier.html>
      → affiche le code d'une correction (à donner aux élèves en avance).
  python3 outils/corrections_chiffrees.py chiffrer <clair.html> <destination_dans_le_depot.html>
      → fabrique la version chiffrée (nécessite le paquet « cryptography »).

La clé maître est lue dans la variable d'environnement CLE_MAITRE
ou dans le fichier indiqué par CLE_MAITRE_FICHIER.
"""
import base64, datetime, hashlib, hmac, html, json, os, re, sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"   # sans 0/O, 1/I/L
ITERATIONS = 150000
MARQUEUR = "data-correction-chiffree"


def cle_maitre():
    k = os.environ.get("CLE_MAITRE", "").strip()
    if not k and os.environ.get("CLE_MAITRE_FICHIER"):
        k = Path(os.environ["CLE_MAITRE_FICHIER"]).read_text().strip()
    if not k:
        sys.exit("CLE_MAITRE absente (secret GitHub ou variable d'environnement).")
    return bytes.fromhex(k)


def code(nom, cle=None):
    d = hmac.new(cle or cle_maitre(), nom.encode("utf-8"), hashlib.sha256).digest()
    return "".join(ALPHABET[b % len(ALPHABET)] for b in d[:8])


PAGE = """<!DOCTYPE html>
<html lang="fr" __MARQUEUR__>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>__TITRE__</title>
<style>
  body { font-family: Arial, Helvetica, sans-serif; background: #f2f4f8; margin: 0; min-height: 100vh;
         display: flex; align-items: center; justify-content: center; }
  .boite { background: #fff; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,.1); padding: 30px 34px;
           max-width: 360px; width: 90%; text-align: center; display: none; }
  h1 { font-size: 20px; margin: 0 0 8px; }
  p { color: #555; font-size: 14px; margin: 0 0 18px; }
  input { font-size: 20px; letter-spacing: 3px; text-align: center; text-transform: uppercase; width: 100%;
          box-sizing: border-box; padding: 10px; border: 2px solid #ccd; border-radius: 8px; }
  button { margin-top: 12px; width: 100%; padding: 11px; font-size: 16px; border: none; border-radius: 8px;
           background: #3b5bdb; color: #fff; cursor: pointer; }
  .erreur { color: #c0392b; font-size: 14px; margin-top: 10px; min-height: 18px; }
</style>
</head>
<body>
<div class="boite" id="boite">
  <h1>🔒 Correction pas encore disponible</h1>
  <p>Elle s'ouvrira automatiquement à la date prévue.<br>Si ton professeur t'a donné le code, tape-le ici.</p>
  <form id="f"><input id="code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CODE">
  <button type="submit">Ouvrir</button></form>
  <div class="erreur" id="err"></div>
</div>
<script>
(function () {
  var D = __DONNEES__, NOM = __NOM__, CLES = __CLES__;
  function b64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  async function ouvrir(c) {
    c = String(c).toUpperCase().replace(/\\s+/g, '');
    var k0 = await crypto.subtle.importKey('raw', new TextEncoder().encode(c), 'PBKDF2', false, ['deriveKey']);
    var k = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(D.s), iterations: D.n, hash: 'SHA-256' },
                                         k0, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    var t = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(D.i) }, k, b64(D.c));
    var h = new TextDecoder().decode(t);
    document.open(); document.write(h); document.close();
  }
  function formulaire() {
    document.getElementById('boite').style.display = 'block';
    document.getElementById('f').onsubmit = function (e) {
      e.preventDefault();
      var v = document.getElementById('code').value;
      ouvrir(v).catch(function () { document.getElementById('err').textContent = 'Code incorrect.'; });
    };
  }
  if (!window.crypto || !crypto.subtle) { formulaire(); document.getElementById('err').textContent = 'Navigateur trop ancien pour ouvrir la correction.'; return; }
  fetch(CLES + '?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : {}; })
    .then(function (k) { if (k[NOM]) return ouvrir(k[NOM]); formulaire(); })
    .catch(formulaire);
})();
</script>
</body>
</html>
"""


def chiffrer(clair, dest):
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    dest = Path(dest)
    nom = dest.name
    texte = Path(clair).read_text(encoding="utf-8")
    m = re.search(r"<title>(.*?)</title>", texte, re.S | re.I)
    titre = html.unescape(m.group(1).strip()) if m else "Correction"
    sel, iv = os.urandom(16), os.urandom(12)
    k = hashlib.pbkdf2_hmac("sha256", code(nom).encode(), sel, ITERATIONS, 32)
    ct = AESGCM(k).encrypt(iv, texte.encode("utf-8"), None)
    e = lambda b: base64.b64encode(b).decode()
    prof = len(dest.resolve().relative_to(RACINE).parts) - 1
    page = (PAGE.replace("__MARQUEUR__", MARQUEUR)
                .replace("__TITRE__", html.escape(titre))
                .replace("__DONNEES__", json.dumps({"s": e(sel), "i": e(iv), "n": ITERATIONS, "c": e(ct)}))
                .replace("__NOM__", json.dumps(nom))
                .replace("__CLES__", json.dumps("../" * prof + "cles.json")))
    dest.write_text(page, encoding="utf-8")


def maintenant_paris():
    try:
        from zoneinfo import ZoneInfo
        return datetime.datetime.now(ZoneInfo("Europe/Paris")).replace(tzinfo=None)
    except Exception:
        return datetime.datetime.utcnow() + datetime.timedelta(hours=1)


def corrections_liberees():
    """Noms des corrections chiffrées visibles sur les pages de classe à cet instant."""
    now = maintenant_paris()
    libres = set()
    for page in sorted(RACINE.glob("*/classe-*.html")):
        dispo, bloc = True, True
        for ligne in page.read_text(encoding="utf-8").splitlines():
            s = ligne.strip()
            if s.startswith("//"):
                continue
            m = re.search(r"disponible\s*:\s*(true|false)", s)
            if m:
                dispo, bloc = m.group(1) == "true", True
            m = re.search(r"\b(exercices|evaluations|quiz)\s*:\s*\{\s*actif\s*:\s*(true|false)", s)
            if m:
                bloc = m.group(2) == "true"
            for f in re.finditer(r'fichier\s*:\s*"([^"]+)"', s):
                chemin = page.parent / f.group(1)
                if not chemin.exists() or MARQUEUR not in chemin.read_text(encoding="utf-8", errors="ignore")[:400]:
                    continue
                dev = re.search(r"correction\s*:\s*\{\s*actif\s*:\s*(true|false)", s)
                d = re.search(r'aPartirDu\s*:\s*"([^"]+)"', s)
                quand = None
                if d:
                    v = d.group(1)
                    quand = datetime.datetime.fromisoformat(v if "T" in v else v + "T00:00")
                if dev:                      # devoir : cadenas ouvert, ou date passée
                    ok = dev.group(1) == "true" or (quand is not None and quand <= now)
                elif quand is None:          # pas de date : visible si chapitre et bloc actifs
                    ok = dispo and bloc and not re.search(r"cachee\s*:\s*true", s)
                else:
                    ok = dispo and bloc and quand <= now
                if ok:
                    libres.add(chemin.name)
    return libres


def ecrire_cles():
    cle = cle_maitre()
    cles = {n: code(n, cle) for n in sorted(corrections_liberees())}
    f = RACINE / "cles.json"
    nouveau = json.dumps(cles, ensure_ascii=False, indent=1) + "\n"
    ancien = f.read_text(encoding="utf-8") if f.exists() else ""
    if nouveau != ancien:
        f.write_text(nouveau, encoding="utf-8")
        print("cles.json mis à jour :", ", ".join(cles) or "(vide)")
    else:
        print("cles.json inchangé")


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["cles"]:
        ecrire_cles()
    elif a[:1] == ["code"] and len(a) == 2:
        print(code(Path(a[1]).name))
    elif a[:1] == ["chiffrer"] and len(a) == 3:
        chiffrer(a[1], a[2])
    else:
        print(__doc__)
