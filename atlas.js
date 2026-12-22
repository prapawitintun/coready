// Simplified diagrams describe relationships, not measured drawings of the sites.
const sketches={
 tiles:'<path fill="white" d="M14 28h63v52H14zM85 28h60v52H85zM153 28h72v52h-72z"/><path d="M45 28v52m40-26h60m-30 0v26m38-26h72m-46-26v26"/><path fill="currentColor" d="M14 28h31v52H14zM115 54h30v26h-30zM179 28h46v26h-46z"/>',
 frame:'<path fill="white" d="M19 28h202v57H19z"/><path fill="currentColor" d="M19 28l33 28-33 29zm67 0 34 28-34 29zm68 0 33 28-33 29z"/><path d="M86 28v57m68-57v57M19 28l67 57 68-57 67 57M19 85l67-57 68 57 67-57M12 22h216M12 90h216"/>',
 network:'<path d="M25 52 75 24 120 51 75 80 25 52M75 24v56m45-29 45-27 50 28-50 28-45-29h95"/>'+[[25,52],[75,24],[75,80],[120,51],[165,24],[215,52],[165,80]].map(([x,y],i)=>'<circle fill="'+(i%2?'white':'currentColor')+'" cx="'+x+'" cy="'+y+'" r="'+(i===3?11:7)+'"/>').join(''),
 edge:'<path fill="white" d="M14 19h212v38H14z"/><path d="M45 19v38m49-38v38m36-38v38m25-38v38m43-38v38"/><path fill="currentColor" d="M14 66h212v15H14z"/><path stroke-dasharray="4 4" d="M14 90h212"/>',
 patch:'<path fill="white" d="M16 42 56 17l71 11 64-12 32 41-45 30-89-7-49 9Z"/><path fill="currentColor" d="m16 42 40-25 37 35-53 37Zm77 10 50-10 35 45-89-7Zm50-10 48-26 32 41Z"/><path d="m127 28 16 14M40 89l49-9"/>',
 layers:[72,49,26].map((y,i)=>'<path fill="'+(i===1?'currentColor':'white')+'" d="M32 '+y+'l89 -19 87 19-87 19Z"/><path d="M70 '+(y+8)+'l85-19m-57-4 60 25"/>').join('')+'<path stroke-dasharray="3 4" d="M32 26v46m176-46v46m-87-27v46"/>',
 route:'<path stroke="#aaa" d="M16 23h208M16 51h208M16 79h208M41 12v80M94 12v80m46-80v80m57-80v80"/><path stroke-width="7" stroke="currentColor" d="M41 79V51h53V23h46v28h57"/><path d="M41 79V51h53V23h46v28h57"/><circle fill="white" cx="41" cy="79" r="7"/><circle fill="currentColor" cx="197" cy="51" r="7"/>',
 basin:'<path fill="white" d="M9 37h222v44H9Z"/><path fill="currentColor" d="M21 37l10 22h35l9-22zm65 0 12 32h52l12-32zm87 0 9 18h27l10-18Z"/><path d="M9 25h222" stroke-dasharray="4 4"/>',
 slope:'<path fill="white" d="M12 22 154 60l15 15h36l10-15h14v27H12Z"/><path fill="currentColor" d="m154 60 15 15h36l10-15zM12 22v-7l144 38-2 7z"/><path d="M12 60h142" stroke-dasharray="5 4"/>',
 channel:'<path fill="currentColor" d="M6 27Q41 11 68 39T129 50Q168 6 189 36T233 49v11Q195 78 179 53T134 69Q89 97 59 60T6 43Z"/><path d="M7 14Q45 0 77 31T129 34M61 75Q95 111 148 72M184 73Q211 92 232 75" stroke-dasharray="5 4"/>',
 tower:'<path d="M21 91h198M81 91V34h78v57M95 91V35m50 56V35"/><path fill="currentColor" d="M64 23h112v12H64z"/><path d="M64 23V12m112 11V12M64 15h112M24 74h40m112 0h40" stroke-dasharray="4 3"/>',
 section:'<path fill="white" d="M58 89V38l62-26 62 26v51Z"/><path fill="currentColor" d="M58 39h124v25H58z"/><path d="M18 89h204M94 39v25m40-25v50M50 41l70-29 70 29"/>',
 ramp:'<path fill="white" d="M23 87h196M47 87V29h140v58Z"/><path fill="currentColor" d="M47 87l109-54v8L64 87ZM164 29h23v58h-23z"/><path d="M38 23h160"/>',
 wave:'<path d="M12 16v73h217M12 54h217" stroke-dasharray="4 4"/><path stroke="currentColor" stroke-width="6" d="M15 53h25l6-9 9 18 9-24 9 31 10-52 11 65 12-57 13 50 14-42 15 30 16-17 16 11 15-5h31"/><path d="M15 53h25l6-9 9 18 9-24 9 31 10-52 11 65 12-57 13 50 14-42 15 30 16-17 16 11 15-5h31"/>'
};
const atlasColors=['#ffdc16','#54adff','#52d4ac','#ff754f'];
function geometryCard(i){
 const [,,shape,title,desc]=locations[i], h=cases[i][0];
 const doc=shape.endsWith('+');
 return '<div class="geometryCard"><div class="geo-caption">'+(doc?'Documented geometry':'Co-Ready geometry exercise')+'</div><h4>'+esc(title)+'</h4><svg aria-hidden="true" viewBox="0 0 240 104" style="color:'+atlasColors[h]+'"><g fill="none" stroke="#161512" stroke-width="1.65" stroke-linejoin="round">'+sketches[shape.replace('+','')]+'</g></svg><p>'+esc(desc)+'</p></div>'
}
(()=>{
 const canvas=$('world'),ctx=canvas.getContext('2d'),view=$('viewport'),pins=$('pins'),info=$('mapInfo'),picker=$('mapChoice');
 const land=new Path2D(landOutline);
 const rad=Math.PI/180,project=(lat,lon)=>[180+lon,115-Math.asinh(Math.tan(.8*lat*rad))/(.8*rad)];
 const points=locations.map(([lat,lon],i)=>{const [x,y]=project(lat,lon);return {x,y,i,h:cases[i][0]}});
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
 let W,H,unit,zoom=1,cx=180,cy=102,rows=[],selected=97,group=[],frame,auto=true;
 const pos=p=>[(p.x-cx)*unit*zoom+W/2,(p.y-cy)*unit*zoom+H/2];
 function bounds(){
  const s=unit*zoom;
  const dx=Math.min(180,(W/2-35)/s),dy=Math.min(102,(H/2-35)/s);
  cx=clamp(cx,dx,360-dx);cy=clamp(cy,dy,204-dy);
 }
 function fit(ids){
  const ps=ids.map(i=>points[i]);
  cx=180;cy=102;zoom=1;
  if(ps.length&&ps.length<cases.length){
   const xs=ps.map(p=>p.x),ys=ps.map(p=>p.y);
   const x=Math.min(...xs),y=Math.min(...ys),x2=Math.max(...xs),y2=Math.max(...ys);
   cx=(x+x2)/2;cy=(y+y2)/2;
   zoom=clamp(Math.min((W-106)/(unit*(x2-x||.001)),(H-116)/(unit*(y2-y||.001))),1,14);
  }
  bounds();draw()
 }
 function resize(){
  W=view.clientWidth;H=view.clientHeight;
  if(!W||!H)return;
  unit=Math.min((W-14)/360,(H-18)/204);
  const res=Math.min(2,window.devicePixelRatio||1);
  canvas.width=Math.round(W*res);canvas.height=Math.round(H*res);
  if(auto)fit(rows);else{bounds();draw()}
 }
 function clusters(){
  const result=rows.map(i=>{const [x,y]=pos(points[i]);return {x,y,ids:[i]}});
  // Merge nearest neighbors in screen space, so identical locations remain selectable at every zoom.
  while(true){
   let a,b,dist=37*37;
   for(let i=0;i<result.length;i++)for(let j=0;j<i;j++){
    const p=result[i],q=result[j],d=(p.x-q.x)**2+(p.y-q.y)**2;
    if(d<dist){a=i;b=j;dist=d}
   }
   if(a===undefined)break;
   const p=result.splice(a,1)[0],q=result[b],n=p.ids.length,m=q.ids.length;
   q.x=(p.x*n+q.x*m)/(m+n);q.y=(p.y*n+q.y*m)/(m+n);q.ids.push(...p.ids);
  }
  return result
 }
 function draw(){
  const s=zoom*unit,r=canvas.width/W;
  ctx.setTransform(r,0,0,r,0,0);
  ctx.clearRect(0,0,W,H);
  ctx.save();
  ctx.translate(W/2-cx*s,H/2-cy*s);
  ctx.scale(s,s);
  ctx.strokeStyle='#cbdce1';ctx.lineWidth=.7/s;
  const step=zoom>8?5:zoom>3?10:30;
  ctx.beginPath();
  for(let x=0;x<=360;x+=step){ctx.moveTo(x,-100);ctx.lineTo(x,320)}
  for(let y=-60;y<=90;y+=step){const t=project(y,0)[1];ctx.moveTo(-200,t);ctx.lineTo(560,t)}
  ctx.stroke();
  ctx.beginPath();ctx.rect(0,-100,360,430);ctx.clip();ctx.scale(.01,.01);ctx.fillStyle='#fcfbf3';ctx.fill(land,'evenodd');
  ctx.strokeStyle='#889a9e';ctx.lineWidth=75/s;ctx.lineJoin='round';ctx.stroke(land);
  ctx.restore();
  const active=document.activeElement?.dataset.pin;
  const buttons=[],groups=clusters();
  const taken=groups.map(({x,y,ids})=>{const d=ids.length>1?21:14;return [x-d,y-d,x+d,y+d]});
  const labels=[];
  for(const {x,y,ids} of groups){
   if(x<-15||x>W+15||y<-15||y>H+15)continue;
   const n=ids.length,cur=ids.includes(selected),button=document.createElement('button');
   const placesHere=[...new Set(ids.map(i=>cases[i][2].split(', ')[0]))];
   const areas=[...new Set(ids.map(i=>area(projectIndex[i])))];
   const regions=[...new Set(ids.map(i=>cases[i][7]))];
   const placeName=placesHere.length===1?placesHere[0]:areas.length===1?areas[0]:regions.length===1?regions[0]:'';
   if(placeName)labels.push({x,y,cur,n,placeName});
   const label=n===1?cases[ids[0]][1]+' · '+cases[ids[0]][2]:n+' projects · '+[...new Set(ids.map(i=>area(projectIndex[i])))].join(', ');
   button.className='pin'+(n>1?' grouped':'');
   button.style.left=x+'px';button.style.top=y+'px';
   button.dataset.pin=ids[0];button.setAttribute('aria-label',label);button.setAttribute('aria-pressed',cur);
   const orderedColors=ids.map(i=>points[i].h).sort();
   const segments=orderedColors.map((h,k)=>atlasColors[h]+' '+(100*k/n)+'% '+(100*(k+1)/n)+'%');
   button.style.setProperty('--dot',n===1?atlasColors[orderedColors[0]]:'conic-gradient('+segments.join(',')+')');
   button.innerHTML='<span>'+(n>1?n:'')+'</span>';
   const hover=()=>{const tip=$('mapTip');tip.textContent=label;tip.hidden=false;tip.style.left=clamp(x-tip.offsetWidth/2,5,W-tip.offsetWidth-5)+'px';tip.style.top=(y>tip.offsetHeight+28?y-tip.offsetHeight-25:y+24)+'px'};
   button.onmouseenter=button.onfocus=hover;
   button.onmouseleave=button.onblur=()=>$('mapTip').hidden=true;
   button.onclick=e=>{
    if(dragged&&e.detail)return;
    group=ids;
    selected=ids.includes(selected)?selected:ids[0];
    if(n>1){auto=false;fit(ids)}else draw();
    details();
    if(!e.detail)picker.focus({preventScroll:true});
    if(matchMedia('(max-width: 900px)').matches)$('atlasSidebar').scrollIntoView({block:'nearest'});
   };
   buttons.push(button)
  }
  const used=new Set();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=3.5;
  for(const {x,y,cur,n,placeName} of labels.sort((a,b)=>b.cur-a.cur||b.n-a.n)){
   if(used.has(placeName)||x<0||x>W||y<0||y>H)continue;
   ctx.font=(cur?'bold ':'')+'14px Arial';
   const half=ctx.measureText(placeName).width/2+4,d=n>1?22:15;
   for(const [xx,yy] of [[x,y-d-11],[x,y+d+11],[x+half+d,y],[x-half-d,y]]){
    const l=xx-half,t=yy-10,right=xx+half,b=yy+10;
    if(l<1||right>=W||t<1||b>=H||taken.some(([a,u,c,v])=>a<right&&c>l&&u<b&&v>t))continue;
    ctx.strokeStyle='rgba(255,255,250,.93)';ctx.strokeText(placeName,xx,yy);
    ctx.fillStyle=cur?'#111':'#33474b';ctx.fillText(placeName,xx,yy);
    used.add(placeName);taken.push([l,t,right,b]);break
   }
  }
  $('mapTip').hidden=true;
  pins.replaceChildren(...buttons);
  if(active)buttons.find(b=>b.dataset.pin===active)?.focus({preventScroll:true});
  $('zoomOut').disabled=zoom<=1;$('zoomIn').disabled=zoom>=24;
 }
 function details(){
  picker.replaceChildren();picker.hidden=!rows.length;
  if(selected===-1){info.innerHTML='<p>No projects match these filters.</p><button class="pill" id="resetMapFilters">Clear filters</button>';$('resetMapFilters').onclick=()=>$('clear').click();return}
  const add=(ids,label)=>{
   if(!ids.length)return;
   const target=document.createElement('optgroup');target.label=label;
   for(const i of ids.sort((a,b)=>cases[a][2].localeCompare(cases[b][2]))){
    target.appendChild(new Option(cases[i][2]+' · '+cases[i][1],i))
   }
   picker.append(target)
  };
  add(group.slice(),'Selected marker ('+group.length+')');
  add(rows.filter(i=>!group.includes(i)),group.length?'Other matching projects':'All matching projects');
  picker.value=selected;
  const [h,n,p,org,d,,url]=cases[selected];
  $('pickLabel').textContent=group.length>1?group.length+' projects at this marker':'Choose a project';
  info.innerHTML='<div class="mapMeta"><span class="categoryDot" style="background:'+atlasColors[h]+'"></span>'+types[h]+' · '+esc(p)+'</div><h3>'+esc(n)+'</h3><p>'+esc(d)+'</p>'+geometryCard(selected)+'<div class="mapActions">'+cta('data-case="'+selected+'"','Full profile')+'<a href="'+esc(url)+'" target="_blank" rel="noopener" title="'+esc(org)+'">Project source</a></div>'
 }
 picker.onchange=()=>{
  selected=+picker.value;auto=false;
  if(!group.includes(selected))group=[];
  fit([selected]);details();
 };
 window.syncMap=results=>{
  rows=results.map(a=>a.i);group=[];auto=true;
  if(!rows.includes(selected))selected=rows[0]??-1;
  $('pickLabel').hidden=!rows.length;
  $('mapCount').textContent=rows.length+' '+(rows.length===1?'project':'projects');
  $('mapClear').hidden=$('clear').hidden;
  details();resize()
 };
 $('mapClear').onclick=()=>$('clear').click();
 for(const row of projectIndex)row.terms+=' '+normalize(locations[row.i][3]);
 document.querySelectorAll('[data-hazard]').forEach(b=>{if(+b.dataset.hazard>=0)b.insertAdjacentHTML('afterbegin','<span class="categoryDot" style="background:'+atlasColors[b.dataset.hazard]+'"></span>')});
 function adjust(factor,x=W/2,y=H/2){
  auto=false;
  const next=clamp(zoom*factor,1,24);
  cx+=(x-W/2)/unit*(1/zoom-1/next);cy+=(y-H/2)/unit*(1/zoom-1/next);zoom=next;
  bounds();draw()
 }
 $('zoomIn').onclick=()=>adjust(1.7);
 $('zoomOut').onclick=()=>adjust(1/1.7);
 $('worldReset').onclick=()=>{auto=false;group=[];fit([]);details()};
 $('fitMap').onclick=()=>{auto=true;group=[];fit(rows);details()};
 view.addEventListener('wheel',e=>{
  if(!e.ctrlKey&&!e.metaKey)return;
  e.preventDefault();
  const box=view.getBoundingClientRect();adjust(Math.exp(-e.deltaY*.003),e.clientX-box.left,e.clientY-box.top)
 },{passive:false});
 view.onkeydown=e=>{
  if(e.target!==view)return;
  if(['+','='].includes(e.key))adjust(1.7);
  else if(e.key==='-')adjust(1/1.7);
  else if(e.key==='Home')$('worldReset').click();
  else if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
   const step=65/(unit*zoom);auto=false;
   cx+=e.key==='ArrowRight'?step:e.key==='ArrowLeft'?-step:0;
   cy+=e.key==='ArrowDown'?step:e.key==='ArrowUp'?-step:0;
   bounds();draw()
  }else return;
  e.preventDefault()
 };
 let drag=null,dragged=false;
 view.onpointerdown=e=>{
  dragged=false;
  if(e.button!==0||e.target.closest('button')||zoom<=1)return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx,cy};
  view.setPointerCapture(e.pointerId);
 };
 view.onpointermove=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(Math.abs(dx)+Math.abs(dy)<4&&!dragged)return;
  auto=false;dragged=true;
  cx=drag.cx-dx/(zoom*unit);cy=drag.cy-dy/(zoom*unit);bounds();
  cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)
 };
 view.onlostpointercapture=view.onpointercancel=view.onpointerup=()=>drag=null;
 new ResizeObserver(resize).observe(view);
 render();
})();
