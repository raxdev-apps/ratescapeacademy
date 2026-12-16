# Navodila za posodobitev glavne strani RAXDEV (`raxdev-apps.github.io`)

V mapi **`raxdev-export/`** so pripravljene vse datoteke v točno takšni strukturi map in `.webp`/`.png` formatu kot za vse druge aplikacije na `raxdev-apps.github.io`:

## 1. Kopiraj mapi `assets/` in `izdelki/` v koren repozitorija `raxdev-apps.github.io`
- `assets/products/ratescape-academy/keyart-sl.webp` in `keyart-en.webp` *(predstavitvena slika paketa RATESCAPE + Academy)*
- `assets/products/ratescape-academy/d01-sl.webp` … `d06-sl.webp` *(6 posnetkov na računalniku v slovenščini)*
- `assets/products/ratescape-academy/d01-en.webp` … `d06-en.webp` *(6 posnetkov na računalniku v angleščini)*
- `assets/products/ratescape-academy/m01-sl.webp` … `m06-sl.webp` *(6 posnetkov na telefonu v slovenščini)*
- `assets/products/ratescape-academy/m01-en.webp` … `m06-en.webp` *(6 posnetkov na telefonu v angleščini)*
- `assets/screens/ratescape-academy-m.webp` *(mobilni predogled za glavno stran)*
- `assets/icons/apps/ratescape-academy.png` *(512×512 ikona aplikacije)*
- `izdelki/ratescape-academy/index.html` *(predstavitvena podstran izdelka)*

## 2. Dodaj zapis v `catalog.json`
1. V repozitoriju `raxdev-apps.github.io` odpri `catalog.json` in poišči `"projects": [ ... ]`.
2. Prilepi celotno vsebino datoteke `raxdev-export/catalog-entry-ratescape-academy.json` kot nov element v seznam `"projects"`.
3. Zapis namerno **nima** polja `"added"`, zato se bo izdelek prikazal **brez značke NOVO**.

## 3. Objavi repozitorij `ratescapeacademy` (popravek belega zaslona)
1. Potisni najnovejšo različico iz AI Studio v repozitorij `ratescapeacademy` (vključuje popravljen `.github/workflows/deploy.yml` z `--legacy-peer-deps`).
2. V repozitoriju `ratescapeacademy` odpri **Settings → Pages → Build and deployment → Source** in izberi **GitHub Actions** (namesto *Deploy from a branch*).
3. Po zaključku opravila **Deploy Ratescape Academy to GitHub Pages** bo `https://raxdev-apps.github.io/ratescapeacademy/` deloval normalno.
