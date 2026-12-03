
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
// Original educational 3D geometry. Illustrative models, not microscopic measurements.
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const C={pink:0xe9a4be,purple:0x9963bd,blue:0x5c9cc5,orange:0xf2a251,red:0xcd5365,green:0x65af99,gold:0xe8c06a,cream:0xe2c9a7};
const M=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.55,metalness:0,...extra});
const group=()=>new T.Group();
function mesh(g,geo,mat,x=0,y=0,z=0){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m}
function ell(g,x,y,z,a,b,c,color,extra={}){const m=mesh(g,new T.SphereGeometry(1,28,20),M(color,extra),x,y,z);m.scale.set(a,b,c);return m}
function box(g,x,y,z,a,b,c,color,extra={}){return mesh(g,new T.BoxGeometry(a,b,c),M(color,extra),x,y,z)}
function tube(g,points,r,color,closed=false){const curve=new T.CatmullRomCurve3(points.map(p=>V(...p)),closed);return mesh(g,new T.TubeGeometry(curve,Math.max(14,points.length*5),r,8,closed),M(color))}
function line(g,a,b,r,color){const d=V(...b).sub(V(...a));const m=mesh(g,new T.CylinderGeometry(r,r,d.length(),10),M(color));m.position.copy(V(...a).addScaledVector(d,.5));m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return m}
function mark(g,id,name,desc,object,point){g.userData.labels??=[];g.userData.labels.push({id,name,desc,object,point});object.traverse(n=>{if(n.isMesh)n.userData.part=id});return object}
function subgroup(g,x=0,y=0,z=0){const a=group();a.position.set(x,y,z);g.add(a);return a}
function cell(){
 const g=group();
 const shell=subgroup(g);
 const outer=mesh(shell,new T.SphereGeometry(2,56,36,0,Math.PI*2,0,Math.PI*2),M(C.pink,{transparent:true,opacity:.18,depthWrite:false,side:T.DoubleSide}));
 outer.scale.set(1,.79,.78);
 // Rear hemisphere provides a cutaway surface; the foreground remains open.
 const rear=mesh(shell,new T.SphereGeometry(1.97,44,28,Math.PI,Math.PI,0,Math.PI),M(0xeab4ce,{transparent:true,opacity:.33,depthWrite:false,side:T.DoubleSide}));
 rear.scale.set(1,.79,.78);
 mark(g,'membrane','Cytoplazmatická membrána','Odděluje vnitřek buňky od okolí.',shell,V(-1.6,.65,.25));
 const cy=subgroup(g);ell(cy,0,0,-.7,1.8,1.33,.75,0xf6d8e6,{transparent:true,opacity:.20,depthWrite:false});
 mark(g,'cytoplasm','Cytoplazma','Prostředí, v němž se nacházejí organely.',cy,V(1.25,-.65,.32));
 const nu=subgroup(g,-.30,.12,.02);ell(nu,0,0,0,.72,.69,.66,C.purple,{transparent:true,opacity:.52,depthWrite:false});ell(nu,0,0,0,.61,.58,.55,0xb991d5,{transparent:true,opacity:.56,depthWrite:false});
 const nucleolus=ell(nu,.12,.08,.28,.25,.25,.22,0x684087);
 for(let i=0;i<7;i++)ell(nu,Math.sin(i*2.7)*.4,Math.cos(i*1.6)*.36,.1,.07,.07,.07,0x77519c);
 mark(g,'nucleus','Jádro','Obsahuje genetickou informaci.',nu,V(-.48,.57,.45));mark(g,'nucleolus','Jadérko','Podílí se na tvorbě ribozomů.',nucleolus,V(-.18,.20,.53));
 function mitochondrion(x,y,z,rot){
  const a=subgroup(g,x,y,z);a.rotation.z=rot;
  ell(a,0,0,0,.47,.23,.23,C.orange,{transparent:true,opacity:.78});ell(a,0,0,0,.41,.19,.19,0xf7cd89);
  const pts=Array.from({length:25},(_,i)=>[-.34+i*.028,Math.sin(i*1.26)*.12,.13]);tube(a,pts,.028,0xb76a34);
  return a;
 }
 const mi=mitochondrion(-1.08,-.69,.55,.42);mitochondrion(1.05,.68,.19,-.48);mitochondrion(.88,-.85,-.35,.3);
 mark(g,'mitochondria','Mitochondrie','Buněčné dýchání a tvorba ATP.',mi,V(-1.08,-.69,.82));
 const er=subgroup(g,-.35,-.73,.18);
 for(let i=0;i<5;i++){const pts=Array.from({length:13},(_,j)=>[-.73+j*.115,Math.sin(j*.50+i*.25)*.16-i*.085,.15+Math.cos(j*.40)*.20+i*.025]);tube(er,pts,.066,C.blue);for(let j=0;j<12;j++)ell(er,...pts[j].map((v,n)=>n===2?v+.075:v),.035,.035,.035,0x71529c)}
 mark(g,'er','Endoplazmatické retikulum','Membránová síť, syntéza a transport látek.',er,V(-.28,-.85,.64));
 const gol=subgroup(g,1.04,.02,.30);
 for(let i=0;i<5;i++){const pts=Array.from({length:13},(_,j)=>[-.30+j*.05,Math.cos((j-6)*.22)*.17+i*.10,Math.sin(j*.4)*.06]);tube(gol,pts,.055,0xc45c84);}
 for(let i=0;i<5;i++)ell(gol,.36+Math.sin(i*2)*.10,i*.11-.04,.08,.065,.065,.065,0xe68bac);
 mark(g,'golgi','Golgiho aparát','Upravuje, třídí a balí látky.',gol,V(1.12,.48,.51));
 const lys=subgroup(g,-1.23,.62,.34);ell(lys,0,0,0,.20,.18,.18,0xc57bb0);for(let i=0;i<5;i++)ell(lys,Math.sin(i*3)*.10,Math.cos(i*2)*.10,.13,.035,.035,.035,0x8a4c99);
 mark(g,'lysosome','Lysozom','Obsahuje enzymy štěpící látky.',lys,V(-1.23,.62,.55));
 const ribs=subgroup(g,.24,1.0,.38);for(let i=0;i<17;i++)ell(ribs,Math.sin(i*2.4)*.35,Math.cos(i*2.1)*.19,Math.sin(i*1.9)*.13,.052,.052,.052,0x765198);
 mark(g,'ribosomes','Ribozomy','Místo tvorby bílkovin.',ribs,V(.24,1.06,.53));
 const cyto=subgroup(g);for(let i=0;i<6;i++)tube(cyto,[[.25+i*.12,-1.0,.35],[.75+i*.10,-.58,.53],[1.35,-.32+i*.10,.33]],.023,C.gold);
 mark(g,'cytoskeleton','Cytoskelet','Síť vláken zajišťující oporu a pohyb.',cyto,V(1.25,-.68,.56));
 return g;
}
function tissue(type){
 const g=group();const color=type==='blood'?C.red:type==='nerve'?C.gold:type==='connective'?0x9ab5d2:C.pink;
 if(['epithelium','layers','flat','cuboid','gland'].includes(type)){
  box(g,0,-.62,0,3.8,.18,1.9,0xc7909d);let h=type==='flat'?.23:type==='cuboid'?.6:1.04;
  const rows=type==='layers'?3:1;
  for(let l=0;l<rows;l++)for(let i=0;i<6;i++)for(let j=0;j<3;j++){
   const x=-1.52+i*.60,z=-.64+j*.64,y=-.47+h/2+l*.42;
   if(type==='gland'&&i===2&&j===1)continue;
   const a=ell(g,x,y,z,.29,rows===3?.24:h/2,.30,0xf1adbf);ell(g,x,y-.10,z+.23,.11,.14,.065,C.purple);
   if(type==='epithelium'&&l===0)for(let k=0;k<4;k++)line(g,[x-.16+k*.10,y+h/2-.02,z],[x-.16+k*.10,y+h/2+.12,z],.024,0xf5c1c8);
  }
  if(type==='gland'){for(let i=0;i<8;i++){const a=i*Math.PI/4;ell(g,Math.cos(a)*.5,-.35,Math.sin(a)*.45,.27,.25,.27,0xd78eaf)}tube(g,[[0,-.3,0],[0,.3,0],[0,.76,0]],.12,0xa56a9e);}
  mark(g,'epithelial','Epitelové buňky','Těsně uspořádané buňky na bazální membráně.',g,V(.5,.2,.9));
 }else if(['connective','collagen','elastic','reticular','fat','cartilage','elasticcartilage','bone'].includes(type)){
  if(type==='fat'){for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=-1.5+i*.72,z=-.65+j*.65;ell(g,x,0,z,.37,.45,.36,0xf2d58a);ell(g,x-.22,-.13,z+.16,.075,.09,.07,C.purple)}}
  else if(['cartilage','elasticcartilage'].includes(type)){box(g,0,-.12,0,3.7,1.2,1.8,0x99b9d8,{transparent:true,opacity:.4,depthWrite:false});for(let i=0;i<12;i++){const x=-1.4+(i%4)*.9,y=-.37+Math.floor(i/4)*.35,z=.58*Math.sin(i*1.9);ell(g,x,y,z,.20,.18,.18,0x678caf,{transparent:true,opacity:.55});ell(g,x,y,z,.10,.10,.10,C.purple)}if(type==='elasticcartilage')for(let i=0;i<7;i++)tube(g,[[-1.7,-.4+i*.13,-.6],[0,.3*Math.sin(i),0],[1.7,-.4+i*.13,.5]],.032,0x687895);}
  else if(type==='bone'){const m=mesh(g,new T.CylinderGeometry(.8,.8,2.7,40,1,true),M(0xe6ccaa));m.rotation.z=Math.PI/2;for(let i=0;i<6;i++){const ring=mesh(g,new T.TorusGeometry(.24+i*.085,.026,8,40),M(0xb68c69),1.37,0,0);ring.rotation.y=Math.PI/2;}line(g,[-1.4,0,0],[1.4,0,0],.10,C.red);}
  else{box(g,0,-.15,0,3.6,.95,1.8,0xf3d9d4,{transparent:true,opacity:.22,depthWrite:false});for(let i=0;i<12;i++){const p=Array.from({length:9},(_,j)=>[-1.75+j*.44,Math.sin(j*.55+i*1.45)*(type==='collagen'?.12:.35)+(i%3)*.20-.3,Math.cos(i*1.9+j*.49)*.63]);tube(g,p,type==='collagen'?.10:.055,type==='elastic'?0xb69bc1:i%2?0xb7a2d0:0xe0a1a1);}for(let i=0;i<5;i++)ell(g,Math.sin(i*2.4)*1.3,Math.cos(i*2.1)*.32,.42,.23,.08,.09,C.purple)}
  mark(g,'connective','Pojivová tkáň','Buňky v mezibuněčné hmotě; opora, spojení a ochrana.',g,V(.2,.25,.8));
 }else if(['blood','erythrocyte','leukocyte','platelet','plasma','fluid','clot','bloodgroups'].includes(type)){
  function red(x,y,z,rot){const pts=[];for(let i=0;i<=24;i++){const r=i/24*.32;pts.push(new T.Vector2(r,.055+.065*Math.sin(Math.PI*i/24)));}for(let i=24;i>=0;i--){const r=i/24*.32;pts.push(new T.Vector2(r,-.055-.065*Math.sin(Math.PI*i/24)));}const m=mesh(g,new T.LatheGeometry(pts,36),M(0xca4452),x,y,z);m.rotation.set(rot,.3,rot/2);return m}
  function white(x,y,z){ell(g,x,y,z,.40,.4,.4,0xe7d8ee);for(let j=0;j<3;j++)ell(g,x+Math.sin(j*2.1)*.15,y+Math.cos(j*2.1)*.16,z+.28,.15,.13,.12,0x9871b5);}
  if(type==='erythrocyte'){red(-.68,0,0,.65);red(.55,.15,.30,1.1);red(.1,-.38,-.4,.15);}
  else if(type==='leukocyte'){white(0,0,0);red(-.9,-.15,.2,.9);red(.9,.15,-.1,.5);}
  else if(type==='platelet'){for(let i=0;i<8;i++)ell(g,Math.sin(i*2.2)*.85,Math.cos(i*2)*.55,Math.sin(i*1.5)*.4,.14,.055,.10,0xb790c4)}
  else if(type==='plasma'||type==='fluid'){box(g,0,-.16,0,3.4,.8,1.8, type==='plasma'?0xf1ca79:0x92c9ca,{transparent:true,opacity:.56,depthWrite:false});for(let i=0;i<18;i++)ell(g,Math.sin(i*2.3)*1.5,Math.cos(i*1.7)*.3,Math.sin(i*1.4)*.7,.045,.045,.045,C.blue);}
  else{box(g,0,0,0,3.7,1.5,1.8,0xf1b8ab,{transparent:true,opacity:.13,depthWrite:false});for(let i=0;i<12;i++)red(Math.sin(i*2.4)*1.45,Math.cos(i*1.9)*.55,Math.sin(i*1.3)*.65,i*.6);white(.25,.05,.4);for(let i=0;i<6;i++)ell(g,Math.sin(i*2.3)*1.5,.4*Math.cos(i),.5,.09,.04,.07,0xc095ca);if(type==='clot')for(let i=0;i<10;i++)tube(g,[[-1.5,Math.sin(i)*.55,.7],[0,Math.cos(i)*.55,.2],[1.5,Math.sin(i*2)*.55,.7]],.018,0xd9c2ad);}
  mark(g,'blood','Krev a tekutiny','Transport látek a ochrana organismu.',g,V(.4,.25,.72));
 }else if(['muscle','smooth','cardiac'].includes(type)){
  for(let i=0;i<6;i++){const y=-.52+(i%3)*.5,z=-.40+Math.floor(i/3)*.8;
   if(type==='smooth'){ell(g,0,y,z,1.65,.20,.25,0xdd8b9b);ell(g,0,y,z+.23,.18,.06,.05,C.purple);}
   else{const a=mesh(g,new T.CylinderGeometry(.23,.23,3.4,20),M(0xd67a89),0,y,z);a.rotation.z=Math.PI/2;for(let j=0;j<20;j++){const ring=mesh(g,new T.TorusGeometry(.232,.019,6,24),M(0xb95469),-1.6+j*.17,y,z);ring.rotation.y=Math.PI/2;}ell(g,-.8+i*.25,y+.16,z+.14,.12,.05,.06,C.purple);if(type==='cardiac'){box(g,.2+i*.11,y,z,.055,.45,.45,0x8f4d65);line(g,[.7,y,z],[1.5,y+.35,z+.20],.14,0xc96a7c);}}
  }mark(g,'muscle','Svalová vlákna','Kontrakce a pohyb; typ svaloviny určuje její stavbu.',g,V(0,.5,.75));
 }else if(['nerve','myelin','synapse','glia','neurontypes'].includes(type)){
  const soma=ell(g,-.85,0,0,.42,.4,.40,C.gold);ell(g,-.85,0,.31,.16,.17,.1,C.purple);
  for(let i=0;i<7;i++){const a=i*2*Math.PI/7;const q=[-.85+Math.cos(a)*.80,Math.sin(a)*.80,Math.sin(i)*.28];tube(g,[[-.85,0,0],q],.065,C.gold);for(let j=0;j<2;j++)tube(g,[q,[q[0]+Math.cos(a+j-.5)*.33,q[1]+Math.sin(a+j-.5)*.33,q[2]+.16]],.027,C.gold);}
  tube(g,[[-.5,0,0],[.1,.05,0],[.9,-.06,.1],[1.65,.05,0]],.055,0xe1aa57);
  for(let i=0;i<5;i++){const a=mesh(g,new T.CapsuleGeometry(.13,.25,4,12),M(0xc3b4df),-.15+i*.34,0,.04);a.rotation.z=Math.PI/2;}
  for(let i=0;i<4;i++)tube(g,[[1.5,.05,0],[1.85,.24-i*.16,.2*Math.sin(i)],[2.0,.35-i*.22,.25*Math.sin(i)]],.027,C.gold);
  if(type==='glia')for(let i=0;i<5;i++){const x=Math.sin(i*2.4)*1.5,y=Math.cos(i*2.5)*.7,z=-.5;ell(g,x,y,z,.17,.17,.17,0x77aeab);for(let j=0;j<4;j++)line(g,[x,y,z],[x+.35*Math.cos(j*1.57),y+.35*Math.sin(j*1.57),z],.025,0x77aeab)}
  mark(g,'neuron','Tělo neuronu a dendrity','Příjem a zpracování signálů.',soma,V(-.85,.35,.3));mark(g,'axon','Axon a myelin','Vedení nervového vzruchu.',g,V(.7,.12,.2));mark(g,'terminal','Nervová zakončení','Předávají signál další buňce.',g,V(1.9,.2,.2));
 }return g;
}
function heart(system=false){
 const g=group();ell(g,-.25,-.12,0,.57,.83,.50,0xbc5362);ell(g,.25,-.18,.08,.50,.66,.48,0xce6873);ell(g,-.35,.54,0,.36,.34,.33,0xd57d87);
 tube(g,[[.10,.3,-.13],[.12,.85,-.13],[.37,1.10,-.10],[.67,.88,-.10]],.14,C.red);
 tube(g,[[-.32,.3,.06],[-.37,.78,.08],[-.60,.93,.12]],.13,C.blue);
 tube(g,[[.25,.36,.15],[.65,.65,.12],[.92,.56,.05]],.12,C.blue);
 if(system){tube(g,[[-.65,.55,0],[-1.8,.85,0],[-2.15,0,0],[-1.7,-.8,0],[-.45,-.60,0]],.06,C.blue);tube(g,[[.6,.80,0],[1.9,.85,0],[2.2,0,0],[1.8,-.85,0],[.48,-.63,0]],.06,C.red);for(let i=0;i<5;i++)line(g,[1.78,-.60+i*.30,.02],[-1.72,-.60+i*.30,.02],.023,0xc5a9b5)}
 return g;
}
let horsePromise;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const horseParts=[
 ['head','Hlava','Hlava, nosní hřbet, čenich, oči, uši.',/^(hlava|nosnih[rř]bet|cenich|spodnipysk|nozdra|oko|ucho)/],
 ['neck','Krk','Šíje, boční plocha a hrdlo.',/^(krk|korenkrku)/],
 ['trunk','Trup','Hrudník, hřbet, břicho a záď.',/^(trupkone|hrudnik|zad)$/],
 ['fore','Hrudní končetiny','Plece, předloktí, karpus, záprstí, spěnka a kopyto.',/predni/],
 ['hind','Pánevní končetiny','Kyčel, stehno, hlezno, bérec, spěnka a kopyto.',/zadni/],
 ['tail','Ocas','Kořen a žíně ocasu.',/^(korenocasu|zineocasu)/]
];
const horseDetailParts=[
 ['head','nose','Nosní hřbet',/^nosnihrbet/],['head','nostrils','Nozdry',/^nozdra/],['head','muzzle','Čenich',/^cenich/],['head','eyes','Oči',/^oko/],['head','ears','Ušní boltce',/^ucho/],
 ['neck','neckroot','Kořen krku',/^korenkrku/],['trunk','chest','Hrudník',/^hrudnik/],['trunk','croup','Záď',/^zad$/],
 ['fore','shoulder','Plece',/^plecepredni/],['fore','foreupper','Horní část hrudní končetiny',/^hornicastpredni/],['fore','carpus','Karpus (zápěstí)',/^karpuspredni/],['fore','metacarpus','Metakarpus (záprstí)',/^metakarpuspredni/],['fore','forepastern','Spěnka',/^spenkapredni/],['fore','forehoof','Kopyto',/^kopytopredni/],
 ['hind','hip','Kyčel',/^kycelzadni/],['hind','thigh','Stehno',/^stehnozadni/],['hind','hock','Hlezno',/^hleznozadni/],['hind','shank','Zadní bérec',/^zadnibereczadni/],['hind','hindpastern','Spěnka',/^spenkazadni/],['hind','hindhoof','Kopyto',/^kopytozadni/],
 ['tail','tailroot','Kořen ocasu',/^korenocasu/]
];
async function horse(){
 if(!horsePromise)horsePromise=new GLTFLoader().loadAsync('./models/kun.glb').then(x=>x.scene);
 const original=await horsePromise;const g=group();const body=original.clone(true);g.add(body);
 body.updateWorldMatrix(true,true);const b=new T.Box3().setFromObject(body),s=b.getSize(V()),c=b.getCenter(V());
 const factor=4/Math.max(s.x,s.y,s.z);body.scale.multiplyScalar(factor);body.position.sub(c.multiplyScalar(factor));body.updateWorldMatrix(true,true);
 for(const [id,name,desc,re] of horseParts){
  const nodes=[];body.traverse(n=>{if(n.isMesh&&re.test(norm(n.name))){n.material=Array.isArray(n.material)?n.material.map(m=>m.clone()):n.material.clone();n.userData.part=id;nodes.push(n);}});
  if(!nodes.length)continue;
  const bounds=new T.Box3();nodes.forEach(n=>bounds.expandByObject(n));const p=bounds.getCenter(V());p.z=bounds.max.z+.06;
  g.userData.labels??=[];g.userData.labels.push({id,name,desc,object:null,nodes,point:p});
 }
 for(const [parent,id,name,re] of horseDetailParts){
  const nodes=[];body.traverse(n=>{if(n.isMesh&&re.test(norm(n.name)))nodes.push(n);});if(!nodes.length)continue;
  const bounds=new T.Box3();nodes.forEach(n=>bounds.expandByObject(n));const p=bounds.getCenter(V());p.z=bounds.max.z+.045;
  g.userData.labels??=[];g.userData.labels.push({id,name,desc:'Detail krajiny na výukovém modelu koně.',nodes,point:p,parent});
 }
 return g;
}

 // Local CC BY model, original metadata: Lauri Purhonen, Animal cell - Downloadable.
 // Convert the discontinued specular-glossiness glTF extension to core PBR
 // before parsing; keep original diffuse textures, transparency and emissive maps.
