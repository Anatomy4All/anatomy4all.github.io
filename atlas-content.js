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
export const modelCatalog=[{id:"horse",chapter:"roviny",topics:[0,1],title:"Kůň – anatomické roviny a směry"}];
