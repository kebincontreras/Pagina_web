import {defaults,geometry,conicSag,trace,psfSpec} from './model.js?v=11';
const D={
en:{lab:'Virtual Optics Lab',collection:'Simulation catalog',intro:'Explore Seidel aberrations by choosing a lens geometry.',basic:'Basic simulator',seidel:'Seidel aberrations',desc:'Trace light through a two-surface lens, compare the five Seidel coefficients and see how a point of light forms an image.',open:'Open simulator',back:'← All simulators',focus:'Move screen to paraxial plane',reset:'Reset',raytitle:'Ray tracing · meridional plane',bartitle:'Seidel coefficients · total (µm)',note:'The PSF uses a uniform circular pupil and scalar diffraction with primary Seidel aberrations. Changing wavelength does not automatically change the refractive indices.',f1:'Surface 1 shape',f2:'Surface 2 shape',R1:'|R₁| (mm)',R2:'|R₂| (mm)',t:'Thickness (mm)',edge:'Lens radius (mm)',a:'Aperture radius (mm)',n1:'Index before lens',ng:'Lens index',n3:'Index after lens',field:'Field angle (rad)',far:'Distant object',s:'Object distance (mm)',screen:'Screen from surface 2 (mm)',zone:'Draw rays from',rays:'Number of rays',nm:'Wavelength (nm)',crop:'Compare at ±40 µm',detail:'Show each surface’s contribution',pos:'Positive radius',plane:'Flat',neg:'Negative radius',all:'Entire aperture',center:'Center',edgezone:'Edge',height:'Height (mm)',distance:'Distance from surface 1 (mm)',screenLegend:'Screen',names:['Spherical','Coma','Astigmatism','Petzval','Distortion'],surf1:'Surface 1',surf2:'Surface 2',total:'Total',para:'Paraxial plane',screenPsf:'Screen plane',both:'Screen at paraxial plane',loading:'Calculating…',limits:'This plane is outside the paraxial approximation for the exit pupil.',sample:'This phase requires more sampling. Reduce the aperture or move the screen closer to the paraxial plane.',failed:'Could not compute the PSF for this setting.',energy:'Energy within the ±40 µm square',invalid:'Use valid numeric values within the displayed ranges.',shape:'The aperture must fit inside the lens, and the two surfaces must not intersect.',noFocus:'There is no real paraxial image within the screen range.'},
es:{lab:'Laboratorio virtual de óptica',collection:'Catálogo de simuladores',intro:'Elige una geometría de lente para explorar las aberraciones de Seidel.',basic:'Simulador básico',seidel:'Aberraciones de Seidel',desc:'Traza rayos a través de una lente de dos superficies, compara los cinco coeficientes de Seidel y observa la imagen de un punto de luz.',open:'Abrir simulador',back:'← Todos los simuladores',focus:'Pantalla al plano paraxial',reset:'Restaurar',raytitle:'Trazado de rayos · plano meridional',bartitle:'Coeficientes de Seidel · total (µm)',note:'La PSF usa una pupila circular uniforme y difracción escalar con aberraciones primarias de Seidel. Al cambiar la longitud de onda, los índices de refracción no se ajustan automáticamente.',f1:'Forma cara 1',f2:'Forma cara 2',R1:'|R₁| (mm)',R2:'|R₂| (mm)',t:'Espesor (mm)',edge:'Radio físico (mm)',a:'Radio de apertura (mm)',n1:'Índice antes de la lente',ng:'Índice de la lente',n3:'Índice después de la lente',field:'Campo (rad)',far:'Objeto lejano',s:'Distancia al objeto (mm)',screen:'Pantalla desde cara 2 (mm)',zone:'Mostrar rayos de',rays:'Número de rayos',nm:'Longitud de onda (nm)',crop:'Comparar en ±40 µm',detail:'Ver aportes de cada cara',pos:'Radio positivo',plane:'Plana',neg:'Radio negativo',all:'Toda la apertura',center:'Centro',edgezone:'Borde',height:'Altura (mm)',distance:'Distancia desde cara 1 (mm)',screenLegend:'Pantalla',names:['Esférica','Coma','Astigmatismo','Petzval','Distorsión'],surf1:'Cara 1',surf2:'Cara 2',total:'Total',para:'Plano paraxial',screenPsf:'Plano de la pantalla',both:'Pantalla en el plano paraxial',loading:'Calculando…',limits:'Este plano queda fuera de la aproximación paraxial de la pupila de salida.',sample:'La fase necesita más muestreo. Reduce la apertura o acerca la pantalla al plano paraxial.',failed:'No se pudo calcular la PSF para estos valores.',energy:'Energía dentro del cuadrado de ±40 µm',invalid:'Introduce valores numéricos válidos dentro de los rangos indicados.',shape:'La apertura debe caber en la lente y las dos caras no deben cruzarse.',noFocus:'No hay una imagen paraxial real dentro del recorrido de la pantalla.'},
fr:{lab:'Laboratoire virtuel d’optique',collection:'Catalogue de simulateurs',intro:'Choisissez une géométrie de lentille pour explorer les aberrations de Seidel.',basic:'Simulateur de base',seidel:'Aberrations de Seidel',desc:'Tracez des rayons à travers une lentille à deux surfaces, comparez les cinq coefficients de Seidel et observez l’image d’un point lumineux.',open:'Ouvrir le simulateur',back:'← Tous les simulateurs',focus:'Placer l’écran au plan paraxial',reset:'Réinitialiser',raytitle:'Tracé des rayons · plan méridien',bartitle:'Coefficients de Seidel · total (µm)',note:'La PSF repose sur une pupille circulaire uniforme et la diffraction scalaire avec les aberrations primaires de Seidel. Les indices de réfraction ne sont pas ajustés automatiquement avec la longueur d’onde.',f1:'Forme de la face 1',f2:'Forme de la face 2',R1:'|R₁| (mm)',R2:'|R₂| (mm)',t:'Épaisseur (mm)',edge:'Rayon de la lentille (mm)',a:'Rayon d’ouverture (mm)',n1:'Indice avant la lentille',ng:'Indice de la lentille',n3:'Indice après la lentille',field:'Angle de champ (rad)',far:'Objet à l’infini',s:'Distance de l’objet (mm)',screen:'Écran depuis la face 2 (mm)',zone:'Afficher les rayons',rays:'Nombre de rayons',nm:'Longueur d’onde (nm)',crop:'Comparer à ±40 µm',detail:'Voir la contribution des faces',pos:'Rayon positif',plane:'Plane',neg:'Rayon négatif',all:'Toute l’ouverture',center:'Centraux',edgezone:'Marginaux',height:'Hauteur (mm)',distance:'Distance depuis la face 1 (mm)',screenLegend:'Écran',names:['Sphérique','Coma','Astigmatisme','Petzval','Distorsion'],surf1:'Face 1',surf2:'Face 2',total:'Total',para:'Plan paraxial',screenPsf:'Plan de l’écran',both:'Écran dans le plan paraxial',loading:'Calcul en cours…',limits:'Ce plan dépasse le domaine de l’approximation paraxiale de la pupille de sortie.',sample:'La phase nécessite plus d’échantillons. Réduisez l’ouverture ou rapprochez l’écran du plan paraxial.',failed:'Impossible de calculer la PSF avec ces paramètres.',energy:'Énergie dans le carré de ±40 µm',invalid:'Saisissez des valeurs numériques valides dans les plages indiquées.',shape:'L’ouverture doit être comprise dans la lentille et les faces ne doivent pas se croiser.',noFocus:'Il n’y a pas d’image paraxiale réelle dans la plage de l’écran.'}
};
const root=document.querySelector('.optics-lab'),$=x=>root.querySelector(x),param=new URLSearchParams(location.search);
const lang=Object.hasOwn(D,root.dataset.lang)?root.dataset.lang:'en',T=D[lang];
const entries=[
 {id:'seidel-basic',label:'sphereButton',title:'spherical',description:'sphereDesc',level:'basic'},
 {id:'seidel-aspheric',label:'asphereButton',title:'aspheric',description:'asphereDesc',level:'conic'}
];
const formats={
 en:{sphereButton:'Spherical surfaces',asphereButton:'Aspheric surfaces',spherical:'Spherical Seidel',aspheric:'Seidel with aspheric surfaces',sphereDesc:'Trace rays through a lens with spherical or flat surfaces and compare its five Seidel aberrations and point spread functions.',asphereDesc:'Change the conic constant of each curved surface and see the effect on rays, Seidel coefficients and the paraxial point spread functions.',conic:'Conic surfaces',openSphere:'Open spherical simulator',openAsphere:'Open aspheric simulator',k1:'Conic constant K₁',k2:'Conic constant K₂',conicHint:'K = 0: sphere. K = −1: paraboloid. Choose a curved surface to edit its K.',conicDomain:'The conic is not defined across the full lens radius. Reduce the lens radius or adjust R or K.',conicNote:'The conic changes the exact ray trace; the PSFs use primary (third-order) Seidel aberrations only.'},
 es:{sphereButton:'Superficies esféricas',asphereButton:'Superficies asféricas',spherical:'Seidel esférico',aspheric:'Seidel con superficies asféricas',sphereDesc:'Traza rayos en una lente de caras esféricas o planas y compara sus cinco aberraciones de Seidel y sus PSF.',asphereDesc:'Cambia la constante cónica de cada cara curva y observa su efecto en los rayos, los coeficientes de Seidel y las PSF en el plano paraxial.',conic:'Superficies cónicas',openSphere:'Abrir simulador esférico',openAsphere:'Abrir simulador asférico',k1:'Constante cónica K₁',k2:'Constante cónica K₂',conicHint:'K = 0: esfera. K = −1: paraboloide. Selecciona una cara curva para editar su K.',conicDomain:'La cónica no está definida hasta el borde de la lente. Reduce el radio físico o ajusta R o K.',conicNote:'El trazado usa la geometría cónica exacta; las PSF usan solo las aberraciones primarias de Seidel (tercer orden).'},
 fr:{sphereButton:'Surfaces sphériques',asphereButton:'Surfaces asphériques',spherical:'Seidel sphérique',aspheric:'Seidel avec surfaces asphériques',sphereDesc:'Tracez les rayons dans une lentille à faces sphériques ou planes et comparez ses cinq aberrations de Seidel et ses PSF.',asphereDesc:'Modifiez la constante conique de chaque face courbe pour observer son effet sur les rayons, les coefficients de Seidel et les PSF dans le plan paraxial.',conic:'Surfaces coniques',openSphere:'Ouvrir le simulateur sphérique',openAsphere:'Ouvrir le simulateur asphérique',k1:'Constante conique K₁',k2:'Constante conique K₂',conicHint:'K = 0 : sphère. K = −1 : paraboloïde. Sélectionnez une face courbe pour modifier son K.',conicDomain:'La conique n’est pas définie jusqu’au bord de la lentille. Réduisez le rayon de la lentille ou ajustez R ou K.',conicNote:'Le tracé utilise la géométrie conique exacte ; les PSF utilisent uniquement les aberrations primaires de Seidel (troisième ordre).'}
};
const selected=entries.find(x=>x.id===param.get('sim'));
const aspheric=selected?.id==='seidel-aspheric';
const href=id=>id?'?sim='+id:location.pathname;
const sections={
 en:{parameters:'Parameters',examples:'Example',normal:'Normal',core:'Experiment',lens:'Lens and media',source:'Object',display:'Display options',gallery:'Point spread functions',galleryNote:'Paraxial plane · shared axes · brightness relative to each PSF peak',wide:'Total',manual:'Manual scale',range:'Half-width (µm)',auto:'Automatic · 95% energy target',reference:'Scale reference',fixed:'Fixed scale',limited:'Limited by numerical sampling',badRange:'Enter a positive range.',paraxialScreen:'Paraxial image plane',noRealImage:'No real paraxial image plane beyond the lens. Rays are shown without a screen.',unitCrop:'Energy in window'},
 es:{parameters:'Parámetros',examples:'Ejemplo',normal:'Normal',core:'Experimento',lens:'Lente y medios',source:'Objeto',display:'Opciones de visualización',gallery:'Funciones de dispersión puntual',galleryNote:'Plano paraxial · ejes comunes · brillo relativo al máximo de cada PSF',wide:'Total',manual:'Escala manual',range:'Semiancho (µm)',auto:'Automática · objetivo del 95 % de energía',reference:'Referencia de escala',fixed:'Escala fija',limited:'Limitada por el muestreo numérico',badRange:'Introduce un rango positivo.',paraxialScreen:'Plano imagen paraxial',noRealImage:'No hay un plano imagen paraxial real después de la lente. Se muestran los rayos sin pantalla.',unitCrop:'Energía en la ventana'},
 fr:{parameters:'Paramètres',examples:'Exemple',normal:'Normal',core:'Expérience',lens:'Lentille et milieux',source:'Objet',display:'Options d’affichage',gallery:'Fonctions d’étalement du point',galleryNote:'Plan paraxial · axes communs · luminosité relative au maximum de chaque PSF',wide:'Totale',manual:'Échelle manuelle',range:'Demi-largeur (µm)',auto:'Automatique · cible de 95 % d’énergie',reference:'Référence de l’échelle',fixed:'Échelle fixe',limited:'Limitée par l’échantillonnage numérique',badRange:'Saisissez une plage positive.',paraxialScreen:'Plan image paraxial',noRealImage:'Aucun plan image paraxial réel après la lentille. Les rayons sont affichés sans écran.',unitCrop:'Énergie dans la fenêtre'}
};
const exampleValues=[
 {}, {a:8}, {a:3,field:.16,far:false,s:60}, {a:4,field:.2},
 {f1:1,R1:15,f2:-1,R2:40,edge:6,t:12,a:2,field:.15},
 {f1:0,f2:-1,R2:25.84,a:1,field:.2}
];
Object.assign(T,sections[lang],formats[lang]);
if(selected){T.seidel=T[selected.title];T.desc=T[selected.description];T.basic=T[selected.level];if(aspheric)T.note+=' '+T.conicNote}
root.querySelectorAll('[data-t]').forEach(el=>el.textContent=T[el.dataset.t]);
$('.lab-back').href=href();
document.title=(selected?T.seidel+' | ':'')+T.lab+' | Kebin Contreras';
for(const e of entries){
 const link=document.createElement('a');
 link.className='lab-launch';
 link.href=href(e.id);
 link.textContent=T[e.label];
 $('#cards').append(link);
}
function start(){
 const bounds={R1:[1,500,.01],R2:[1,500,.01],t:[.1,40,.01],edge:[.1,25,.1],a:[.1,25,.1],n1:[1,2.5,.00001],ng:[1,2.5,.00001],n3:[1,2.5,.00001],s:[1,10000,1],field:[-.2,.2,.001],rays:[3,41,1],nm:[400,700,1]};
 if(aspheric)Object.assign(bounds,{k1:[-10,10,.01],k2:[-10,10,.01]});
 const initial=aspheric?{...defaults,a:8,k1:-1,k2:0}:defaults;
 const opts={f1:[[1,'pos'],[0,'plane'],[-1,'neg']],f2:[[1,'pos'],[0,'plane'],[-1,'neg']],zone:[['all','all'],['center','center'],['edge','edgezone']]};
 const groups={core:['a','nm','field'],lens:['f1','R1',...(aspheric?['k1']:[]),'f2','R2',...(aspheric?['k2']:[]),'t','edge','n1','ng','n3'],source:['far','s'],display:['zone','rays','detail']};
 const order=Object.values(groups).flat();
 const form=$('#controls'),preset=$('#lab-example'),manual=$('#lab-manual'),range=$('#lab-range-value'),status=$('#lab-range-status'),fields={};let worker=null,job=0,lastEdge=40;
 for(const [i,name] of [T.normal,...T.names].entries()){
   const o=document.createElement('option');o.value=i;o.textContent=name;preset.append(o);
 }
 manual.addEventListener('change',()=>{range.closest('label').hidden=!manual.checked;if(manual.checked)range.value=Number(lastEdge.toPrecision(6));update()});
 range.addEventListener('change',update);
 range.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();update()}});
 for (const [key,ids] of Object.entries(groups)){
  const block=document.createElement(key==='core'?'section':'details'),heading=document.createElement(key==='core'?'h2':'summary'),grid=document.createElement('div');
  block.className='lab-group';heading.textContent=T[key];grid.className='lab-fields';block.append(heading,grid);form.append(block);
  if(aspheric&&key==='lens'){block.open=true;const hint=document.createElement('p');hint.id='conic-hint';hint.textContent=T.conicHint;block.append(hint)}
  for(const id of ids){
  const label=document.createElement('label');const control=document.createElement(opts[id]?'select':'input');control.id=id;
  if(opts[id])for(const [v,k] of opts[id]){const o=document.createElement('option');o.value=v;o.textContent=T[k];control.append(o)}
  else if(typeof defaults[id]==='boolean'){control.type='checkbox';label.className='check';label.append(control)}
  else{control.type='number';control.min=bounds[id][0];control.max=bounds[id][1];control.step=id==='rays'||id==='nm'?'1':'any';control.inputMode=id==='rays'||id==='nm'?'numeric':'decimal'}
  label.append(T[id]);if(control.type!=='checkbox')label.append(control);
  grid.append(label);fields[id]=control;
 }}
 function loadValues(values){
  for(const id of order){
   const f=fields[id];
   if(f.type==='checkbox')f.checked=values[id];else f.value=values[id];
  }
  update();
 }
 function reset(){preset.value='0';manual.checked=false;range.closest('label').hidden=true;range.value='40';loadValues(initial)}
 preset.addEventListener('change',()=>loadValues({...initial,...exampleValues[Number(preset.value)]}));
 function invalid(id,on=true){
  const f=fields[id];
  f.closest('label').classList.toggle('lab-invalid',on);
  if(on){f.setAttribute('aria-invalid','true');f.setAttribute('aria-describedby','error');const group=f.closest('details');if(group)group.open=true}
  else{f.removeAttribute('aria-invalid');f.removeAttribute('aria-describedby')}
 }
 function read(){
  const p={};
  for(const id of order){const f=fields[id];p[id]=f.type==='checkbox'?f.checked:id==='zone'?f.value:f.value===''?NaN:Number(f.value);invalid(id,false)}
  fields.s.disabled=p.far;fields.R1.disabled=!p.f1;fields.R2.disabled=!p.f2;
  if(aspheric){fields.k1.disabled=!p.f1;fields.k2.disabled=!p.f2}
  const issues=[];
  for(const [id,[lo,hi]] of Object.entries(bounds)){
   if(fields[id].disabled)continue;
   const whole=fields[id].step==='1';
   if(!Number.isFinite(p[id])||p[id]<lo||p[id]>hi||(whole&&!Number.isInteger(p[id]))){
    invalid(id);
    const qualifier=whole?({es:'; entero',en:'; whole number',fr:' ; entier'})[lang]:'';
    issues.push(T[id]+': '+num(lo)+' – '+num(hi)+qualifier);
   }
  }
  if(issues.length)throw new Error(T.invalid+' '+issues.join(' · '));
  const g=geometry(p),geometryErrors=[];
  if(p.a>p.edge){
   invalid('a');
   geometryErrors.push(({es:'La apertura no puede superar el radio físico.',en:'The aperture cannot exceed the physical lens radius.',fr:'L’ouverture ne peut pas dépasser le rayon de la lentille.'})[lang]);
  }
  const badFaces=[['R1',g.r1,g.k1,'k1'],['R2',g.r2,g.k2,'k2']].filter(([,r,k])=>Number.isFinite(r)&&(1+k)*(p.edge/r)**2>=1);
  const gap=h=>p.t+conicSag(g.r2,h,g.k2)-conicSag(g.r1,h,g.k1);
  const turningPoint2=Number.isFinite(g.r1)&&Number.isFinite(g.r2)&&Math.sign(g.r1)===Math.sign(g.r2)&&g.k1!==g.k2?(g.r1**2-g.r2**2)/(g.k1-g.k2):NaN;
  if(badFaces.length){
   invalid('edge');for(const [id,,,kid] of badFaces){invalid(id);if(aspheric)invalid(kid)}
   geometryErrors.push(aspheric?T.conicDomain:({es:'El radio físico debe ser menor que el radio de curvatura de cada cara curva.',en:'The physical lens radius must be smaller than the radius of curvature of each curved surface.',fr:'Le rayon de la lentille doit être inférieur au rayon de courbure de chaque face courbe.'})[lang]);
  }else if(gap(p.edge)<=0||(turningPoint2>0&&turningPoint2<p.edge**2&&gap(Math.sqrt(turningPoint2))<=0)){
   invalid('t');invalid('edge');
   geometryErrors.push(({es:'Las dos caras se cruzan. Aumenta el espesor o reduce el radio físico.',en:'The surfaces intersect. Increase thickness or reduce the physical lens radius.',fr:'Les deux faces se croisent. Augmentez l’épaisseur ou réduisez le rayon de la lentille.'})[lang]);
  }
  if(geometryErrors.length)throw new Error(geometryErrors.join(' '));
  return {p,g};
 }
 function error(msg){const e=$('#error');e.hidden=!msg;e.textContent=msg}
 function update(){
  job++;if(worker){worker.terminate();worker=null}const seq=job;
  const host=$('#psfs');
  host.replaceChildren();$('#detail').replaceChildren();status.textContent='';range.removeAttribute('aria-invalid');range.closest('label').classList.remove('lab-invalid');
  let p,g;try{({p,g}=read());error('')}catch(e){error(e.message);$('#rayplot').replaceChildren();$('#bars').replaceChildren();return}
  const physicalScreen=Number.isFinite(g.q)&&g.q>Math.max(0,conicSag(g.r2,p.edge,g.k2));
  p.screen=physicalScreen?g.q:Math.max(0,conicSag(g.r2,p.edge,g.k2))+Math.max(12,2*p.edge);
  drawRay(p,g,physicalScreen);drawBars(g);
  if(p.detail)$('#detail').innerHTML='<table><thead><tr><th>µm</th><th>'+T.surf1+'</th><th>'+T.surf2+'</th><th>'+T.total+'</th></tr></thead><tbody>'+T.names.map((name,i)=>'<tr><th>'+name+'</th>'+[g.faces[0][i],g.faces[1][i],g.total[i]].map(v=>'<td>'+num(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  const specs=[],holders=[];
  function panel(title,gg,total=false){
   const box=document.createElement('figure'),caption=document.createElement('figcaption'),inner=document.createElement('div');
   caption.textContent=title;caption.setAttribute('data-alt','PSF · '+title+' · '+p.nm+' nm');
   if(total)box.className='lab-total';
   box.append(caption,inner);host.append(box);
   const spec=psfSpec(p,gg,g.q);
   inner.textContent=!spec?T.limits:spec.m>4096?T.sample:T.loading;
   specs.push(spec&&spec.m<=4096?spec:null);holders.push(inner);
  }
  if(!physicalScreen){host.textContent=T.noRealImage;return}
  const fixed=manual.checked?Number(range.value):null;
  if(fixed!==null&&(!Number.isFinite(fixed)||fixed<.1)){
   status.textContent=T.badRange;range.setAttribute('aria-invalid','true');range.closest('label').classList.add('lab-invalid');return;
  }
  panel(T.wide,g,true);
  T.names.forEach((name,i)=>panel(name,{...g,total:g.total.map((x,k)=>i===k?x:0)}));
  if(!specs.some(Boolean))return;
  function done(data){
   if(seq!==job)return;
   if(worker){worker.terminate();worker=null}
   if(!data){holders.forEach((inner,i)=>{if(specs[i])inner.textContent=T.failed});return}
   lastEdge=data.edge;
   status.textContent=(fixed===null?T.auto:T.fixed)+' · ±'+num(data.edge)+' µm'+(fixed===null&&data.reference>0?' · '+T.reference+': '+T.names[data.reference-1]:'')+(data.clipped?' · '+T.limited:'');
   if(data.clipped&&fixed!==null){range.setAttribute('aria-invalid','true');range.closest('label').classList.add('lab-invalid')}
   data.images.forEach((im,i)=>{if(im)paintPsf(holders[i],im,holders[i].previousElementSibling.dataset.alt,true)});
  }
  try{
   worker=new Worker(new URL('./diffraction.js?v=10',import.meta.url),{type:'module'});
   worker.onmessage=e=>done(e.data);worker.onerror=()=>done(null);
   worker.postMessage({specs,manual:fixed});
  }catch{done(null)}
 }
 $('#reset').addEventListener('click',reset);
 form.addEventListener('change',update);form.addEventListener('submit',e=>{e.preventDefault();document.activeElement?.blur()});
 form.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.type==='number'){e.preventDefault();update()}});
 reset();
}
const num=v=>new Intl.NumberFormat(lang,{maximumSignificantDigits:4}).format(v);
function node(name,attrs,txt){const e=document.createElementNS('http://www.w3.org/2000/svg',name);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(txt!==undefined)e.textContent=txt;return e}
function drawRay(p,g,physicalScreen){
 const svg=$('#rayplot');svg.replaceChildren();svg.setAttribute('aria-label',T.raytitle);const add=(...args)=>svg.append(node(...args));
 const left=Math.max(-g.s,Math.min(-10,conicSag(g.r1,p.edge,g.k1)-2,-Math.min(.25*(p.t+p.screen),60)));
 const end=p.t+p.screen,right=Math.max(end+Math.max(2,.07*end),p.t+conicSag(g.r2,p.edge,g.k2)+2);
 let fractions=Array.from({length:p.rays},(_,i)=>-1+2*i/(p.rays-1));
 if(p.zone==='center')fractions=fractions.map(x=>x*.3);
 if(p.zone==='edge'){const n=Math.max(2,Math.floor(p.rays/2));fractions=Array.from({length:2*n},(_,i)=>i<n?-.75-.25*(n-1-i)/(n-1):.75+.25*(i-n)/(n-1))}
 const rs=fractions.map(f=>trace(f*p.a,p,g,left));
 const yMax=1.16*Math.max(p.edge,...rs.flat().map(a=>Math.abs(a[1])));
 const X=x=>61+(x-left)*522/(right-left),Y=y=>153-y*126/yMax;
 const l=(x1,y1,x2,y2,stroke,dash)=>add('line',{x1,y1,x2,y2,stroke,...(dash?{'stroke-dasharray':dash}:{})});
 l(61,153,583,153,'#92a5a2','4 4');l(61,279,583,279,'#92a5a2');l(61,27,61,279,'#92a5a2');
 for(let i=0;i<=5;i++){const q=left+(right-left)*i/5;l(X(q),279,X(q),284,'#92a5a2');add('text',{x:X(q),y:302,'text-anchor':'middle'},num(q))}
 for(let i=-2;i<=2;i++){const q=i*yMax/2;l(56,Y(q),61,Y(q),'#92a5a2');add('text',{x:50,y:Y(q)+4,'text-anchor':'end'},num(q))}
 const hs=Array.from({length:101},(_,i)=>-p.edge+2*p.edge*i/100),pts=(a)=>a.map(([z,h])=>X(z)+','+Y(h)).join(' ');
 add('polygon',{points:pts(hs.map(h=>[conicSag(g.r1,h,g.k1),h]).concat([...hs].reverse().map(h=>[p.t+conicSag(g.r2,h,g.k2),h]))),fill:'#d4eaf2',stroke:'#385c6e','stroke-width':1.6});
 if(physicalScreen)l(X(end),27,X(end),279,'#a75e37','5 4');
 for(const ray of rs){
  add('polyline',{points:pts(ray.slice(0,2)),fill:'none',stroke:'#7996ac','stroke-opacity':.8});
  if(ray.length>2)add('polyline',{points:pts(ray.slice(1)),fill:'none',stroke:'#007e70','stroke-width':1.35});
  const [z,h]=ray.at(-1);
  if(physicalScreen||ray.length<4)add('circle',{cx:X(z),cy:Y(h),r:ray.length===4?2:2.5,fill:ray.length===4?'#a75e37':'#a12d4e'});
 }
 if(physicalScreen&&g.q+p.t<right&&Math.abs(g.yi)<yMax)add('circle',{cx:X(g.q+p.t),cy:Y(g.yi),r:4,fill:'#792e62'});
 add('text',{x:325,y:329,'text-anchor':'middle'},T.distance);
 add('text',{transform:'translate(15 153) rotate(-90)','text-anchor':'middle'},T.height);
 if(physicalScreen)add('text',{x:X(end)-4,y:19,'text-anchor':'end'},T.paraxialScreen);
}
function drawBars(g){
 const svg=$('#bars');svg.replaceChildren();svg.setAttribute('aria-label',T.bartitle);const add=(...args)=>svg.append(node(...args));
 const m=Math.max(.01,...g.total.map(Math.abs)),lo=Math.min(0,...g.total)-.33*m,hi=Math.max(0,...g.total)+.33*m,X=v=>138+282*(v-lo)/(hi-lo);
 add('line',{x1:X(0),x2:X(0),y1:15,y2:260,stroke:'#93a8a3'});
 g.total.forEach((v,i)=>{const y=33+48*i,xx=X(v),zero=X(0);
  add('text',{x:130,y:y+5,'text-anchor':'end'},T.names[i]);
  add('rect',{x:Math.min(zero,xx),y:y-10,width:Math.abs(xx-zero),height:20,rx:2,fill:v>=0?'#007e70':'#a75e37'});
  add('text',{x:xx+(v>=0?6:-6),y:y+5,'text-anchor':v>=0?'start':'end'},num(v));
 });
 add('text',{x:X(0),y:284,'text-anchor':'middle'},'0 µm');
}
function paintPsf(inner,b,title,crop){
 const c=document.createElement('canvas');c.width=c.height=b.size;c.setAttribute('role','img');c.setAttribute('aria-label',title);
 const ctx=c.getContext('2d'),out=ctx.createImageData(b.size,b.size);
 for(let i=0;i<b.pixels.length;i++){const q=b.pixels[i];out.data[4*i]=out.data[4*i+1]=out.data[4*i+2]=q;out.data[4*i+3]=255}
 ctx.putImageData(out,0,0);
 const axis=document.createElement('div');axis.className='lab-psf-axis';axis.innerHTML='<span>−'+num(b.edge)+' µm</span><span>0</span><span>+'+num(b.edge)+' µm</span>';
 if(inner.textContent===T.loading)inner.replaceChildren();
 inner.append(c,axis);
 if(crop&&b.energy!==null){const line=document.createElement('p');line.textContent=T.unitCrop+': '+num(100*b.energy)+' %';inner.append(line)}
}

if(selected){root.classList.add('lab-active');$('#catalog').hidden=true;$('#simulator').hidden=false;start()}
