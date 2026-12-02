# Anatomy4All – společný základ projektu
Verze 5.1 · 2. 12. 2026

## Pravidla dalšího rozvoje
- Jeden repozitář: Anatomy4All/anatomy4all.github.io, hlavní větev main.
- Záloha původního rozhraní: backup/v4-before-atlas.
- Každá výuková kapitola se zpracovává samostatně podle dodané výukové prezentace. Nevyplňovat chybějící obsah bez schválení.
- Zachovat světlou paletu: #19333c (hlavička), #328c81 (aktivní prvky), #e8eef1 (plocha modelu), #f5f8f9 (pozadí).
- Nepřepisovat modely ani funkční kapitoly při práci na jiné kapitole. Před změnou načíst aktuální main.
- Nové části ukládat pokud možno do samostatných modulů v chapters/<id>/, média do příslušných podsložek. Základní navigaci upravovat jen při registraci nové výukové části. Registr kapitol je zatím v atlas-shell.js; skutečné moduly budou přidávány postupně.

## Soubory
- index.html: společné rozhraní, zachované HTML anatomických rovin.
- atlas.css: sdílený vzhled a responzivní navigace.
- atlas-shell.js: registr kapitol, hash navigace, plovoucí nástroje, AR dialog.
- app.js a styles.css: původní 3D scéna koně, roviny, směry; app.js vystavuje rozhraní window.atlas3d pro ovládání.
- models/: předpokládané místo pro GLB modely. Při kontrole nebyly dostupné očekávané lokální soubory anatomy4all_origami_kun_final.glb ani realisticky-kun.glb; stávající vzdálené zálohy jsou zachovány.

## Kapitoly
| ID | Kapitola | Stav |
|---|---|---|
| roviny | Anatomické roviny a směry | Stávající 3D výuka; ověřit načtení modelu |
| stavba | Stavba těl hospodářských zvířat | Připravujeme |
| organy-1 | Orgánové soustavy I | Připravujeme |
| organy-2 | Orgánové soustavy II | Připravujeme |
| organy-3 | Orgánové soustavy III | Připravujeme |
| reprodukce | Reprodukce | Připravujeme |
| zootechnika | Zootechnika | Připravujeme |
| zdravi | Zdraví a nemoc | Připravujeme |
| plemenareni | Plemenářská práce | Připravujeme |

## AR a ovládání
AR beta používá model-viewer, webový zdroj právě načteného GLB a režimy WebXR / Scene Viewer / Quick Look. Na kompatibilním telefonu přenáší samotný model; roviny, popisky, výukové interakce a vlastní lokálně nahrané soubory zatím nejsou přenášeny. Ověřit na Androidu a iOS.
Anatomické řezy, výběr a izolace orgánů, skutečné vrstvy, měření, historie a testy doplnit podle konkrétních modelů a výukových podkladů.
Po každé změně zkontrolovat GitHub Pages, otevření kapitol, mobilní rozhraní, model, kameru a ovládání.

## Navigace v5.1
Na desktopu je trvale úzký panel s ikonami; při najetí nebo klávesovém fokusu se animovaně zobrazí jen název konkrétní kapitoly. Podkapitoly se vybírají v hlavním obsahu. Mobil má spodní navigaci Přehled / Kapitoly / Nástroje / AR, kapitoly v animovaném spodním panelu a vodorovně posuvné nástroje ve spodní části modelu. Režim soustředění dočasně skryje mobilní lištu.
