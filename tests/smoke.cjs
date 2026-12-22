const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),els=new Map();
const get=id=>{if(!els.has(id))els.set(id,{innerHTML:'',textContent:'',setAttribute(){},listeners:{},addEventListener(type,fn){this.listeners[type]=fn},replaceChildren(node){this.child=node},classList:{remove(){},toggle(){return false}},showModal(){this.open=true},close(){this.open=false}});return els.get(id)};
const ctx=vm.createContext({document:{getElementById:get,createElement:tag=>({tagName:tag.toUpperCase()}),documentElement:{},title:''},location:{hash:''},window:{addEventListener(){},scrollTo(){}},console});
const content=fs.readFileSync(path.join(root,'assets/js/content.js'),'utf8'),site=fs.readFileSync(path.join(root,'assets/js/site.js'),'utf8');
vm.runInContext(content,ctx);vm.runInContext(fs.readFileSync(path.join(root,'assets/js/curriculum.js'),'utf8'),ctx);vm.runInContext(fs.readFileSync(path.join(root,'assets/js/archive-data.js'),'utf8'),ctx);vm.runInContext(site,ctx);
const routes=['home','news','join','festivals','projects','resources','partners','about','registration'];
const assetRefs=new Set();
function checkMarkup(markup,where){
 assert(!markup.includes('undefined'),where+' undefined');
 const namedPhotos=(markup.match(/class="[^"]*person-figure[^"]*"/g)||[]).length; assert.equal((markup.match(/Foto: SonSE<\/span>/g)||[]).length,namedPhotos,where+' Swedish photo credits');
 for(const m of markup.matchAll(/<a\b[^>]*>/gi)){
  const tag=m[0];
  const href=tag.match(/\bhref\s*=\s*["']([^"']*)["']/i)?.[1];
  if(href&&/^(https?:\/\/|\/\/)/i.test(href)){
   assert.equal((tag.match(/\btarget=/gi)||[]).length,1,where+' target duplicate '+href);
   assert(tag.includes('target="_blank"'),where+' external link not in new tab '+href);
   assert(tag.includes('rel="noopener noreferrer"'),where+' missing safe rel '+href);
   assert(tag.includes('aria-describedby="external-tab-note"'),where+' missing link announcement '+href);
  }else if(href&&/^(#|mailto:)/i.test(href)){
   assert(!tag.includes('target="_blank"'),where+' internal/mailto opens new tab '+href);
  }
 }

 assert(!/<(?:img|script|iframe)\b[^>]*\bsrc="https?:/i.test(markup),where+' unexpected external media');
 for(const match of markup.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)){assert(fs.existsSync(path.join(root,match[1].split('?')[0])),where+' missing '+match[1]);assetRefs.add(match[1]);}
 for(const match of markup.matchAll(/href="#([^"]+)"/g))assert(routes.includes(match[1])||['main','committee','review'].includes(match[1])||/^projects-(2017|2019|2022|2024)$/.test(match[1]),where+' broken hash '+match[1]);
}
checkMarkup(fs.readFileSync(path.join(root,'index.html'),'utf8'),'index.html');
assert(!fs.readFileSync(path.join(root,'index.html'),'utf8').includes('id="note"'));
for(const l of ['sv','en','de']){
 for(const r of routes){
  vm.runInContext(`lang='${l}';location.hash='#${r}';route()`,ctx);
  const h=get('main').innerHTML;
  assert(h.length>300);
  assert(!/granskningsversion|redaktionellt utkast|presentationerna är utkast|review version before official launch|editorial draft|profiles are still drafts|prüffassung|redaktioneller entwurf|profile sind noch entwürfe/i.test(h),l+'/'+r+' public draft notice');
  checkMarkup(h,`${l}/${r}`);checkMarkup(get('nav').innerHTML,`${l}/nav`);
  const photos=(h.match(/src="assets\/images\/klaipeda-2026-[^"]+"/g)||[]).length; const credits=(h.match(/© Klaipėda University/g)||[]).length; assert(credits>=photos,`Missing credit: ${l}/${r}`);
  assert(!/Gesamtmetall|Amazon Future Engineer|Vernier Science Education|NI Space/.test(h),`${l}/${r} sponsor name`);
  if(r==='partners') assert(h.includes('https://www.science-on-stage.eu/supporters'));else assert(!h.includes('https://www.science-on-stage.eu/supporters'));
  if(r==='resources')assert(h.includes('https://creativecommons.org/licenses/by-sa/4.0/'));
  if(r==='home'){assert.equal(photos,4);assert(h.includes('class="wrap section home-news'));assert(h.includes('class="pale home-paths"'));assert(!h.includes('class="policy-spotlight"'));assert(h.includes('assets/images/festival-protein-model.webp'));assert(h.includes('© Anders Blomqvist'));}
  if(r==='partners'){assert(!h.includes('class="policy-spotlight"'));assert(!h.includes('ws26275_SonSEU_PositionPaper%20FIN3.pdf'));const actions=h.match(/<div class="actions partner-contact-actions">([\s\S]*?)<\/div>/)[1];assert(actions.includes('href="mailto:sons@vetenskapenshus.se"'));assert(!actions.includes('supporters'));assert.equal((h.match(/href="https:\/\/www.science-on-stage.eu\/supporters"/g)||[]).length,1);assert(h.indexOf('class="sweden-contact')<h.indexOf('class="partner-europe"') || h.indexOf('sweden-contact"')<h.indexOf('class="partner-europe"'));}
  if(r==='about') {assert(!h.includes('class="innerhead"'));assert(h.includes('class="aboutintro"><div class="textblock"><h1>'));assert.equal(photos,0); assert(h.includes('class="about-policy"'));assert.equal((h.match(/id="about-policy-title"/g)||[]).length,1);const section=h.match(/<section class="about-policy"[\s\S]*?<\/section>/)[0];assert.equal((section.match(/<li>/g)||[]).length,7);assert(!section.includes('<img'));assert(!h.includes('class="policyblock"'));for(const id of ['anders','emma','dan']) assert(h.includes('person-'+id+' person-profile'));}
  if(r==='registration'){
   assert(h.includes('id="load-registration"'));
   assert(!h.includes('<iframe'));
   assert(h.includes('id=38145269c67e&amp;AspxAutoDetectCookieSupport=1'));
   assert(h.includes('target="_blank"'));
  }else assert(!h.includes('registration-frame'));
  if(r==='home'||r==='festivals'||r==='join')assert(h.includes('href="#registration"'));
  if(r==='news') {assert.equal((h.match(/class="indexcard news-card"/g)||[]).length,4); assert.equal(photos,3); assert(h.includes('person-emma person-card')); assert(!h.includes('person-dan person-card'));assert(!h.includes('data-detail='));}
  if(r==='resources'){assert.equal((h.match(/class="indexcard"/g)||[]).length,6);assert.equal(photos,6);assert(h.includes('class="resource-search curriculum-search"'));assert(h.includes('videos-material-monday'));}
  if(r==='about'){assert(h.indexOf('<h3>Anders Blomqvist</h3>')>=0 && h.indexOf('<h3>Anders Blomqvist</h3>')<h.indexOf('<h3>Dan Englundh</h3>') && h.indexOf('<h3>Dan Englundh</h3>')<h.indexOf('<h3>Emma Lindahl</h3>'));assert.equal((h.match(/class="nsc-bio"/g)||[]).length,3);assert(h.includes('id="reviewheading"'));assert(h.includes('class="about-duties"'));assert(h.includes('class="paper-evidence"'));} if(r==='news'){assert.equal((h.match(/class="source-link"/g)||[]).length,5);assert(h.includes('pathways-through-quantum-computing'));assert(h.includes('12 November 2026')||h.includes('12 november 2026')||h.includes('12. November 2026'));assert(!/Paul |Advent calendar|julgranskulor/.test(h));} if(r==='home') assert.equal((h.match(/class="source-link"/g)||[]).length,3);
  assert(!/ESERO|astronaut|vetenskapenshus\.se\/science-on-stage\/|Dialog och oberoende|An initial contact does not constitute/i.test(h),r+' excluded content');
  if(r==='about')assert(h.includes('ws26275_SonSEU_PositionPaper%20FIN3.pdf'),r+' missing direct paper link');else assert(!h.includes('ws26275_SonSEU_PositionPaper%20FIN3.pdf'));
  assert(!h.includes('class="band"'),r+' repetitive generic contact band');
  if(r==='festivals'||r==='join'){assert(h.indexOf('class="nationaldetail"')<h.indexOf('class="festival-participation"'));assert(h.indexOf('class="festival-participation"')<h.indexOf('class="festival-archive"'));assert(h.includes('teacher-exchange-and-joint-projects'));assert(h.includes({sv:'Festivaler och aktiviteter',en:'Festivals and activities',de:'Festivals und Aktivitäten'}[l]+'</h2>'));for(const n of [97,90,74,46,6]) assert(h.includes('assets/images/archive-'+n+'.webp'));assert(h.includes('qsUa4FAWn04'));assert(!h.includes('data-detail='));assert(!h.includes('facebook.com'));}
  if(r==='projects'){assert.equal((h.match(/class="indexcard documented-project festival-project"/g)||[]).length,9);assert.equal((h.match(/class="indexcard archive-project"/g)||[]).length,26);assert.equal((h.match(/class="archive-year"/g)||[]).length,4);assert.equal((h.match(/youtube\.com\/watch\?v=/g)||[]).length,9);for(const file of ['2026_B_pr_SE_06.pdf','C_pr_SE_02.pdf','2026_G_pr_SE_03.pdf','2026_G_pr_SE_04.pdf','2026_D_pr_SE_05.pdf','2026_E_pr_SE_07.pdf','2026_G_pr_SE_01.pdf','2026_H_pr_JP_05.pdf','2026_H_pr_JP_09.pdf']) assert(h.includes('https://sons2026.eu/posters/'+file),l+' missing project PDF '+file);assert(h.includes('Sustainable Snack Swap'));assert(h.includes('https://sons2026.eu/programme/festival-projects'));assert(!h.includes('facebook.com'));assert(!h.includes('data-detail='));assert(h.includes('projectarchive'));assert(h.includes('Crime Scene Investigation'));}
  assert.equal((get('nav').innerHTML.match(/<a /g)||[]).length,7);assert(!get('nav').innerHTML.includes('href="#join"'));assert(get('nav').innerHTML.includes(`href="#${['registration','join'].includes(r)?'festivals':r}" aria-current="page"`));
 }
 for(const y of [2017,2019,2022,2024]){
 vm.runInContext(`location.hash='#projects-${y}';route()`,ctx);assert(get('main').innerHTML.includes(`id="projects-${y}" open`));assert(get('nav').innerHTML.includes('href="#projects" aria-current="page"'));
 }
 for(const i of [0,1,2,3,4,5,6,7,8,9,10]){
  vm.runInContext(`openDetail('news',${i})`,ctx);assert(get('detaildialog').open);checkMarkup(get('detailbody').innerHTML,`${l}/news-detail-${i}`);if(i===0||i===6)assert(get('detailbody').innerHTML.includes('person-'+(i===0?'emma':'dan')+' person-detail'));
 }
 for(const i of [0,1,2]){vm.runInContext(`openDetail('festival',${i})`,ctx);assert(get('detaildialog').open);checkMarkup(get('detailbody').innerHTML,`${l}/festival-detail-${i}`)}
 
 console.log('OK: '+l+', 8 views and legacy #join alias, news dialogs, documented project links, navigation and assets');
}
vm.runInContext("lang='sv';location.hash='#review';route()",ctx);assert(get('main').innerHTML.includes('id="reviewheading"'));
vm.runInContext("lang='sv';location.hash='#registration';route()",ctx);
get('main').listeners.click({target:{closest(selector){return selector==='#load-registration'?{}:null}}});
const frame=get('registration-embed').child;assert.equal(frame.tagName,'IFRAME');assert.equal(frame.id,'registration-frame');assert(frame.src.startsWith('https://esmaker.net/a/Survey?id=38145269c67e'));assert.equal(frame.referrerPolicy,'no-referrer');
console.log('Explicit ESmaker load action and origin URL verified (no real submission).');
console.log('Asset references verified:',assetRefs.size);

assert(!fs.readFileSync(path.join(root,'index.html'),'utf8').includes('id="reviewlink"'));