async function compatibleCellBuffer(){
 const response=await fetch('./models/cell.glb');if(!response.ok)throw Error('cell.glb: '+response.status);
 const buffer=await response.arrayBuffer(),dv=new DataView(buffer);
 if(dv.getUint32(0,true)!==0x46546c67||dv.getUint32(4,true)!==2)throw Error('Neplatný GLB');
 const oldLength=dv.getUint32(12,true),json=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,oldLength)));
 const legacy='KHR_materials_pbrSpecularGlossiness';
 for(const mat of json.materials||[]){
  const p=mat.extensions?.[legacy];if(!p)continue;
  mat.pbrMetallicRoughness={baseColorFactor:p.diffuseFactor||[1,1,1,1],metallicFactor:0,roughnessFactor:Math.max(.35,1-(p.glossinessFactor??1)*.6)};
  if(p.diffuseTexture)mat.pbrMetallicRoughness.baseColorTexture=p.diffuseTexture;
  delete mat.extensions[legacy];if(!Object.keys(mat.extensions).length)delete mat.extensions;
 }
 for(const key of ['extensionsUsed','extensionsRequired'])if(json[key]){json[key]=json[key].filter(x=>x!==legacy);if(!json[key].length)delete json[key];}
 const encoded=new TextEncoder().encode(JSON.stringify(json)),length=(encoded.length+3)&~3;
 const tail=new Uint8Array(buffer,20+oldLength),out=new Uint8Array(20+length+tail.length),head=new DataView(out.buffer);
 head.setUint32(0,0x46546c67,true);head.setUint32(4,2,true);head.setUint32(8,out.length,true);head.setUint32(12,length,true);head.setUint32(16,0x4e4f534a,true);
 out.fill(32,20,20+length);out.set(encoded,20);out.set(tail,20+length);return out.buffer;
}
const importedCellParts=[
 ['membrane','Cytoplazmatická membrána','Ohraničuje buňku a reguluje průchod látek.', ['Sphere.001_0'],[-2.85,.3,.02]],
 ['cytoplasm','Cytoplazma','Prostředí, v němž se nacházejí organely.', ['Sphere_0'],[2.05,.05,-.65]],
 ['nucleus','Jádro','Obsahuje genetickou informaci. Jaderný obal odděluje jádro od cytoplazmy.', ['Icosphere_0','Roundcube_0','Icosphere.002_0'],[-.55,1.35,.86]],
 ['nucleolus','Jadérko','Podílí se na tvorbě ribozomů.', ['Roundcube.001_0'],[-.38,.55,.56]],
 ['mitochondria','Mitochondrie','Buněčné dýchání a tvorba ATP.', ['Sphere.002_0','Sphere.005_0'],[-.38,-3.24,.24]],
 ['er','Endoplazmatické retikulum','Membránová síť, syntéza a transport látek.', ['BezierCurve_0'],[-1.78,.65,.14]],
 ['golgi','Golgiho aparát','Upravuje, třídí a balí látky.', ['BezierCurve.002_0'],[1.46,-1.88,.18]],
 ['centrioles','Centrioly','Podílejí se na organizaci mikrotubulů; některé další drobné struktury jsou ve stejném objektu.', ['Roundcube.000_0'],[-1.12,-2.36,.12]]
];
let importedCellPromise;
async function importedCell(id='cell'){
 if(!importedCellPromise)importedCellPromise=compatibleCellBuffer().then(buffer=>new GLTFLoader().parseAsync(buffer,new URL('./models/',location.href).href)).then(x=>x.scene).catch(e=>{importedCellPromise=null;throw e;});
 const original=await importedCellPromise,g=group(),axis=group(),body=original.clone(true);g.add(axis);axis.add(body);
 // The Sketchfab root rotates the open cut plane towards +Y. Undo that
 // rotation so its natural front is +Z, aligned with the study viewer.
 axis.rotation.x=Math.PI/2;axis.updateWorldMatrix(true,true);
 const bounds=new T.Box3().setFromObject(axis),size=bounds.getSize(V()),center=bounds.getCenter(V()),factor=4.2/Math.max(size.x,size.y,size.z);
 axis.scale.setScalar(factor);axis.position.copy(center.multiplyScalar(-factor));axis.updateWorldMatrix(true,true);
 const byName=new Map();
 body.traverse(n=>{if(n.isMesh){byName.set(n.name,n);n.material=Array.isArray(n.material)?n.material.map(m=>m.clone()):n.material.clone();n.userData.cellShared=true;}});
 g.userData.importedCell=true;g.userData.labels=[];
 for(const [part,name,desc,names,anchor] of importedCellParts){
  const nodes=names.map(n=>byName.get(n)||byName.get(n.replace(/\./g,''))).filter(Boolean);
  if(!nodes.length)continue;
  nodes.forEach(n=>{n.userData.part=part;});
  // anchor coordinates are from the verified original mesh projection.
  const point=V(...anchor).multiplyScalar(factor).add(axis.position);
  g.userData.labels.push({id:part,name,desc,nodes,point});
 }
 if(id!=='cell'){
  const selected=g.userData.labels.find(x=>x.id===id);
  if(selected){const keep=new Set(selected.nodes);if(id==='nucleus')g.userData.labels.find(x=>x.id==='nucleolus')?.nodes.forEach(n=>keep.add(n));
   body.traverse(n=>{if(n.isMesh&&!keep.has(n)){for(const m of (Array.isArray(n.material)?n.material:[n.material])){m.transparent=true;m.opacity=Math.min(m.opacity,.16);m.depthWrite=false;}}});
  }
 }
 return g;
}

