// Existing descriptions from app.js, no new curriculum assignment yet.
export const lessons={
  "roviny/0": [
    {
      "name": "Mediánní rovina",
      "color": "#f6533c",
      "text": "Prochází podélně středem těla a rozděluje koně na pravou a levou polovinu. Je to jedna konkrétní sagitální rovina – střední (midsagitální).",
      "key": "median"
    },
    {
      "name": "Sagitální rovina",
      "color": "#c18a25",
      "text": "Je rovnoběžná s mediánní rovinou. Pokud neprochází středem těla, dělí koně na nestejně velkou pravou a levou část.",
      "key": "sagittal"
    },
    {
      "name": "Dorzální rovina",
      "color": "#3157cf",
      "text": "Podélná rovina přibližně rovnoběžná s hřbetem stojícího koně. Rozděluje trup na dorzální (hřbetní) a ventrální (břišní) část. Také se nazývá frontální.",
      "key": "dorsal"
    },
    {
      "name": "Transverzální rovina",
      "color": "#279d8b",
      "text": "Příčná rovina kolmá na podélnou osu trupu. Odděluje kraniální část (směrem k hlavě) od kaudální části (směrem k ocasu).",
      "key": "transverse"
    }
  ],
  "roviny/1": [
    {
      "key": "cranial",
      "name": "Kraniální",
      "text": "Kraniální směr míří k hlavě (cranium). Používá se na trupu a krku. Například plec leží kraniálně od kyčle."
    },
    {
      "key": "caudal",
      "name": "Kaudální",
      "text": "Kaudální směr míří k ocasu (cauda). Například kyčel leží kaudálně od plece."
    },
    {
      "key": "dorsal",
      "name": "Dorzální",
      "text": "Dorzální směr vede ke hřbetu (dorsum), tedy nahoru u stojícího koně. Na trupu je hřbet dorzálně od břicha."
    },
    {
      "key": "ventral",
      "name": "Ventrální",
      "text": "Ventrální směr vede k břichu (venter), tedy dolů u stojícího koně. Břicho je ventrálně od páteře."
    },
    {
      "key": "proximal",
      "name": "Proximální",
      "text": "směr na končetině blíže k trupu nebo k místu odstupu končetiny."
    },
    {
      "key": "distal",
      "name": "Distální",
      "text": "směr na končetině dále od trupu, směrem ke kopytu."
    },
    {
      "key": "medial",
      "name": "Mediální",
      "text": "směr k mediánní rovině, tedy ke střední rovině těla."
    },
    {
      "key": "lateral",
      "name": "Laterální",
      "text": "směr od mediánní roviny, k boční straně těla."
    },
    {
      "key": "palmar",
      "name": "Palmární",
      "text": "směr k zadní ploše hrudní (přední) končetiny distálně od karpu."
    },
    {
      "key": "plantar",
      "name": "Plantární",
      "text": "směr k zadní ploše pánevní (zadní) končetiny distálně od hlezna."
    },
    {
      "key": "rostral",
      "name": "Rostrální",
      "text": "směr na hlavě k nozdrám a nosu (rostrum)."
    }
  ]
};
export const topicYears={}; // Add approved mapping per topic: "chapter-id/topic-index": [1,2].
export const modelCatalog=[{id:"horse",chapter:"roviny",topics:[0,1],title:"Kůň – anatomické roviny a směry"},{id:"cell",chapter:"stavba",topics:[1],title:"Stavba živočišné buňky"},{id:"tissues",chapter:"stavba",topics:[2],title:"Pět skupin tkání"},{id:"regions",chapter:"stavba",topics:[0],title:"Krajiny těla koně"}];

