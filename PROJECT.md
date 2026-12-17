# Anatomy4All – společný základ projektu
Verze 7.6.8 · 9. 12. 2026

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
| organy | Orgánové soustavy (9 témat) | Připravujeme |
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

## Verze 6.0
Pět hlavních položek Domů / Teorie / 3D modely / Kvízy / Annie. Profil v hlavičce. Úzká desktopová lišta zůstává. `atlas-content.js` je registr teorie, modelů a ročníků po tématech; nepřiřazené jsou dostupné všem. Teorie a model jsou provázány oběma směry pomocí stejného ID kapitoly a tématu. Annie pouze prohledává existující texty a názvy témat (bez generování, personalizace a AI API); ikona assets/annie.svg. Kvízy a účet jsou zatím návrhové obrazovky, autentizace/databáze ještě nejsou připojeny. Dočasný filtr ročníku není osobní nastavení. Při dalším plnění doplňovat registr podle prezentací. Záloha 5.1: backup/v5.1-before-v6.

## Verze 7.0 – schválený redesign
Bez levého panelu. Desktop: horní navigace Domů / Teorie / 3D modely / Kvízy, profil vpravo. Mobil: tyto čtyři položky ve spodní liště. Annie je samostatná plovoucí bublina a vyhledávací panel na všech stránkách, nikoli navigační sekce. Při prokliku na výsledek se panel zavře. Bez AI API, generování a personalizace. Domů: ilustrovaná hlavička, čtyři bannery (kvízy, zajímavé téma, obecný tip od Annie, 3D atlas), skutečně otevřené lekce a modely v localStorage, kompaktní dlaždice témat. Na mobilu posuvný banner. Nezobrazovat smyšlený pokrok; rozpracované kvízy doplnit po implementaci testů. Ročníkový filtr zatím pro hosty; po autentizaci skrýt a použít ročník z profilu (bez ročníku vše). Autentizace stále není zapojena. Grafika je lehká vlastní SVG, ne obrázky vyříznuté z mockupu. Záloha backup/v6-before-home-redesign.

## Verze 7.1
Jeden banner přes celou šířku na desktopu i mobilu. Desktop automaticky střídá bannery po 6 sekundách s plynulým posunem; pauza při najetí, klávesovém fokusu, skrytí stránky a režimu omezení pohybu, ruční pauza a šipky. Mobil zůstává ručně posuvný. Úvodní blok nižší, sekce Rozečteno. Ostatní části zachovány.

## Verze 7.6.8 – sloučení orgánových soustav
Kapitoly organy-1, organy-2 a organy-3 nahrazuje jediná kapitola `organy`. Stabilní indexy 0–8: pohybová, trávicí, oběhová, dýchací, vylučovací, kožní, endokrinní, nervová, smyslové orgány. Budoucí obsah, ročníky, modely a kvízy registrovat pod `organy/0` až `organy/8`. Staré odkazy a lokální historie se převádějí na nové ID. Aktivní navigační modul je `atlas-shell-v7.6.3.js`, načítaný z index.html. Existující lekce a 3D modely beze změny.


## Verze 7.7.0 – Orgánové soustavy, první část
Pod `chapters/organy/content.js` je pět lekcí (105 karet a 50 kontrolních otázek) z dodaných PDF. Zbývající témata bez obsahu. Aktivní shell `atlas-shell-v7.7.0.js` používá stejný vzor sbalovacích skupin, přímých odkazů a kvízů jako Stavba; Annie indexuje přidaný obsah. Existující modely se nemění. 3D modely orgánů nejsou zatím registrovány. Použity pouze již registrované ilustrační obrázky s uvedenými zdroji, ostatní karty jsou zatím textové. 


## Verze 7.7.1 – Orgánové soustavy, druhá část
Doplněny čtyři lekce z dodaných Keynote prezentací do `chapters/organy/content-part2.js`: kožní, endokrinní, nervová soustava a smyslové orgány. Celkem devět lekcí, 184 karet a 97 kontrolních otázek. Aktivní shell `atlas-shell-v7.7.1.js` registruje oba moduly, používá původní rozhraní lekcí, kvízy i vyhledávání Annie. Doplněny návaznosti mezi tématy; 3D modely a dřívější lekce beze změny. Nové ilustrace zatím nevytvářeny; použity existující obecné ilustrace tam, kde odpovídají výkladu. 
