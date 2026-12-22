const $=id=>document.getElementById(id);
const types=['Earthquakes','Floods','Tsunamis','Wildfires'];
const kits=[
[0,'Build a model of your block','45 min','How could everyone take part in an earthquake drill if the instructions were hard to read or hear?', 'Residents, renters, a disability advocate, the building manager and a local preparedness educator. Bring a paper floor plan of a shared space, cardboard blocks, sticky dots and the current drill instructions.',
['10 min · Build the block. Use the blocks to represent a shared building and its public spaces. Mark where people usually receive notices. Leave private residences unidentified.',
'10 min · Recall the last drill. Who missed the announcement? Mark language, mobility, hearing or visibility barriers. Offer a way to contribute privately on paper.',
'15 min · Make two options. Try a large-print bilingual notice and a pictorial version. Ask participants to explain each in their own words. Keep disagreements in the record.',
'10 min · Pick a change to test. Ask the building manager and preparedness educator to check it before the next drill. Choose a date to review who received and understood it.'],
'A revised drill notice, a responsible role and a date to test it. Refer structural questions to a qualified local engineer. This model cannot establish building safety.',0],
[2,'Read the coastal map','35 min','Can newcomers and long-time residents understand the same official tsunami map?', 'Residents, tourism workers, people with disabilities and an emergency planner. Bring a current official local tsunami map, tracing paper and markers.',
['5 min · Check the source, date and legend with a local official. If there is no current official map, document the request for one and stop the map exercise.',
'15 min · Give each person tracing paper. Circle unfamiliar symbols and mark missing landmarks or language barriers. Leave the official map unchanged.',
'10 min · Compare notes with the planner. Ask whose experience is missing and which issues need a field review by the authority.',
'5 min · Assign one person to request accessible materials and a date to share the reply.'],
'A list of map questions for the issuing authority. Never distribute a workshop drawing as an evacuation map.',4],
[1,'Map the last flood','40 min','Which everyday trips did high water interrupt, and who lost access first?', 'Neighbors, shopkeepers, transit users and a public works liaison. Use a paper street map, removable dots and past public flood reports.',
['10 min · Recall a past flood indoors. Mark general public areas where access was disrupted. Do not enter floodwater or go out to collect reports during an event.',
'10 min · Compare accounts with public records. Keep observed conditions, memories and possible causes in separate columns.',
'15 min · Choose one recurring access problem. Sketch two improvements and ask who would maintain them.',
'5 min · Agree who will request a public works review and when the group will hear back.'],
'A marked-up discussion map and one maintenance or design question. Use official sources for flood warnings and routes.',2],
[3,'Plan a wildfire workday','35 min','What would help more neighbors participate in a wildfire preparedness day?', 'Renters, homeowners, local fire personnel and community organizers. Bring local fire service guidance, a calendar and paper sign-up cards.',
['5 min · Review the local fire service’s preparedness materials as a group.',
'10 min · Identify barriers such as tools, mobility, transport and language. Record needs without personal details.',
'15 min · Design two versions of a workday and include options for people who cannot do physical work. Ask the fire service to review proposed tasks.',
'5 min · Choose a coordinator and a date for the group to review participation.'],
'A draft event plan and a list of tasks for local fire service review. Do not run an outdoor activity during an active threat.',5]
];
const thai=[0,'สร้างแบบจำลองชุมชนของเรา','45 นาที','ถ้าบางคนอ่านประกาศไม่ชัดหรือไม่ได้ยินเสียงแจ้งเตือน เราจะออกแบบการซ้อมรับมือแผ่นดินไหวให้ทุกคนมีส่วนร่วมได้อย่างไร','ชวนผู้อยู่อาศัย ผู้เช่า ตัวแทนคนพิการ ผู้ดูแลอาคาร และวิทยากรด้านการเตรียมพร้อมในพื้นที่ เตรียมแผนผังพื้นที่ส่วนกลาง กล่องกระดาษเล็ก ๆ สติกเกอร์ และประกาศการซ้อมฉบับปัจจุบัน',
['10 นาที · ใช้กล่องกระดาษแทนอาคารและพื้นที่ส่วนกลาง ทำเครื่องหมายจุดที่คนมักเห็นประกาศ โดยไม่ระบุที่อยู่ส่วนบุคคล',
'10 นาที · ทบทวนการซ้อมครั้งล่าสุด ใครบ้างที่พลาดข่าวสาร เพราะอะไร ให้แต่ละคนเขียนปัญหาด้านภาษา การเคลื่อนไหว การได้ยิน หรือการมองเห็นลงบนกระดาษโดยไม่ต้องลงชื่อ',
'15 นาที · ลองทำประกาศสองแบบ เช่น แบบสองภาษาตัวใหญ่กับแบบใช้ภาพ ให้แต่ละคนอธิบายสิ่งที่เข้าใจด้วยคำพูดของตัวเอง และบันทึกความเห็นที่ต่างกัน',
'10 นาที · เลือกสิ่งที่จะปรับหนึ่งอย่าง ให้ผู้ดูแลอาคารและวิทยากรตรวจสอบก่อนซ้อมครั้งต่อไป นัดวันกลับมาดูว่ามีใครยังไม่ได้รับหรือไม่เข้าใจประกาศบ้าง'],
'ประกาศฉบับปรับปรุง ผู้รับผิดชอบ และวันทดลองใช้ หากมีคำถามด้านโครงสร้าง ให้ปรึกษาวิศวกรในพื้นที่ที่มีคุณสมบัติเหมาะสม แบบจำลองนี้ใช้ประเมินความปลอดภัยของอาคารไม่ได้',0];
function art(h){
 if(h===0)return '<span class="pic"><img src="model.png" alt="A hand placing a model building on a neighborhood plan">';
 if(h===1)return '<span class="pic trip">';
 let paths='';
 if(h===2)for(let i=0;i<18;i++){
 const y=i*15;paths+='<path d="M-40 '+(118+y)+' Q 0 '+(160+y)+' 55 '+(110+y)+' T 164 '+(110+y)+' T 274 '+(110+y)+' T 384 '+(110+y)+'" fill="none" stroke="currentColor" stroke-width="7"/>'}
 else for(let i=0;i<13;i++)paths+='<path transform="translate('+(i*28-38)+' 0)" d="M0 325 Q -60 204 0 153 Q 54 117 18 49 Q 93 117 37 186 Q -12 240 36 325Z"/>';
 return '<span class="pic poster '+(h===3?'fire':'')+'"><svg aria-hidden="true" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice">'+paths+'</svg>'
}
$('grid').innerHTML=kits.map(([h,t,time],i)=>'<button class="work" data-work="'+i+'" '+(i===3?'hidden':'')+'>'+art(h)+'<span class="tag">'+types[h]+'</span></span><span class="meta">'+time+' &nbsp; / &nbsp; Workshop kit</span><strong>'+t+'</strong></button>').join('');
$('more').onclick=function(){let show=this.getAttribute('aria-expanded')==='false';this.setAttribute('aria-expanded',show);$('grid').lastElementChild.hidden=!show;this.textContent=show?'Show featured':'View all workshops';$('grid').classList.toggle('all',show)};
let hazard=-1;
const icons=['<path d="M2 18h7l4-7 4 17 5-25 4 17 4-5 3 3h5"/>','<path d="M4 14q8-6 16 0t16 0M4 20q8-6 16 0t16 0M4 26q8-6 16 0t16 0"/>','<path d="M3 28C12 29 12 6 24 6q10 0 10 9c-7-6-12 6 2 13M4 33h32"/>','<path d="M19 35C7 34 3 22 12 12q0 5 4 6Q23 11 18 3q13 6 11 19l4-6c3 11-4 19-14 19Z"/>'];
$('filters').innerHTML=['All',...types].map((t,i)=>'<button class="pill" data-hazard="'+(i-1)+'">'+t+'</button>').join('');
const normalize = text => text.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\s\u0080-\uffff]/g,' ').replace(/\s+/g,' ').trim();
const aliases={'United States':'USA US U.S. U.S.A. America','Southeast Asia':'South East Asia ASEAN','South Asia':'','Europe':''};
const projectIndex=cases.map(([h,n,p,s,d,a,url,r],i)=>({
  h,n,p,r,i,
  terms:normalize([n,p,s,d,types[h],r,aliases[r],p.includes('United Kingdom')?'UK':'',p.includes('Hawaii')?'Hawaiʻi Oahu':''].join(' '))
}));
// Alternate regions at the top while keeping the workshop links tied to their original profile IDs.
const order=[97,6,70,2,11,93,75,53,0,99,4,1];
const ordered=[...order.map(i=>projectIndex[i]),...projectIndex.filter(({i})=>!order.includes(i))];
const region=$('region');
for(const name of Object.keys(aliases)){
 const size=projectIndex.filter(row=>row.r===name).length;
 region.add(new Option(name+' ('+size+')',name))
}
let expanded=false;
const pageSize=10;
let visibleLimit=pageSize;
const places=$('place');
function area(row){
 const segments=row.p.split(', ');
 return row.r==='United States'?segments.at(-2):segments.at(-1)
}
function populatePlaces(){
 const inRegion=projectIndex.filter(row=>!region.value||row.r===region.value);
 const us=region.value==='United States';
 places.replaceChildren(new Option(us?'All states':region.value?'All countries and areas':'All places',''));
 const groups=region.value?[region.value]:['International','United States'];
 for(const group of groups){
   const counts=new Map();
   for(const row of inRegion){
    if(!region.value&&((row.r==='United States')!==(group==='United States')))continue;
    const key=area(row);
    counts.set(key,(counts.get(key)||0)+1);
   }
   const target=region.value?places:document.createElement('optgroup');
   if(!region.value){target.label=group==='International'?'Countries and areas':'U.S. states';places.appendChild(target)}
   for(const [name,total] of [...counts].sort(([a],[b])=>a.localeCompare(b,'en')))target.appendChild(new Option(name+' ('+total+')',name))
 }
}
populatePlaces();
function render(extend=false){
 if(extend!==true){expanded=false;visibleLimit=pageSize}
 const words=normalize($('query').value).split(' ').filter(Boolean);
 const result=ordered.filter(row=>(hazard<0||row.h===hazard)&&(!region.value||row.r===region.value)&&(!places.value||area(row)===places.value)&&words.every(word=>word.length<=2?row.terms.split(' ').includes(word):row.terms.includes(word)));
 const visible=expanded?result:result.slice(0,visibleLimit);
 document.querySelectorAll('[data-hazard]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.hazard===hazard));
 $('summary').textContent=(visible.length===result.length?'':visible.length+' of ')+result.length+(result.length===1?' profile':' profiles');
 $('clear').hidden=!(region.value||places.value||hazard>=0||$('query').value);
 if(extend!==true)window.syncMap?.(result);
 $('list').innerHTML=visible.map(({h,n,p,i})=>'<button class="entry" data-case="'+i+'"><span><svg aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.4">'+icons[h]+'</svg>'+types[h]+'</span><b>'+n+'</b><span>'+p+'</span><i aria-hidden="true">+</i></button>').join('')||'<p class="notice">No profiles match these filters. Try a different place or hazard.</p>';
 expanded=result.length>pageSize&&visible.length===result.length;
 $('nextBatch').hidden=visible.length===result.length;
 $('nextBatch').textContent='Show '+Math.min(pageSize,result.length-visible.length)+' more';
 $('expand').hidden=result.length<=pageSize;
 $('expand').textContent=expanded?'Show fewer profiles':'Show all '+result.length+' profiles';
 $('expand').setAttribute('aria-expanded',expanded);
}
$('nextBatch').onclick=()=>{
 const previous=$('list').children.length;
 visibleLimit+=pageSize;
 render(true);
 $('list').children[previous]?.focus()
};
$('expand').onclick=()=>{
 const previous=$('list').children.length;
 expanded=!expanded;
 visibleLimit=pageSize;
 render(true);
 if(expanded)$('list').children[previous]?.focus();
 else {$('communities').scrollIntoView();region.focus({preventScroll:true})}
};
region.onchange=()=>{populatePlaces();render()};
places.onchange=render;
$('query').oninput=render;render();
const panel=$('panel');
function modal(ctx,t,html){
 $('body').lang='en';$('context').textContent=ctx;$('body').innerHTML='<h2 tabindex="-1" id="title"></h2>'+html;$('title').textContent=t;
 if(!panel.open)panel.showModal();panel.scrollTop=0;$('title').focus({preventScroll:true})
}
$('close').onclick=()=>panel.close();
const cta=(attr,label,solid=true)=>'<button class="pill '+(solid?'yellow':'')+'" '+attr+'>'+label+'</button>';
function profile(i){
 const [h,n,p,s,d,a,l]=cases[i];
 modal(types[h]+' / '+p,n,'<p>'+d+'</p>'+geometryCard(i)+'<h3>Try this locally</h3><p>'+a+'</p><p class="notice">Source · '+s+'</p><div class="actions"><a class="pill yellow" target="_blank" rel="noopener" href="'+l+'">Visit source</a>'+cta('data-work="'+kits.findIndex(k=>k[0]===h)+'"','Related workshop',false)+'</div>'+relatedStudies(i,h))
}
function workshop(i,th=false){
const [h,n,time,q,people,steps,result,ref]=th?thai:kits[i];
modal((th?'แผ่นดินไหว':types[h])+' / '+time,n,(i===0?cta('data-lang',th?'English':'ภาษาไทย',false):'')+'<p style="margin-top:1rem">'+q+'</p><h3>'+(th?'ผู้เข้าร่วมและอุปกรณ์':'People and materials')+'</h3><p>'+people+'</p><h3>'+(th?'วิธีจัดกิจกรรม':'Run the session')+'</h3><ol>'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol><h3>'+(th?'สิ่งที่ได้จากกิจกรรม':'What to take away')+'</h3><p>'+result+'</p><p class="notice">'+(th?'ใช้เพื่อเตรียมความพร้อมเท่านั้น เมื่อเกิดเหตุฉุกเฉินให้ปฏิบัติตามคำแนะนำของหน่วยงานในพื้นที่':'Preparedness exercise only. Follow local authorities during an emergency.')+'</p><div class="actions">'+cta('data-print',th?'พิมพ์เอกสาร':'Print kit')+cta('data-note="'+h+'"',th?'จดบันทึก':'Record a decision',false)+cta('data-case="'+ref+'"',th?'ดูกรณีศึกษา':'See an example',false)+'</div>');
 if(i===0){$('body').querySelector('[data-lang]').onclick=()=>workshop(0,!th);$('body').lang=th?'th':'en'}
}
function about(){modal('About Co-Ready','Who gets to design a home in the age of AI?', '<p>Co-Ready is a Cambridge, Massachusetts initiative for communities across borders. We want to learn whether breaking a house into simple, repeatable parts can reduce assembly time, waste and cost. Local builders and residents help set the criteria and test the models.</p><p>People who use a place every day know which doors are hard to open, who misses announcements and where water collects. Co-Ready helps groups bring that knowledge into design decisions.</p><h3>Start with a question</h3><p>Ask residents to explain one barrier on paper or with a model. Compare two changes. Record dissent alongside the preferred option.</p><h3>Return with an answer</h3><p>A local organizer brings the proposal to the responsible team. The group records what changed, what was declined and why. Residents decide what can be shared.</p><h3>Where AI belongs</h3><p>When software can generate a home in seconds, who decides whether it fits a family’s life? Whose resources power the technology? We ask both questions, especially in border communities where languages, materials and access to services can differ.</p><p>With permission, AI could translate notes or group similar concerns for residents to review. People should retain the original words, correct summaries and make the decisions. This prototype does not send notes to an AI service.</p><p class="credit">Curated by <b>Prapawit Intun (Pam)</b></p><div class="actions">'+cta('data-work="0"','Try the first workshop')+cta('data-water','Discuss infrastructure',false)+'</div>')}
function water(){modal('Infrastructure / Discussion guide','Who shares the water supply?', '<div class="pic trip end" role="img" aria-label="Illustrative data center in a dry landscape"></div><p>Data centers can use water for cooling and indirectly through electricity generation. The footprint depends on local conditions, cooling systems and electricity sources.</p><h3>Ask before drawing conclusions</h3><ol><li>Ask the utility which water sources serve the site, how much is withdrawn and how much is consumed in dry months.</li><li>Compare published utility records, permit conditions and residents’ accounts. Label missing figures and avoid inferring a cause from proximity.</li><li>Invite the operator, utility and residents to agree on what information to publish and when to review it together.</li></ol><p><a href="https://eta.lbl.gov/publications/water-use-data-center-workloads" target="_blank" rel="noopener">Read the Berkeley Lab review</a></p><div class="actions">'+cta('data-note="4"','Record a water question')+'</div>')}
const topics=[...types,'Water and infrastructure'];
let notes=[];const storageKey='buildbefore.v1';
try{notes=JSON.parse(localStorage.getItem(storageKey)||'[]');if(!Array.isArray(notes)) notes=[]}catch{}
function count(){$('number').textContent=notes.length?'('+notes.length+')':''}count();
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(notes));count();return true}catch{alert('Browser storage is unavailable. Copy your text before closing.');return false}}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function note(h=0,i=-1,seed={}){
 const a=notes[i]||{topic:topics[h],...seed};
 modal('Private notebook',i<0?'Add a field note':'Edit field note','<p class="notice">Saved only in this browser. Do not include names, addresses or sensitive personal details. Anyone using this browser profile may be able to read your notes.</p><form id="editor"><label>Topic<select name="topic">'+topics.map(t=>'<option '+(t===a.topic?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label>City or region<input name="place" maxlength="85" required value="'+esc(a.place)+'"></label><label>What did people notice?<textarea required name="observation" maxlength="1400">'+esc(a.observation)+'</textarea></label><label>What should change?<textarea name="proposal" maxlength="1400">'+esc(a.proposal)+'</textarea></label><label>Who will follow up? (role only)<input name="role" maxlength="100" value="'+esc(a.role)+'"></label><label>Review date<input name="date" type="date" value="'+esc(a.date)+'"></label><label>What changed, or why was it declined?<textarea name="outcome" maxlength="1400">'+esc(a.outcome)+'</textarea></label><div class="actions"><button type="submit" class="pill yellow">Save note</button><button type="button" class="pill" data-notes>Cancel</button></div></form>');
 $('editor').onsubmit=e=>{e.preventDefault();let a=Object.fromEntries(new FormData(e.target));if(!a.place.trim()||!a.observation.trim())return alert('Add a location and an observation.');let prev=[...notes];if(i<0)notes.unshift(a);else notes[i]=a;if(persist())book();else notes=prev}
}
function book(){
 modal('Private notebook','Field notes','<p>These notes stay in this browser. Print a copy before clearing your browser data.</p><div class="actions">'+cta('data-note','Add a field note')+(notes.length?cta('data-print','Print notes',false):'')+'</div>'+notes.map((a,i)=>'<article><span class="meta">'+esc(a.topic)+'</span><h3>'+esc(a.place)+'</h3><p>'+esc(a.observation)+'</p>'+[['proposal','Proposal'],['role','Follow-up by'],['date','Review date'],['outcome','Outcome']].map(([k,t])=>a[k]?'<p><b>'+t+'</b> · '+esc(a[k])+'</p>':'').join('')+'<div class="actions">'+cta('data-edit="'+i+'"','Edit',false)+cta('data-remove="'+i+'"','Delete',false)+'</div></article>').join(''))
}
function challenge(){modal('Disaster 101 / Design challenge','Can you build a model home without words?', '<p>Use one sheet of paper, scissors and tape. Work in pairs for 20 minutes. This exercise tests communication and assembly at model scale.</p><h3>Make a kit · 7 minutes</h3><p>Cut four walls and two roof panels. Use matching symbols to mark the edges that meet. Draw an assembly sequence without words. Leave the pieces flat.</p><h3>Swap kits · 5 minutes</h3><p>Ask another team to assemble the model with tape using only your drawings. Record the first confusing step, assembly time and leftover material.</p><h3>Redesign · 8 minutes</h3><p>Change one joint or drawing based on the other team’s feedback. Invite a new person to try again. Did the change reduce errors, time or waste?</p><h3>Pass it on</h3><p>With permission, share a photo of the model, one improvement and a challenge for another community. Leave names and faces out. Use #CoDesignBeforeDisaster.</p><p class="notice">A paper model cannot establish structural or seismic safety, real construction costs or conditions at a site. Full-scale housing needs qualified local design, engineering and approvals.</p><div class="actions">'+cta('data-print','Print challenge')+cta('data-note','Record a result',false)+'</div>')}
function menu(on){$('nav').classList.toggle('open',on);$('menu').setAttribute('aria-expanded',on);$('menu').textContent=on?'Close':'Menu'}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{
 let b=e.target.closest('button,a');if(!b)return;
 if(b.closest('nav'))menu(false);
 let d=b.dataset;
 if('hazard'in d){hazard=+d.hazard;render()}
 if(b.id==='clear'){hazard=-1;region.value='';populatePlaces();$('query').value='';render();region.focus()}
 if('work'in d)workshop(+d.work);
 if('case'in d)profile(+d.case);
 if('challenge'in d)challenge();
 if('about'in d)about();
 if('water'in d)water();
 if('notes'in d)book();
 if('note'in d)note(+d.note);
 if('edit'in d)note(0,+d.edit);
 if('remove'in d&&confirm('Delete this field note from this browser?')){let prev=[...notes];notes.splice(+d.remove,1);if(persist())book();else notes=prev}
 if('print'in d){$('print').lang=$('body').lang;$('print').innerHTML='<b>Co-Design Before Disaster · '+esc($('context').textContent)+'</b><p class="credit">Curated by <b>Prapawit Intun (Pam)</b></p>'+$('body').innerHTML;$('print').querySelectorAll('button').forEach(n=>n.remove());$('print').querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));window.print();}
});
window.onafterprint=()=>{$('print').replaceChildren()};