function isolateCell(id){
 const full=cell();if(id==='cell')return full;
 const part=full.userData.labels.find(x=>x.id===id);if(!part||['membrane','cytoplasm'].includes(id)){full.traverse(n=>{if(n.isMesh&&n.userData.part!==id){n.material=n.material.clone();n.material.transparent=true;n.material.opacity=.13;n.material.depthWrite=false;}});return full;}
 // Keep the entire cell as faint context and emphasize the selected organelle.
 full.traverse(n=>{if(n.isMesh&&n.userData.part!==id&&!(id==='nucleus'&&n.userData.part==='nucleolus')){n.material=n.material.clone();n.material.transparent=true;n.material.opacity=.12;n.material.depthWrite=false;}});
 return full;
}
const entries={
 'stavba-zklady-0':'horse','stavba-zklady-1':'horse','stavba-zklady-2':'horse','stavba-zklady-3':'horse','stavba-krajinyhlavyakrku-0':'head','stavba-krajinyhlavyakrku-1':'neck','stavba-krajinytrupu-0':'horse','stavba-krajinytrupu-1':'trunk','stavba-krajinytrupu-2':'trunk','stavba-krajinykonetin-0':'fore','stavba-krajinykonetin-1':'hind','stavba-krajinykonetin-2':'horse',
 'stavba-zkladnstavba-0':'cell','stavba-zkladnstavba-1':'membrane','stavba-zkladnstavba-2':'cytoplasm','stavba-zkladnstavba-3':'nucleus','stavba-bunnorganely-0':'ribosomes','stavba-bunnorganely-1':'mitochondria','stavba-bunnorganely-2':'er','stavba-bunnorganely-3':'golgi','stavba-bunnorganely-4':'lysosome','stavba-bunnorganely-5':'cytoskeleton','stavba-odbukykorganismu-0':'heart','stavba-odbukykorganismu-1':'cartilage',
 'stavba-pehledtkn-0':'epithelium','stavba-pehledtkn-1':'tissues','stavba-epitelovvstelkovtkn-0':'epithelium','stavba-epitelovvstelkovtkn-1':'layers','stavba-epitelovvstelkovtkn-2':'cuboid','stavba-epitelovvstelkovtkn-3':'gland','stavba-budovacpojivovtkn-0':'connective','stavba-budovacpojivovtkn-1':'connective','stavba-budovacpojivovtkn-2':'collagen','stavba-budovacpojivovtkn-3':'elastic','stavba-budovacpojivovtkn-4':'reticular','stavba-budovacpojivovtkn-5':'fat','stavba-budovacpojivovtkn-6':'cartilage','stavba-budovacpojivovtkn-7':'cartilage','stavba-budovacpojivovtkn-8':'elasticcartilage','stavba-budovacpojivovtkn-9':'bone',
 'stavba-troficktkn-0':'fluid','stavba-troficktkn-1':'blood','stavba-troficktkn-2':'erythrocyte','stavba-troficktkn-3':'leukocyte','stavba-troficktkn-4':'platelet','stavba-troficktkn-5':'plasma','stavba-troficktkn-6':'clot','stavba-troficktkn-7':'bloodgroups','stavba-troficktkn-8':'fluid','stavba-troficktkn-9':'fluid',
 'stavba-svalovtkn-0':'muscle','stavba-svalovtkn-1':'smooth','stavba-svalovtkn-2':'muscle','stavba-svalovtkn-3':'cardiac','stavba-nervovtk-0':'nerve','stavba-nervovtk-1':'nerve','stavba-nervovtk-2':'myelin','stavba-nervovtk-3':'neurontypes','stavba-nervovtk-4':'synapse','stavba-nervovtk-5':'glia'
};
const types=['epithelium','connective','blood','muscle','nerve'];
const typeNames=['Epitelová','Budovací (pojivová)','Trofická','Svalová','Nervová'];
function tissueAtlas(){const g=group();types.forEach((type,i)=>{const a=tissue(type);a.scale.setScalar(.60);a.position.set((i%3-1)*2.65,i<3?.8:-1.15,0);g.add(a);mark(g,type,typeNames[i],a.userData.labels?.[0]?.desc||'',a,V(a.position.x,a.position.y+.45,.6));});return g}
async function build(type){if(['horse','head','neck','trunk','fore','hind','tail'].includes(type)){const g=await horse();if(type!=='horse'){g.traverse(n=>{if(n.isMesh&&n.userData.part===type){const mats=Array.isArray(n.material)?n.material:[n.material];mats.forEach(m=>{m.color?.setHex(0x429a91);});}});}return g;}if(['cell','membrane','cytoplasm','nucleus','nucleolus','ribosomes','mitochondria','er','golgi','lysosome','cytoskeleton'].includes(type))return ['ribosomes','lysosome','cytoskeleton'].includes(type)?isolateCell(type):importedCell(type);if(type==='heart'||type==='vessel')return heart(type==='vessel');if(type==='tissues')return tissueAtlas();return tissue(type);}
function scene(){const s=new T.Scene();s.background=new T.Color(0xf5f8f7);s.add(new T.HemisphereLight(0xfffaf5,0x839da9,2.1));const l=new T.DirectionalLight(0xfff5e8,2.8);l.position.set(4,6,5);s.add(l);const back=new T.DirectionalLight(0xdce9ff,1.5);back.position.set(-5,3,-4);s.add(back);return s}
function cameraFor(g,aspect,dir=V(3,2,6)){
 const b=new T.Box3().setFromObject(g),size=b.getSize(V()),center=b.getCenter(V()),span=Math.max(size.y,size.x/aspect,size.z/aspect)*1.45;
 const c=new T.OrthographicCamera(-span*aspect/2,span*aspect/2,span/2,-span/2,.01,100);c.position.copy(center).add(dir.normalize().multiplyScalar(15));c.lookAt(center);c.updateProjectionMatrix();return {c,center,span};
}
function renderer(){const r=new T.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});r.outputColorSpace=T.SRGBColorSpace;r.setPixelRatio(1);return r}
function disposeObject(g){g.traverse(n=>{if(n.isMesh){if(!n.userData.horseShared&&!n.userData.cellShared)n.geometry?.dispose();(Array.isArray(n.material)?n.material:[n.material]).forEach(m=>m?.dispose());}})}
const imageCache=new Map();let thumbRenderer=null;
async function thumbnail(type){if(imageCache.has(type))return imageCache.get(type);
 const p=(async()=>{const g=await build(type),s=scene();s.add(g);const isHorse=['horse','head','neck','trunk','fore','hind','tail'].includes(type);if(!thumbRenderer)thumbRenderer=renderer();thumbRenderer.setSize(520,300,false);const {c}=cameraFor(g,520/300,isHorse?V(-.4,.28,6):g.userData.importedCell?V(.15,.10,6):V(2,1.7,6));thumbRenderer.render(s,c);const url=thumbRenderer.domElement.toDataURL('image/webp',.88);s.remove(g);if(!isHorse)disposeObject(g);return url;})();imageCache.set(type,p);try{return await p}catch(e){imageCache.delete(type);throw e}}