// Výukový obsah kapitoly Stavba těl hospodářských zvířat (dodané prezentace).
Object.assign(lessons, {
  "stavba/0": [
    {
      "name": "Anatomie a fyziologie",
      "text": "Anatomie zkoumá tvar, stavbu a vzájemné uspořádání částí těla. Fyziologie zkoumá jejich funkce a životní projevy. Pomůcka: anatomie = stavba, fyziologie = funkce.",
      "group": "Základy",
      "color": "#328c81",
      "key": "stavba-zklady-0"
    },
    {
      "name": "Anatomické názvosloví",
      "text": "Zkratky používané v prezentaci: B – skot (Bos), E – kůň (Equus), S – prase (Sus), O – ovce (Ovis), Cp – koza (Capra), Ga – drůbež (Gallinae), Ca – pes (Canis), Fe – kočka (Felis), H – člověk (Homo).",
      "group": "Základy",
      "color": "#328c81",
      "key": "stavba-zklady-1"
    },
    {
      "name": "Základní části těla",
      "text": "Hlava (mozková a obličejová část lebky), trup (krk, vlastní trup – hrudník, břicho a pánev – a ocas) a končetiny (hrudní/přední a pánevní/zadní).",
      "group": "Základy",
      "color": "#328c81",
      "key": "stavba-zklady-2"
    },
    {
      "name": "Krajiny těla",
      "text": "Ohraničené plochy na povrchu těla, pojmenované podle orgánů, kostí nebo svalů pod nimi. Pomáhají hodnotit exteriér a zdravotní stav a přesně lokalizovat nálezy.",
      "group": "Základy",
      "color": "#328c81",
      "key": "stavba-zklady-3"
    },
    {
      "name": "Hlava – přehled podle skotu",
      "text": "Krajina čelní, nosní, mulec, nozdry, krajina tvářová, očnice, spánková krajina, roh, ušní boltec, příušní krajina a žuchva. Roh a mulec jsou v podkladu znázorněny na skotu; seznam není univerzální pro všechny druhy.",
      "group": "Krajiny hlavy a krku",
      "color": "#8871ad",
      "key": "stavba-krajinyhlavyakrku-0"
    },
    {
      "name": "Krk",
      "text": "Šíje – hřbetní část krku; boční plocha – laterální část; hrdlo – ventrální část; lalok – kožní řasa uváděná v prezentaci u skotu.",
      "group": "Krajiny hlavy a krku",
      "color": "#8871ad",
      "key": "stavba-krajinyhlavyakrku-1"
    },
    {
      "name": "Hlavní krajiny na schématu skotu",
      "text": "Hlava, krk, kohoutek, hrudní končetina, hrudník, bedra, břicho, pánevní končetina, slabina, vemeno a ocas. Vemeno je na schématu samice.",
      "group": "Krajiny trupu",
      "color": "#b58353",
      "key": "stavba-krajinytrupu-0"
    },
    {
      "name": "Hrudník a hřbet",
      "text": "Kohoutek, lopatková krajina, krajina prsní kosti, krajina mečová, krajina žeberní, podžebří, hřbet a bedra.",
      "group": "Krajiny trupu",
      "color": "#b58353",
      "key": "stavba-krajinytrupu-1"
    },
    {
      "name": "Břicho a zadní část trupu",
      "text": "Krajina stydká, slabina, krajina pupeční, břicho a hladová jáma.",
      "group": "Krajiny trupu",
      "color": "#b58353",
      "key": "stavba-krajinytrupu-2"
    },
    {
      "name": "Hrudní (přední) končetina",
      "text": "Lopatka, rameno, paže, loket, předloktí, zápěstí, spěnka a kopytní krajina (souhrnný seznam z prezentace).",
      "group": "Krajiny končetin",
      "color": "#478ab1",
      "key": "stavba-krajinykonetin-0"
    },
    {
      "name": "Pánevní (zadní) končetina",
      "text": "Kyčel, stehno, koleno, holeň, nárt, spěnka a kopytní krajina (souhrnný seznam z prezentace).",
      "group": "Krajiny končetin",
      "color": "#478ab1",
      "key": "stavba-krajinykonetin-1"
    },
    {
      "name": "Orientace na těle",
      "text": "Při popisu krajiny využíváme anatomické roviny a směry: mediální/laterální, dorzální/ventrální, kraniální/kaudální a na končetinách proximální/distální. Podrobnosti jsou v samostatné kapitole.",
      "group": "Krajiny končetin",
      "color": "#478ab1",
      "key": "stavba-krajinykonetin-2"
    }
  ],
  "stavba/1": [
    {
      "name": "Živočišná buňka",
      "text": "Základní stavební a funkční jednotka živočišného organismu. Obsahuje specializované organely, které zajišťují její růst, přežití a funkci.",
      "group": "Základní stavba",
      "color": "#328c81",
      "key": "stavba-zkladnstavba-0"
    },
    {
      "name": "Cytoplazmatická membrána",
      "text": "Biomembrána na povrchu buňky, odděluje její vnitřek od okolí.",
      "group": "Základní stavba",
      "color": "#328c81",
      "key": "stavba-zkladnstavba-1"
    },
    {
      "name": "Cytoplazma",
      "text": "Hmota uvnitř buňky, v níž se nacházejí buněčné organely.",
      "group": "Základní stavba",
      "color": "#328c81",
      "key": "stavba-zkladnstavba-2"
    },
    {
      "name": "Jádro a jadérko",
      "text": "Jádro je ohraničeno dvojitou membránou a obsahuje DNA (chromozomy). Jadérko se podílí na tvorbě ribozomů.",
      "group": "Základní stavba",
      "color": "#328c81",
      "key": "stavba-zkladnstavba-3"
    },
    {
      "name": "Ribozomy",
      "text": "Místo tvorby bílkovin.",
      "group": "Buněčné organely",
      "color": "#8871ad",
      "key": "stavba-bunnorganely-0"
    },
    {
      "name": "Mitochondrie",
      "text": "Energetická centra buňky; zajišťují buněčné dýchání.",
      "group": "Buněčné organely",
      "color": "#8871ad",
      "key": "stavba-bunnorganely-1"
    },
    {
      "name": "Endoplazmatické retikulum",
      "text": "Síť membránových kanálků a dutinek. Podílí se na transportu látek uvnitř buňky.",
      "group": "Buněčné organely",
      "color": "#8871ad",
      "key": "stavba-bunnorganely-2"
    },
    {
      "name": "Golgiho komplex (aparát)",
      "text": "Membránové dutinky, v nichž se látky upravují a shromažďují před dalším transportem nebo vyloučením z buňky.",
      "group": "Buněčné organely",
      "color": "#8871ad",
      "key": "stavba-bunnorganely-3"
    },
    {
      "name": "Lysozomy",
      "text": "Váčky s enzymy, které štěpí látky, například částice potravy.",
      "group": "Buněčné organely",
      "color": "#8871ad",
      "key": "stavba-bunnorganely-4"
    },
    {
      "name": "Cytoskelet",
      "text": "Síť bílkovinných vláken v cytoplazmě, která zpevňuje vnitřek buňky a umožňuje jeho pohyb.",
      "group": "Buněčné organely",
      "color": "#8871ad",
      "key": "stavba-bunnorganely-5"
    },
    {
      "name": "Buňka → tkáň → orgán → orgánová soustava",
      "text": "Buňky a mezibuněčná hmota tvoří tkáně. Různé tkáně vytvářejí orgány a spolupracující orgány vytvářejí orgánové soustavy.",
      "group": "Od buňky k organismu",
      "color": "#478ab1",
      "key": "stavba-odbukykorganismu-0"
    },
    {
      "name": "Pod mikroskopem",
      "text": "Prezentace porovnává pokožku cibule (rostlinné buňky s buněčnou stěnou) a lidskou hyalinní chrupavku (chondrocyty v mezibuněčné hmotě). Cibule slouží pouze jako srovnávací příklad.",
      "group": "Od buňky k organismu",
      "color": "#478ab1",
      "key": "stavba-odbukykorganismu-1"
    }
  ],
  "stavba/2": [
    {
      "name": "Co je tkáň?",
      "text": "Soubor buněk a mezibuněčné hmoty se společným původem, podobnou stavbou a specializovanou funkcí.",
      "group": "Přehled tkání",
      "color": "#328c81",
      "key": "stavba-pehledtkn-0"
    },
    {
      "name": "Pět skupin podle prezentace",
      "text": "Epitelové (výstelkové), budovací (pojivové), trofické, svalové a nervové. Trofické tkáně jsou v prezentaci vyčleněny samostatně jako zvláštní skupina pojivových tkání.",
      "group": "Přehled tkání",
      "color": "#328c81",
      "key": "stavba-pehledtkn-1"
    },
    {
      "name": "Stavba a funkce epitelu",
      "text": "Mnoho těsně uspořádaných buněk a málo mezibuněčné hmoty. Kryje povrch těla a vystýlá dutiny; chrání a zajišťuje výměnu látek. Má dobrou schopnost obnovy.",
      "group": "Epitelové (výstelkové) tkáně",
      "color": "#a06fa5",
      "key": "stavba-epitelovvstelkovtkn-0"
    },
    {
      "name": "Krycí epitely",
      "text": "Jednovrstevné – jedna vrstva buněk, např. ve střevě, plicích či ledvinách. Vícevrstevné – více vrstev, odolávají mechanickému namáhání, např. v kůži, jazyku a jícnu.",
      "group": "Epitelové (výstelkové) tkáně",
      "color": "#a06fa5",
      "key": "stavba-epitelovvstelkovtkn-1"
    },
    {
      "name": "Tvar epitelových buněk",
      "text": "Dlaždicový (plochý), kubický (krychlový), cylindrický (válcovitý). Prezentace uvádí dlaždicový epitel v cévách a pohrudnici a cylindrický v žaludku a střevě.",
      "group": "Epitelové (výstelkové) tkáně",
      "color": "#a06fa5",
      "key": "stavba-epitelovvstelkovtkn-2"
    },
    {
      "name": "Žlázové epitely",
      "text": "Specializované na tvorbu a vylučování produktů. Exkrety – odpadní látky (moč jako příklad v prezentaci); sekrety – užitečné produkty (mléko); inkrety – hormony uvolňované do krve.",
      "group": "Epitelové (výstelkové) tkáně",
      "color": "#a06fa5",
      "key": "stavba-epitelovvstelkovtkn-3"
    },
    {
      "name": "Stavba a funkce pojiva",
      "text": "Stavebně-opěrná funkce, poměrně málo buněk a mnoho mezibuněčné hmoty. Patří sem vazivo, chrupavka a kostní tkáň.",
      "group": "Budovací (pojivové) tkáně",
      "color": "#478ab1",
      "key": "stavba-budovacpojivovtkn-0"
    },
    {
      "name": "Vazivo a vlákna",
      "text": "Měkké, napínatelné pojivo tvořící pouzdra orgánů, vazy a šlachy. Kolagenní vlákna jsou pevná a ohebná, elastická pružná a retikulární tvoří jemnou síť.",
      "group": "Budovací (pojivové) tkáně",
      "color": "#478ab1",
      "key": "stavba-budovacpojivovtkn-1"
    },
    {
      "name": "Kolagenní vazivo",
      "text": "Řídké – jemné, umožňuje výměnu látek mezi krví a tkáněmi. Tuhé – husté, odolné, tvoří šlachy, vazy a povázky, je součástí okostice a škáry.",
      "group": "Budovací (pojivové) tkáně",
      "color": "#478ab1",
      "key": "stavba-budovacpojivovtkn-2"
    },
    {
      "name": "Elastické vazivo",
      "text": "Pružné vazivo s převahou elastických vláken, typické např. pro šíjový vaz a stěny tepen.",
      "group": "Budovací (pojivové) tkáně",
      "color": "#478ab1",
      "key": "stavba-budovacpojivovtkn-3"
    },
    {
      "name": "Retikulární vazivo",
      "text": "Jemná síť poskytující oporu buňkám, např. v červené kostní dřeni a mízních uzlinách.",
      "group": "Budovací (pojivové) tkáně",
      "color": "#478ab1",
      "key": "stavba-budovacpojivovtkn-4"
    },
    {
      "name": "Tukové vazivo",
      "text": "Ukládá energii ve formě lipidů, tepelně izoluje a mechanicky chrání orgány.",
      "group": "Budovací (pojivové) tkáně",
      "color": "#478ab1",
      "key": "stavba-budovacpojivovtkn-5"
    },
    {
      "name": "Chrupavka",
      "text": "Pevná, tuhá a pružná pojivová tkáň bez vlastních cév. Chrupavčité buňky se nazývají chondrocyty.",
      "group": "Budovací (pojivové) tkáně",
      "color": "#478ab1",
      "key": "stavba-budovacpojivovtkn-6"
    },
    {
      "name": "Hyalinní chrupavka",
      "text": "Nejrozšířenější typ, hladká a lesklá. V dýchacích cestách, na kloubních plochách a v zárodečné kostře. Živiny přijímá difuzí.",
      "group": "Budovací (pojivové) tkáně",
      "color": "#478ab1",
      "key": "stavba-budovacpojivovtkn-7"
    },
    {
      "name": "Elastická a vazivová chrupavka",
      "text": "Elastická – pružná, např. v ušním boltci a některých částech hrtanu. Vazivová – odolná proti tlaku a tahu, např. v meziobratlových ploténkách a meniscích.",
      "group": "Budovací (pojivové) tkáně",
      "color": "#478ab1",
      "key": "stavba-budovacpojivovtkn-8"
    },
    {
      "name": "Kostní tkáň",
      "text": "Pojivo s tvrdou mezibuněčnou hmotou, zajišťuje pevnost a oporu. V podkladu je uvedena v přehledu; podrobnou stavbu kosti tato prezentace nerozebírá.",
      "group": "Budovací (pojivové) tkáně",
      "color": "#478ab1",
      "key": "stavba-budovacpojivovtkn-9"
    },
    {
      "name": "Výživa a transport",
      "text": "Trofické tkáně mají tekutou nebo polotekutou mezibuněčnou hmotu. Zajišťují zásobování, odvod odpadních látek a obranyschopnost. Patří sem krev, míza a tkáňový mok.",
      "group": "Trofické tkáně",
      "color": "#c26969",
      "key": "stavba-troficktkn-0"
    },
    {
      "name": "Krev – složení a funkce",
      "text": "Krev tvoří plazma a krevní elementy: erytrocyty, leukocyty a trombocyty. Rozvádí živiny, kyslík a hormony, odvádí odpadní látky a podílí se na termoregulaci a imunitě.",
      "group": "Trofické tkáně",
      "color": "#c26969",
      "key": "stavba-troficktkn-1"
    },
    {
      "name": "Erytrocyty (červené krvinky)",
      "text": "U savců zralé bezjaderné buňky; typicky mají bikonkávní tvar. Obsahují hemoglobin (barvivo se železem), přenášejí kyslík a podílejí se na transportu CO₂. Vznikají v červené kostní dřeni.",
      "group": "Trofické tkáně",
      "color": "#c26969",
      "key": "stavba-troficktkn-2"
    },
    {
      "name": "Leukocyty (bílé krvinky)",
      "text": "Jaderné buňky imunitního systému, obvykle větší a méně početné než erytrocyty. Podílejí se na obraně, například fagocytóze a tvorbě protilátek. Prezentace uvádí kostní dřeň, slezinu a mízní uzliny.",
      "group": "Trofické tkáně",
      "color": "#c26969",
      "key": "stavba-troficktkn-3"
    },
    {
      "name": "Trombocyty (krevní destičky)",
      "text": "Podílejí se na zastavení krvácení: při poranění cévy se shlukují. U savců jsou bezjaderné.",
      "group": "Trofické tkáně",
      "color": "#c26969",
      "key": "stavba-troficktkn-4"
    },
    {
      "name": "Krevní plazma",
      "text": "Nažloutlá tekutá složka krve. Podle prezentace obsahuje 90–93 % vody a 7–10 % sušiny (bílkoviny, hormony, enzymy, vitamíny, glukóza a soli). Zajišťuje transport látek.",
      "group": "Trofické tkáně",
      "color": "#c26969",
      "key": "stavba-troficktkn-5"
    },
    {
      "name": "Srážení krve (koagulace)",
      "text": "Po poranění cévy vzniká destičková zátka a koagulační faktory vytvářejí fibrinovou síť, která pomáhá zastavit krvácení.",
      "group": "Trofické tkáně",
      "color": "#c26969",
      "key": "stavba-troficktkn-6"
    },
    {
      "name": "Krevní skupiny",
      "text": "Určují je antigeny na krvinkách; kompatibilita je důležitá pro transfúzi. Prezentace na stranách 41–44 ukazuje lidský systém AB0 a Rh, nikoli systém krevních skupin hospodářských zvířat.",
      "group": "Trofické tkáně",
      "color": "#c26969",
      "key": "stavba-troficktkn-7"
    },
    {
      "name": "Míza (lymfa)",
      "text": "Vzniká z tkáňového moku vstupujícího do mízních cév. Odvádí přebytečnou tekutinu zpět do krve. Mízní uzliny filtrují mízu a podílejí se na imunitě. Chylus je míza ze střev.",
      "group": "Trofické tkáně",
      "color": "#c26969",
      "key": "stavba-troficktkn-8"
    },
    {
      "name": "Tkáňový mok",
      "text": "Vyplňuje prostory mezi buňkami a zprostředkovává výměnu látek mezi krví a tkáněmi.",
      "group": "Trofické tkáně",
      "color": "#c26969",
      "key": "stavba-troficktkn-9"
    },
    {
      "name": "Funkce a kontrakce",
      "text": "Umožňují pohyb těla a orgánů. Smrštění (kontrakci) umožňuje vzájemný posun aktinových a myosinových vláken. V chovu je svalovina hlavní součástí masa.",
      "group": "Svalové tkáně",
      "color": "#b58353",
      "key": "stavba-svalovtkn-0"
    },
    {
      "name": "Hladká svalovina",
      "text": "Vřetenovité jednojaderné buňky bez příčného pruhování. Pracuje mimovolně, pomalu a vytrvale. Nachází se např. v žaludku, děloze a močovém měchýři.",
      "group": "Svalové tkáně",
      "color": "#b58353",
      "key": "stavba-svalovtkn-1"
    },
    {
      "name": "Příčně pruhovaná kosterní svalovina",
      "text": "Dlouhá mnohojaderná svalová vlákna s příčným pruhováním. U kosterních svalů je ovládána vůlí, umožňuje rychlou reakci a velkou sílu, může se unavit.",
      "group": "Svalové tkáně",
      "color": "#b58353",
      "key": "stavba-svalovtkn-2"
    },
    {
      "name": "Srdeční svalovina",
      "text": "Tvoří myokard. Má příčné pruhování, není ovládána vůlí a je vysoce vytrvalá. Vložené (interkalární) disky umožňují propojení buněk a šíření signálu.",
      "group": "Svalové tkáně",
      "color": "#b58353",
      "key": "stavba-svalovtkn-3"
    },
    {
      "name": "Funkce a výskyt",
      "text": "Přijímá, zpracovává a vede nervové vzruchy. Tvoří mozek, míchu a periferní nervy. Skládá se z neuronů a podpůrných gliových buněk.",
      "group": "Nervová tkáň",
      "color": "#8871ad",
      "key": "stavba-nervovtk-0"
    },
    {
      "name": "Neuron – stavba",
      "text": "Tělo neuronu (soma) s jádrem, dendrity přivádějící signály k tělu a axon (neurit), který vede vzruch od těla.",
      "group": "Nervová tkáň",
      "color": "#8871ad",
      "key": "stavba-nervovtk-1"
    },
    {
      "name": "Myelin a synapse",
      "text": "Myelinová pochva chrání axon a urychluje vedení vzruchu. Mezi jejími úseky jsou Ranvierovy zářezy. Na synapsích se signál často přenáší chemickými mediátory (neurotransmitery).",
      "group": "Nervová tkáň",
      "color": "#8871ad",
      "key": "stavba-nervovtk-2"
    },
    {
      "name": "Typy neuronů",
      "text": "Multipolární – více dendritů a jeden axon; pseudounipolární – jeden výběžek rozdělený na dvě větve; bipolární – jeden dendrit a jeden axon (např. sítnice); unipolární – jeden výběžek, v podkladu jako příklad u bezobratlých.",
      "group": "Nervová tkáň",
      "color": "#8871ad",
      "key": "stavba-nervovtk-3"
    },
    {
      "name": "Nervová zakončení",
      "text": "Senzitivní (receptor) přijímá podněty a přeměňuje je na nervové signály; motorické (nervosvalová ploténka) předává signál svalu a umožňuje jeho kontrakci.",
      "group": "Nervová tkáň",
      "color": "#8871ad",
      "key": "stavba-nervovtk-4"
    },
    {
      "name": "Neuroglie",
      "text": "Podpůrné buňky, které chrání a vyživují neurony a zajišťují podmínky pro jejich činnost. Prezentace uvádí astrocyty a oligodendrocyty (tvorba myelinu).",
      "group": "Nervová tkáň",
      "color": "#8871ad",
      "key": "stavba-nervovtk-5"
    }
  ]
});
export const studyMeta = {
  "stavba/0": {
    "intro": "Nauč se pojmenovat části těla a přesně určit, kde se nacházejí. Příklady krajin jsou převážně převzaty ze schémat skotu.",
    "source": "Anatomie, fyziologie, krajiny, roviny – str. 2–3 a 12–18.",
    "note": "Roviny a směry (str. 4–11) mají samostatnou kapitolu a model koně."
  },
  "stavba/1": {
    "intro": "Prozkoumej nejmenší stavební a funkční jednotku živočišného organismu a funkce jejích organel.",
    "source": "Tkáně – str. 2–7 (podrobná stavba buňky na schématu str. 3)."
  },
  "stavba/2": {
    "intro": "Rozliš pět skupin tkání podle jejich stavby, výskytu a funkce. U každé si zapamatuj typické příklady.",
    "source": "Tkáně – str. 4–69.",
    "note": "Údaje o objemu krve, počtech a životnosti krvinek nejsou univerzální pro všechny druhy. Lidské krevní skupiny jsou uvedeny pouze jako příklad. Nejednoznačné formulace o okysličení tepen a žil, některých typech vaziva a procentu neuroglií nejsou převzaty jako učební tvrzení."
  }
};
export const studyQuizzes = {
  "stavba/0": [
    [
      "Co zkoumá anatomie a co fyziologie?",
      "Anatomie stavbu a uspořádání těla; fyziologie funkce a životní projevy."
    ],
    [
      "Co je krajina těla a k čemu slouží?",
      "Ohraničená oblast povrchu těla; slouží k hodnocení exteriéru a lokalizaci nálezů."
    ],
    [
      "Jaké zkratky používá prezentace pro koně, ovci, prase, kozu a skot?",
      "E, O, S, Cp, B."
    ],
    [
      "Na které tři základní části se dělí tělo?",
      "Hlava, trup a končetiny."
    ],
    [
      "Vyjmenuj krajiny krku podle prezentace.",
      "Šíje, boční plocha, hrdlo a u skotu lalok."
    ],
    [
      "Vyjmenuj alespoň čtyři krajiny hlavy.",
      "Například čelní, nosní, tvářová, očnice."
    ],
    [
      "Které krajiny leží na hrudní končetině?",
      "Lopatka, rameno, paže, loket, předloktí, zápěstí, spěnka, kopytní krajina."
    ],
    [
      "Které krajiny leží na pánevní končetině?",
      "Kyčel, stehno, koleno, holeň, nárt, spěnka, kopytní krajina."
    ]
  ],
  "stavba/1": [
    [
      "Co je základní stavební a funkční jednotkou organismu?",
      "Živočišná buňka."
    ],
    [
      "Kde je uložena DNA podle schématu buňky?",
      "V jádře, v chromozomech."
    ],
    [
      "K čemu slouží mitochondrie?",
      "K buněčnému dýchání a získávání energie."
    ],
    [
      "Kde probíhá tvorba bílkovin?",
      "Na ribozomech."
    ],
    [
      "Jakou funkci má Golgiho aparát?",
      "Upravuje a shromažďuje látky pro další transport nebo vyloučení."
    ],
    [
      "Co dělají lysozomy?",
      "Pomocí enzymů štěpí látky."
    ],
    [
      "Seřaď úrovně stavby organismu od nejmenší.",
      "Buňka → tkáň → orgán → orgánová soustava."
    ]
  ],
  "stavba/2": [
    [
      "Vyjmenuj pět skupin tkání podle prezentace.",
      "Epitelové, budovací (pojivové), trofické, svalové, nervové."
    ],
    [
      "Jak se liší epitel a pojivo množstvím mezibuněčné hmoty?",
      "Epitel jí má málo, pojivo zpravidla mnoho."
    ],
    [
      "Jaké jsou dva hlavní typy epitelů podle funkce?",
      "Krycí a žlázové."
    ],
    [
      "Jak se dělí krycí epitely podle vrstev a tvaru?",
      "Jednovrstevné a vícevrstevné; dlaždicové, kubické a cylindrické."
    ],
    [
      "Co patří k budovacím tkáním?",
      "Vazivo, chrupavka a kostní tkáň."
    ],
    [
      "Jaká vlákna obsahuje vazivo?",
      "Kolagenní, elastická a retikulární."
    ],
    [
      "Co spojují šlachy?",
      "Svaly s kostmi."
    ],
    [
      "Jaké tři funkce plní tukové vazivo?",
      "Zásoba energie, tepelná izolace, mechanická ochrana."
    ],
    [
      "Vyjmenuj tři druhy chrupavky a příklady výskytu.",
      "Hyalinní – kloubní plochy; elastická – ušní boltec; vazivová – menisky či meziobratlové ploténky."
    ],
    [
      "Co patří mezi trofické tkáně?",
      "Krev, míza a tkáňový mok."
    ],
    [
      "Jaké jsou tři druhy krevních elementů a jejich funkce?",
      "Erytrocyty – přenos plynů; leukocyty – imunita; trombocyty – zastavení krvácení."
    ],
    [
      "Kde vznikají erytrocyty?",
      "V červené kostní dřeni."
    ],
    [
      "Co je hemoglobin?",
      "Červené krevní barvivo se železem, umožňuje přenos kyslíku."
    ],
    [
      "Jak vzniká míza?",
      "Vstupem tkáňového moku do mízních cév."
    ],
    [
      "Vyjmenuj tři typy svalové tkáně.",
      "Hladká, příčně pruhovaná kosterní, srdeční."
    ],
    [
      "Jaké bílkoviny se účastní svalové kontrakce?",
      "Aktin a myosin."
    ],
    [
      "Která svalovina je mimovolní a má příčné pruhování?",
      "Srdeční."
    ],
    [
      "Z jakých částí se skládá typický neuron?",
      "Tělo, dendrity a axon (neurit)."
    ],
    [
      "Jaký je rozdíl mezi dendritem a axonem?",
      "Dendrity přivádějí signály k tělu neuronu, axon je odvádí."
    ],
    [
      "Jakou funkci mají myelin a neuroglie?",
      "Myelin urychluje vedení vzruchu a chrání axon; neuroglie podporují, chrání a vyživují neurony."
    ]
  ]
};
