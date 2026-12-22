const studies=[
 {h:0,ref:33,title:'A home in six parts',where:'Nepal',labels:['Compact plan','Long plan'],color:'#ffdf12',
  source:'Nepal’s housing reconstruction program gave households a role in choosing or proposing a home design. Our exercise asks what that choice might look like with an equal number of parts.',
  prompts:['Arrange six identical square room tiles in two rows of three. Give each a use and mark shared edges.','Move the same tiles into a single row. Keep their uses and total area unchanged.'],
  question:'Which rooms should touch? Ask residents to trace a typical morning and mark where privacy, shared space or access becomes difficult.',
  measure:'Count the outside edges. A 3 × 2 grid has 10 unit edges and a 6 × 1 grid has 14. Compare the amount of model wall material, then record which layout residents prefer and why.',
  caution:'The perimeter is a model material count. It cannot predict cost, structural regularity or earthquake performance.'},
 {h:0,ref:34,title:'A frame of triangles',where:'Kashmir region',labels:['Two bays','Four bays'],color:'#ffa77a',
  source:'Dhajji dewari is a regional craft tradition that uses braced timber frames. The sketch simplifies the idea of subdividing a frame for a paper assembly exercise.',
  prompts:['Make one rectangular outline with paper strips. Divide it into two equal bays and add a diagonal strip in each.','Keep the outline, divide it into four equal bays and add one diagonal per bay. Use a different color for diagonals.'],
  question:'Which pattern can another group reproduce from a drawing alone? Invite a local maker to name the parts in the languages used on site.',
  measure:'Count unique strip lengths, assembly time, waste and pieces placed incorrectly. Try one change to the joint labels and repeat.',
  caution:'This is a diagram of repetition. Bracing, connections, infill and foundations require engineering and local craft knowledge.'},
 {h:1,ref:22,title:'An upper room',where:'Quảng Bình, Vietnam',labels:['Half floor','Full floor'],color:'#abdce7',
  source:'UNDP documents homes with an upper flood protection level in Quảng Bình. One family described accommodating neighbors during a severe flood.',
  prompts:['Cut a section through a paper house. Add a removable half-width upper floor and use tokens to represent everyday activities.','Extend the upper floor across the whole model. Keep the outer shell and height unchanged.'],
  question:'Who would have difficulty reaching the upper room? Ask residents to mark space for mobility, privacy and care, including an accessible way in.',
  measure:'Compare usable model area and the number of everyday activities displaced. Mark access questions that need a professional answer.',
  caution:'The diagram omits circulation and structural details. It sets no safe floor elevation or shelter location. Follow official flood instructions.'},
 {h:1,ref:35,title:'A rainwater square',where:'Rotterdam, Netherlands',labels:['One basin','Three basins'],color:'#90c9f3',
  source:'At Benthemplein, residents, students and businesses helped shape a public square with three rainwater basins. Our study compares different arrangements of the same drawn basin area.',
  prompts:['Mark one six-unit-long blue rectangle on a paper plaza. Use a removable sheet to show the footprint when occupied by water.','Replace the rectangle with three two-unit basins of the same width. Leave gaps between them.'],
  question:'Where would people sit, meet or play when the plaza is dry? Where would those activities move when rain occupies the basins?',
  measure:'Trace a continuous accessible path on each drawing. Count interrupted activities and compare the edge lengths that would need attention.',
  caution:'Equal plan area does not establish storage capacity. Drainage, water quality, edges, access and operation need a site-specific review.'},
 {h:2,ref:36,title:'A civic rooftop',where:'Washington, USA',labels:['Central marker','Corner markers'],color:'#c9bfed',
  source:'Ocosta’s school gym was purpose-designed for vertical evacuation. Community input helped the architects communicate that second role. These variations study visibility only.',
  prompts:['Make a small card model of a public building. Put one tall colored marker at the center of its roof.','Use two smaller markers near opposite corners. Compare them from the same seated and standing viewpoints.'],
  question:'Can a newcomer identify the same building as a longtime resident from three different sides? Ask what official information they would need next.',
  measure:'Record which marker people notice and any mistaken interpretations. Send unresolved questions to the local emergency manager.',
  caution:'These are fictional model markers. An ordinary rooftop is not a designated refuge. Use only officially designated evacuation locations and guidance.'},
 {h:3,ref:5,title:'A simple roofline',where:'California, USA',labels:['Single ridge','Stepped roofs'],color:'#faaf96',
  source:'The UC Agriculture and Natural Resources Fire Network highlights debris accumulation at roof edges and roof-to-wall intersections. The Berkeley group linked below is a related community example.',
  prompts:['Fold one card into a single gable. Trace the ridge, edges and any points where surfaces meet.','Divide the roof into two gables of different heights. Highlight the added roof-to-wall junction.'],
  question:'Which edges would be hard to see from the ground? Have residents mark areas where they would ask a professional to inspect for debris.',
  measure:'Compare visible and hidden edges on the models. Make a list of maintenance questions, including who would arrange the work for renters.',
  caution:'A roof shape alone cannot establish wildfire resistance. Use local fire guidance and qualified professionals for real roofs. Keep this exercise on the table.',
  link:'https://www.ucanr.edu/program/uc-anr-fire-network/roof',credit:'UC ANR Fire Network · Roof'}
];
// Axonometric projection in abstract model units. Fit the drawing to a shared artboard.
function drawing(id,alt){
 const study=studies[id],ink='#171816',white='#fffef4',side='#e3e0d5',bold=['#ff952f','#ffdd2b','#2979ff','#2979ff','#ffef36','#ff5a25'][id];
 let svg='',bounds=[];
 function project([x,y,z]){let X=(x-y)*.89,Y=(x+y)*.42-z;bounds.push([X,Y]);return X.toFixed(3)+','+Y.toFixed(3)}
 function shape(pts,fill='none',stroke=ink,width=1.55){
  const el=fill==='none'?'polyline':'polygon';
  svg+='<'+el+' points="'+pts.map(project).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>'
 }
 function flat(x,y,z,w,d,c){shape([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],c)}
 function box(x,y,z,w,d,h,top=white,right=side,front=white){
  let a=x+w,b=y+d,t=z+h;
  shape([[a,y,z],[a,b,z],[a,b,t],[a,y,t]],right);
  shape([[x,b,z],[a,b,z],[a,b,t],[x,b,t]],front);
  flat(x,y,t,w,d,top)
 }
 function beam(a,b){
  shape([a,b],'none',ink,9);
  shape([a,b],'none',bold,5.5)
 }
 function wallWindow(x,y,z,w,h,c){shape([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],c)}
 function gable(x,y,w,d,h,r){
  box(x,y,0,w,d,h);
  let a=x+w,b=y+d,m=y+d/2;
  shape([[a,y,h],[a,b,h],[a,m,h+r]],side);
  shape([[x,y,h],[a,y,h],[a,m,h+r],[x,m,h+r]],white);
  shape([[x,m,h+r],[a,m,h+r],[a,b,h],[x,b,h]],bold);
  for(let k=.45;k<w;k+=.45)shape([[x+k,m,h+r],[x+k,b,h]],'none',ink,.75);
  wallWindow(x+.24,b,.34,.55,.7,ink);wallWindow(x+w-.77,b,0,.54,1.2,white)
 }
 if(id===0){
  const n=alt?6:3,m=6/n;
  box(-.18,-.18,-.13,n+.36,m+.36,.13);
  for(let y=0;y<m;y++)for(let x=0;x<n;x++){
   let c=(x+y)%3===1?bold:white;
   box(x+.03,y+.03,0,.94,.94,.83,c,side,white);
   if(y===m-1)wallWindow(x+.24,y+.97,.21,.48,.34,ink);
   if(x===n-1)shape([[n-.03,y+.26,.21],[n-.03,y+.74,.21],[n-.03,y+.74,.55],[n-.03,y+.26,.55]],white)
  }
 }else if(id===1){
  let n=alt?4:2;
  box(-.23,-.4,-.13,4.46,1.05,.13);
  for(let i=0;i<n;i++){
   let x=i*4/n,a=x+4/n;
   beam([x,0,i%2?2.1:.1],[a,0,i%2?.1:2.1])
  }
  for(let i=0;i<=n;i++)box(4*i/n-.055,-.06,0,.11,.12,2.18);
  [0,2.13].forEach(z=>box(-.12,-.1,z,4.24,.2,.12))
 }else if(id===2){
  box(-.18,-.18,-.14,4.36,2.45,.14);
  box(0,0,0,4,.1,2.75,white,side,side);
  box(0,0,0,.12,2.1,2.75);
  for(let k=0;k<3;k++)wallWindow(.42+k*1.25,.1,1.7,.74,.64,white);
  box(.12,.11,1.37,alt?3.76:1.88,1.98,.13,bold,ink,ink);
  box(3.88,0,0,.12,2.1,2.75);
  box(-.1,-.1,2.75,4.2,2.34,.1);
  box(.22,1.88,0,3.56,.08,.08,bold,bold,bold)
 }else if(id===3){
  box(0,0,0,9,5,.25);
  for(let x=1;x<9;x++)shape([[x,0,.25],[x,5,.25]],'none','#98968f',.75);
  for(let y=1;y<5;y++)shape([[0,y,.25],[9,y,.25]],'none','#98968f',.75);
  let n=alt?3:1;
  for(let i=0;i<n;i++){
   let x=alt?.5+i*3:1.5,w=6/n;
   flat(x,1,.25,w,3,bold);
   shape([[x,4,.25],[x+.2,3.8,.25],[x+.2,1.2,.25],[x+w-.2,1.2,.25],[x+w,1,.25]]);
   shape([[x+.2,1.2,.25],[x,1,.25]])
  }
  for(let x of [.5,3.5,6.5])box(x,.34,.25,1.8,.32,.26,white,side,ink)
 }else if(id===4){
  box(-.24,-.24,-.14,4.98,3.48,.14);
  box(0,0,0,4.5,3,1.86);
  for(let x=.23;x<4.3;x+=.56)wallWindow(x,3,1.12,.29,.45,ink);
  wallWindow(1.68,3,0,1.1,.84,'#777770');
  box(-.11,-.11,1.86,4.72,3.22,.15,white,ink,ink);
  for(let [x,y] of alt?[[.25,.25],[3.7,2.3]]:[[1.94,1.25]])box(x,y,2.01,.52,.48,alt?.72:1.28,bold,'#d8b916',bold)
 }else{
  box(-.2,-.2,-.14,4.4,2.9,.14);
  if(alt){gable(0,0,2,2.5,2.15,.83);gable(2,0,2,2.5,1.35,.83)}
  else gable(0,0,4,2.5,1.5,.94)
 }
 let xs=bounds.map(p=>p[0]),ys=bounds.map(p=>p[1]),l=Math.min(...xs),t=Math.min(...ys),w=Math.max(...xs)-l,h=Math.max(...ys)-t;
 let scale=Math.min(320/w,188/h);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" width="800" height="480" role="img" aria-label="'+study.title+' · '+study.labels[+alt]+' · Concept only"><title>'+study.title+' · Concept only, no scale</title><rect width="400" height="240" fill="'+study.color+'"/><g transform="translate('+(200-scale*(l+w/2))+' '+(120-scale*(t+h/2))+') scale('+scale+')">'+svg+'</g></svg>'
}
function relatedStudies(i,h){
 const links=studies.map((s,j)=>({...s,j})).filter(s=>s.h===h).sort((a,b)=>Number(b.ref===i)-Number(a.ref===i));
 return '<h3>Explore this hazard through design</h3><div class="studyLinks">'+links.map(s=>'<button data-study="'+s.j+'">'+drawing(s.j,0)+'<span>'+s.title+'</span></button>').join('')+'</div>'
}
function showDesigns(h=-1){
 document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.category===h));
 $('studies').innerHTML=studies.map((s,i)=>h!==-1&&h!==s.h?'':'<button class="work" data-study="'+i+'">'+drawing(i,0)+'<span class="meta">'+types[s.h]+' &nbsp; / &nbsp; '+s.where+'</span><strong>'+s.title+'</strong></button>').join('')
}
$('designFilters').innerHTML=['All',...types].map((n,i)=>'<button class="pill" data-category="'+(i-1)+'">'+n+'</button>').join('');
showDesigns();
function openStudy(i){
 const s=studies[i],c=cases[s.ref];
 let choice=0;
 modal('Design study / '+types[s.h],s.title,
 '<div id="figure"></div><div class="filters choices" role="group" aria-label="Compare geometry">'+s.labels.map((name,b)=>cta('data-option="'+b+'"',name,false)).join('')+'</div><p id="varText" aria-live="polite"></p><h3>Discuss together</h3><p>'+s.question+'</p><p>'+s.measure+'</p><p class="notice">Concept only · No scale. '+s.caution+'</p><div class="actions">'+cta('id="adapt"','Save a design idea')+cta('id="vector"','Download SVG',false)+cta('data-print','Print study',false)+'</div>'+
 '<h3>Reference · '+s.where+'</h3><p>'+s.source+'</p><p class="citation"><a href="'+(s.link||c[6])+'" target="_blank" rel="noopener">'+(s.credit||c[3])+'</a></p><h3>Related community</h3><p>'+c[1]+' · '+c[2]+'</p><div class="actions">'+cta('data-case="'+s.ref+'"','Community profile',false)+cta('data-work="'+kits.findIndex(k=>k[0]===s.h)+'"','Workshop kit',false)+'</div>');
 const options=$('body').querySelectorAll('[data-option]');
 function selectVariant(v){
  choice=v;
  options.forEach((b,j)=>b.setAttribute('aria-pressed',j===v));
  $('figure').innerHTML=drawing(i,v);
  $('varText').innerHTML='<b>'+s.labels[v]+'</b> · '+s.prompts[v]
 }
 options.forEach((b,v)=>b.onclick=()=>selectVariant(v));
 selectVariant(0);
 $('adapt').onclick=()=>{
   note(s.h,-1,{proposal:s.title+' · '+s.labels[choice]+'\n'+s.prompts[choice]+'\n\nLocal adaptation: '});
   $('title').textContent='Save a design idea';
   $('editor').elements.observation.placeholder=s.question;
 };
 $('vector').onclick=()=>{
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([drawing(i,choice)],{type:'image/svg+xml'}));
  link.download='Co-Ready-'+s.labels[choice].replaceAll(' ','-')+'-concept.svg';
  document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),10000)
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.hasAttribute('data-study'))openStudy(+b.dataset.study);
 if(b.hasAttribute('data-category'))showDesigns(+b.dataset.category);
})