export async function hydrateStudyImages(root){for(const img of root.querySelectorAll('img[data-study-image]')){if(!img.isConnected)break;const raw=img.dataset.studyImage,type=entries[raw]||raw;try{const url=await thumbnail(type);if(img.isConnected){img.src=url;img.classList.add('rendered');}}catch(e){if(img.isConnected){img.removeAttribute('src');img.alt='Ilustraci se nepodařilo načíst';}console.warn('Study image',type,e);}await new Promise(r=>requestAnimationFrame(r));}}
let current=null,serial=0;
export function unmountStudyModel(){serial++;if(current){current();current=null}}
export async function mountStudyModel(host,k){
 unmountStudyModel();const generation=serial;
 const title=k===1?'Stavba živočišné buňky':k===2?'Pět skupin tkání':'Krajiny těla koně';
 host.innerHTML='<header class="study3d-head"><div><small>INTERAKTIVNÍ 3D ATLAS</small><h3>'+title+'</h3></div><span>Výukový model</span></header><div class="study3d-tools"><button type="button" data-local="reset">Vystředit</button><button type="button" data-local="rotate" aria-pressed="false">Otáčet</button><button type="button" data-local="labels" aria-pressed="true">Popisky</button><button type="button" data-local="plus">+</button><button type="button" data-local="minus">−</button></div><div class="study3d-layout"><div class="study3d-stage" aria-label="Interaktivní model. Tažením otáčej, kolečkem nebo dvěma prsty přibližuj."><div class="study3d-loading">Načítám prostorový model…</div><div class="study3d-labels"></div></div><aside class="study3d-side"><strong>Prozkoumej jednotlivé části</strong><div class="study3d-parts"></div><p class="study3d-detail">Vyber popisek nebo část modelu.</p></aside></div><p class="study3d-note">'+(k===0?'Model koně znázorňuje hlavní krajiny; hranice krajin jsou orientační. Podkladové názvosloví skotu je v textu.':k===2?'Prostorové vzorky znázorňují charakteristickou stavbu, nikoliv skutečné měřítko.':'Výukový řez buňkou. Ribozomy, lysozomy a cytoskelet nelze v tomto GLB bezpečně označit samostatně; vysvětlení zůstává v teorii.')+'</p>'+(k===1?'<p class="study3d-note">Model: <a href="https://sketchfab.com/3d-models/animal-cell-downloadable-ddc40bb0900544959f02d3ff83c32615" target="_blank" rel="noopener">Animal cell – Downloadable</a> – Lauri Purhonen, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Upraveno pro Anatomy4All: materiály, orientace a české popisky.</p>':'');
 const stage=host.querySelector('.study3d-stage'),overlay=host.querySelector('.study3d-labels'),parts=host.querySelector('.study3d-parts'),detail=host.querySelector('.study3d-detail');
 let g;try{g=await build(k===1?'cell':k===2?'tissues':'horse');}catch(e){if(host.isConnected)stage.querySelector('.study3d-loading').textContent='3D model se nepodařilo načíst.';return;}if(generation!==serial||!host.isConnected)return;
 let r;try{r=renderer();}catch(e){stage.querySelector('.study3d-loading').textContent='3D model vyžaduje WebGL.';return;}
 r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));r.domElement.className='study3d-canvas';stage.prepend(r.domElement);stage.querySelector('.study3d-loading').remove();
 const s=scene();s.add(g);const aspect=()=>Math.max(.5,stage.clientWidth/Math.max(1,stage.clientHeight));const initialDir=k===0?V(-.25,.18,6):k===1?V(0,.08,6):V(2,1.5,6);let fit=cameraFor(g,aspect(),initialDir.clone()),cam=fit.c;
 const controls=new OrbitControls(cam,r.domElement);controls.target.copy(fit.center);controls.enablePan=false;controls.enableDamping=true;controls.autoRotateSpeed=.7;controls.minZoom=.65;controls.maxZoom=3.5;controls.update();
 let selected=null,show=true,frame=0,stopped=false,labels=[],allLabels=[],horseGroup=null,originalMaterials=new Map();
 function clearHighlight(){for(const [n,m] of originalMaterials){const now=Array.isArray(n.material)?n.material:[n.material];now.forEach(x=>x.dispose());n.material=m;}originalMaterials.clear();}
 function pick(id,focus=false){const item=allLabels.find(x=>x.id===id);if(!item)return;clearHighlight();selected=id;if(k===0&&!item.parent){horseGroup=id;setLabels();}detail.textContent=item.name+' — '+item.desc;parts.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.part===id)));overlay.querySelectorAll('button').forEach(b=>b.classList.toggle('selected',b.dataset.part===id));
 const nodes=item.nodes||[];if(item.object)item.object.traverse(n=>{if(n.isMesh&&(n.userData.part===id||k===2))nodes.push(n)});
 for(const n of new Set(nodes)){originalMaterials.set(n,n.material);n.material=Array.isArray(n.material)?n.material.map(m=>m.clone()):n.material.clone();for(const m of (Array.isArray(n.material)?n.material:[n.material])){m.emissive?.setHex(0x1d665b);m.emissiveIntensity=.33;}}
 if(focus&&((k===2&&item.object)||(k===0&&item.nodes?.length)||(k===1&&item.nodes?.length&&item.id!=='membrane'&&item.id!=='cytoplasm'))){const b=new T.Box3();if(item.nodes)item.nodes.forEach(n=>b.expandByObject(n));else b.setFromObject(item.object);controls.target.copy(b.getCenter(V()));cam.position.copy(controls.target).add(initialDir.clone().normalize().multiplyScalar(15));cam.zoom=k===1?1.65:item.parent?2.45:1.55;cam.updateProjectionMatrix();controls.update();}
 }
 function setLabels(){allLabels=g.userData.labels||[];labels=allLabels.filter(x=>!x.parent||x.parent===horseGroup);parts.replaceChildren();overlay.replaceChildren();if(k===0&&horseGroup){const back=document.createElement('button');back.type='button';back.textContent='‹ Všechny krajiny';back.addEventListener('click',reset);parts.append(back);}for(const a of labels){const b=document.createElement('button');b.type='button';b.dataset.part=a.id;b.textContent=a.name;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>pick(a.id,true));parts.append(b);const l=document.createElement('button');l.type='button';l.className='study3d-label';l.dataset.part=a.id;l.textContent=a.name;l.addEventListener('click',()=>pick(a.id,true));overlay.append(l);}}
 setLabels();
 function reset(){clearHighlight();selected=null;horseGroup=null;setLabels();detail.textContent='Vyber popisek nebo část modelu.';parts.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));overlay.querySelectorAll('button').forEach(b=>b.classList.remove('selected'));fit=cameraFor(g,aspect(),initialDir.clone());cam.position.copy(fit.c.position);cam.zoom=1;cam.left=fit.c.left;cam.right=fit.c.right;cam.top=fit.c.top;cam.bottom=fit.c.bottom;controls.target.copy(fit.center);cam.updateProjectionMatrix();controls.update();}
 const resize=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;r.setSize(w,h,false);const a=w/h,span=fit.span;cam.left=-span*a/2;cam.right=span*a/2;cam.top=span/2;cam.bottom=-span/2;cam.updateProjectionMatrix();};
 const ro=new ResizeObserver(resize);ro.observe(stage);resize();
 host.querySelectorAll('[data-local]').forEach(b=>b.addEventListener('click',()=>{switch(b.dataset.local){case'reset':reset();break;case'rotate':controls.autoRotate=!controls.autoRotate;b.setAttribute('aria-pressed',String(controls.autoRotate));break;case'labels':show=!show;overlay.hidden=!show;b.setAttribute('aria-pressed',String(show));break;case'plus':cam.zoom=Math.min(3.5,cam.zoom*1.2);cam.updateProjectionMatrix();break;case'minus':cam.zoom=Math.max(.65,cam.zoom/1.2);cam.updateProjectionMatrix();break;}}));
 let down;const ray=new T.Raycaster();r.domElement.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);r.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;const rect=r.domElement.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,-((e.clientY-rect.top)/rect.height)*2+1),cam);const hits=ray.intersectObject(g,true);const h=hits.find(x=>x.object.userData.part&&x.object.userData.part!=='membrane'&&x.object.userData.part!=='cytoplasm')||hits.find(x=>x.object.userData.part);if(h)pick(h.object.userData.part,false);});
 function animate(){if(stopped)return;if(!host.isConnected){unmountStudyModel();return;}frame=requestAnimationFrame(animate);controls.update();r.render(s,cam);const w=stage.clientWidth,h=stage.clientHeight;for(let i=0;i<labels.length;i++){const p=labels[i].point.clone().project(cam),el=overlay.children[i],x=(p.x+1)*w/2,y=(1-p.y)*h/2;el.style.left=Math.max(52,Math.min(w-52,x))+'px';el.style.top=Math.max(18,Math.min(h-18,y))+'px';el.hidden=p.z>1||p.z< -1||Math.abs(p.x)>1.1||Math.abs(p.y)>1.1||(k===0&&horseGroup&&labels[i].id!==horseGroup&&labels[i].parent!==horseGroup);}}
 current=()=>{stopped=true;cancelAnimationFrame(frame);ro.disconnect();clearHighlight();controls.dispose();r.dispose();r.forceContextLoss();if(k!==0)disposeObject(g);};animate();
}
