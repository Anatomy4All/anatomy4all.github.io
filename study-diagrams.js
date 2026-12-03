// Lightweight inline teaching diagrams; schematic, not to scale.
const wrap=(body,label='')=>'<svg viewBox="0 0 240 126" role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="126" rx="12" fill="#f7faf8"/>'+body+'</svg>';
const ellipse=(x,y,rx,ry,fill,stroke='#795b8b')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>';
const path=(d,fill='none',stroke='#795b8b',w=2)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const dot=(x,y,r=3,fill='#8756a4')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
const txt=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#314b53" font-size="10" font-family="system-ui,sans-serif">'+t+'</text>';
const nucleus=ellipse(116,62,27,24,'#c7a6df')+dot(117,64,9,'#8762b0');
const mito=(x,y)=>'<g transform="translate('+x+' '+y+')">'+ellipse(0,0,20,11,'#fac88e','#bb8052')+path('M-14 0q5-10 9 0t9 0t9 0','none','#b87243',2)+'</g>';
const er=Array.from({length:4},(_,i)=>path('M84 '+(82+i*6)+'q35 13 67 -1','none','#73a3c6',4)).join('');
const golgi=Array.from({length:4},(_,i)=>path('M153 '+(40+i*6)+'q22 -16 35 1','none','#d27f94',4)).join('');
const ribo=Array.from({length:16},(_,i)=>dot(71+(i*29)%99,29+(i*19)%72,2,'#9471ad')).join('');
const cyto=path('M66 70L90 99M76 91L154 106M154 94l22-22M89 102l76-15','none','#d9ae52',2.4);
const cell=ellipse(120,63,76,51,'#f3d9eb','#ad79b3')+nucleus+mito(80,40)+mito(165,83)+er+golgi+ribo+ellipse(158,31,9,8,'#e1b8df')+cyto;
const epithelial=(layers=1,kind='column')=>{let s=path('M25 97H215','none','#b57b8d',3);for(let l=0;l<layers;l++)for(let i=0;i<9;i++){let h=kind==='flat'?12:kind==='cube'?21:37;let y=95-h*(l+1);s+='<rect x="'+(27+i*21)+'" y="'+y+'" width="20" height="'+h+'" rx="'+Math.min(7,h/2)+'" fill="#f6becd" stroke="#cf889e"/>'+ellipse(37+i*21,y+h*.63,4,kind==='flat'?2:5,'#a06da5');}return s;};
const connective=Array.from({length:7},(_,i)=>path('M20 '+(21+i*12)+'Q80 '+(i%2?108:4)+' 128 '+(28+i*10)+'T220 '+(20+i*13),'none',i%2?'#b8acd9':'#e0a7b3',3)).join('')+ellipse(71,45,13,5,'#9879b6')+ellipse(158,77,13,5,'#9879b6');
const cartilage=(variant='hyaline')=>'<rect x="25" y="13" width="190" height="100" rx="16" fill="#d9e7f2"/>'+Array.from({length:variant==='hyaline'?7:9},(_,i)=>ellipse(48+i%4*47,36+Math.floor(i/4)*34,12,10,'#b3c9e6','#8daac3')+ellipse(48+i%4*47,36+Math.floor(i/4)*34,5,6,'#847ab7')).join('')+(variant==='hyaline'?'':Array.from({length:5},(_,i)=>path('M32 '+(20+i*19)+'Q115 '+(variant==='elastic'?42+i*10:20+i*19)+' 209 '+(20+i*19),'none','#a0acc3',2)).join(''));
const rbc=(x,y)=>ellipse(x,y,15,10,'#e97e7d','#be545b')+ellipse(x,y,7,4,'#f3aba3','#d36a72');
const wbc=(x,y)=>ellipse(x,y,17,17,'#e5d6ef')+ellipse(x-4,y-4,6,8,'#9b80be')+ellipse(x+5,y+5,6,7,'#9b80be');
const blood=rbc(52,37)+rbc(116,25)+rbc(183,38)+rbc(83,90)+rbc(177,96)+wbc(132,67)+dot(40,81,4,'#c6a9c8')+dot(200,68,4,'#c6a9c8');
const muscle=(kind='skeletal')=>Array.from({length:kind==='smooth'?5:4},(_,i)=>{let y=16+i*(kind==='smooth'?19:25);return (kind==='smooth'?path('M24 '+(y+10)+'Q110 '+(y-10)+' 216 '+(y+10)+'Q110 '+(y+30)+' 24 '+(y+10)+'Z','#e7a5a9','#c77c86',1.2):'<rect x="24" y="'+y+'" width="192" height="21" rx="10" fill="#e69da7" stroke="#bf7584"/>'+Array.from({length:14},(_,j)=>path('M'+(33+j*13)+' '+(y+2)+'v17','none','#d3818e',1)).join(''))+ellipse(99+i*11,y+10,8,3,'#9f6b9f');}).join('')+(kind==='heart'?path('M70 10l15 106M146 10l-12 106','none','#9c626e',4):'');
const neuron=path('M70 64Q42 35 26 23M58 54L41 17M48 43L20 48M61 70L27 83L14 76M50 79L37 112M75 48L90 16L110 11M80 76L94 111','none','#b38b51',3)+path('M58 49Q77 34 88 55Q103 70 82 81Q59 91 50 71Z','#f0c77e','#b38b51',2)+ellipse(70,65,8,9,'#a48ac3')+path('M86 66Q123 60 150 66T213 64M211 64l14-17M211 64l16 11M211 64l8 24','none','#b38b51',3)+Array.from({length:5},(_,i)=>'<rect x="'+(98+i*21)+'" y="59" width="16" height="12" rx="6" fill="#c6b5dc" stroke="#9e8abb"/>').join('');
const heart=path('M120 109C104 91 58 68 64 41C69 15 96 14 120 37C145 11 171 18 178 42C185 68 140 94 120 109Z','#e8a1a7','#b66f7b',2)+path('M110 32V13h13v23M139 28V12h12v24','none','#7b9cc2',5);
const vessel=path('M30 37Q120 9 210 37M30 89Q120 117 210 89','none','#d9a1a8',7)+path('M30 37V89M210 37V89','none','#83a9bf',5)+heart.replace('M120 109','M120 109');
const horseBody=path('M47 48Q74 38 102 44Q133 48 167 41Q187 40 193 54L184 76Q151 83 92 78L68 76Z','#e7b989','#9c795a',2);
const horseHead=path('M55 49L45 31L37 25L34 11L43 22L52 19L57 8L61 25L68 34L56 52L31 57L21 48L27 37L37 31Z','#e7b989','#9c795a',2)+dot(43,32,2.4,'#60483b');
const horseNeck=path('M53 29Q68 25 86 43L98 59L67 76L53 52Z','#e7b989','#9c795a',2);
const fore=path('M78 70L96 72L91 91L88 111L95 119H77L79 95Z','#b7d3de','#789cae',2);
const hind=path('M169 68L187 70L173 92L182 111L187 119H169L163 95Z','#b7d3de','#789cae',2);
const horse=(part='all')=>path('M186 46Q211 49 213 87Q206 94 201 78L191 55','none','#9c795a',7)+path('M93 75L102 91L98 116M174 75L192 91L190 117','none','#c1ab96',8)+horseBody+horseNeck+horseHead+fore+hind+(part==='head'?path('M35 25L52 21L60 35L52 49L31 55L22 48L29 37Z','#a6c9a9','#5c9b76',2)+dot(43,32,2.4,'#60483b'):part==='neck'?path('M57 30L81 42L94 57L68 73L57 51Z','#a6c9a9','#5c9b76',2):part==='trunk'?path('M88 46Q132 50 168 43Q188 41 191 56L183 73Q138 80 94 75Z','#a6c9a9','#5c9b76',2):part==='fore'?path('M79 72L95 73L89 92L87 111L93 117H79L81 94Z','#a6c9a9','#5c9b76',2):part==='hind'?path('M170 69L185 72L171 92L180 112L185 117H171L165 95Z','#a6c9a9','#5c9b76',2):'');
const fat=Array.from({length:10},(_,i)=>ellipse(48+i%5*35,38+Math.floor(i/5)*43,17,19,'#f5d992','#c8ae72')+dot(37+i%5*35,49+Math.floor(i/5)*43,3,'#9d84a8')).join('');
const bone=path('M45 31Q25 23 25 42Q22 63 45 67L180 94Q205 107 214 85Q224 61 199 58L60 32Q48 12 35 19Z','#f2e4c9','#ad9980',2)+path('M55 48L186 75','none','#d3ac83',9);
const gland=epithelial(1,'cube')+path('M102 95V65Q76 56 85 36Q101 15 120 34Q139 14 156 36Q164 56 138 65V95Z','#ecc2d7','#ba83ad',2)+path('M120 96V57','none','#a56a9e',3);
const fluids=path('M30 27H210M30 93H210','none','#82b3bb',5)+Array.from({length:7},(_,i)=>ellipse(44+i%4*47,51+Math.floor(i/4)*24,12,9,'#e7d5e8','#a890b7')).join('')+path('M28 34l13 10-13 10M207 74l-12 10 12 10','none','#5799a3',2);
export function diagram(type){
 const map={cell,nucleus,mitochondria:mito(120,63),ribosomes:ellipse(120,63,51,40,'#f3d9eb')+ribo,er,golgi,lysosome:ellipse(120,63,32,29,'#e1b8df')+dot(111,54,5)+dot(131,68,4)+dot(112,77,3),cytoskeleton:ellipse(120,63,66,46,'#f3d9eb')+cyto,membrane:ellipse(120,63,65,45,'#f3d9eb','#ad79b3')+ellipse(120,63,60,40,'none','#ad79b3'),epithelium:epithelial(),layers:epithelial(3,'cube'),flat:epithelial(1,'flat'),gland,connective,cartilage:cartilage(),elasticcartilage:cartilage('elastic'),fat,bone,blood,erythrocyte:rbc(82,60)+rbc(123,44)+rbc(158,78),leukocyte:wbc(120,63),platelet:dot(88,58,8,'#b89ac8')+dot(103,71,7,'#b89ac8')+dot(130,53,8,'#b89ac8')+dot(148,68,7,'#b89ac8'),fluid:fluids,muscle:muscle(),smooth:muscle('smooth'),cardiac:muscle('heart'),neuron,heart,vessel,horse:horse(),head:horse('head'),neck:horse('neck'),trunk:horse('trunk'),fore:horse('fore'),hind:horse('hind')};
 return wrap(map[type]||cell,'Schematické znázornění');
}
export function cardDiagram(k,x){
 const n=x.name.toLowerCase(),g=x.group||'';
 let t='cell';
 if(k===0){t=/hlav[ay]|názvosloví/.test(n)?'head':/krk/.test(n)?'neck':/hrudník|břich|trup|hřbet/.test(n)?'trunk':/hrudní \(přední\)/.test(n)?'fore':/pánevní \(zadní\)/.test(n)?'hind':'horse';}
 if(k===1){t=/membrán/.test(n)?'membrane':/jádro/.test(n)?'nucleus':/ribozom/.test(n)?'ribosomes':/mitochond/.test(n)?'mitochondria':/retikul/.test(n)?'er':/golgi/.test(n)?'golgi':/lyso/.test(n)?'lysosome':/cytoskelet/.test(n)?'cytoskeleton':/mikroskop/.test(n)?'cartilage':'cell';}
 if(k===2){
 if(g.startsWith('Epitel'))t=/žláz/.test(n)?'gland':/krycí/.test(n)?'layers':/tvar/.test(n)?'flat':'epithelium';
 else if(g.startsWith('Budovací'))t=/tuk/.test(n)?'fat':/kostní/.test(n)?'bone':/elastická a vazivová/.test(n)?'elasticcartilage':/chrupav/.test(n)?'cartilage':'connective';
 else if(g.startsWith('Trofické'))t=/erytro/.test(n)?'erythrocyte':/leuko/.test(n)?'leukocyte':/trombo|srážení/.test(n)?'platelet':/míza|mok|plazma/.test(n)?'fluid':'blood';
 else if(g.startsWith('Svalové'))t=/hladká/.test(n)?'smooth':/srdeční/.test(n)?'cardiac':'muscle';
 else if(g.startsWith('Nervová'))t='neuron';
 else t='epithelium';
 }return diagram(t);
}
