/* Logic test for local display preferences, localized UI and speech control.
   Real layout, keyboard focus and actual speech voices need a browser check. */
const assert=require('assert'),vm=require('vm'),fs=require('fs'),path=require('path');
const els=new Map();
function make(id=''){
 const e={id,hidden:false,checked:false,textContent:'',innerText:'',attrs:{},dataset:{},listeners:{},disabled:false,
   setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},removeAttribute(k){delete this.attrs[k]},toggleAttribute(k,v){if(v)this.attrs[k]='';else delete this.attrs[k]},addEventListener(k,f){this.listeners[k]=f},
   focus(){this.focused=true},closest(sel){return sel==='button'?this:null},querySelectorAll(){return []}};
 return e;
}
const el=id=>{if(!els.has(id))els.set(id,make(id));return els.get(id)};
const root=make(),style={};root.lang='sv';root.style={setProperty(k,v){style[k]=v},removeProperty(k){delete style[k]}};
const panel=el('access-panel');panel.hidden=true;
const sizeButtons=[100,115,130,150].map(n=>Object.assign(make(),{dataset:{size:String(n)}}));
const boxes=['spacing','contrast','links'].map(k=>Object.assign(make(),{dataset:{visual:k}}));
panel.querySelectorAll=sel=>sel==='[data-size]'?sizeButtons:sel==='[data-visual]'?boxes:[];
Object.defineProperty(panel,'innerHTML',{get(){return this.markup},set(v){this.markup=v;for(const m of v.matchAll(/id="(access-[^"]+)"/g))el(m[1]);}});
const docListeners={},winListeners={};let changeLang;
const localStorage={getItem(){return null},setItem(k,v){this.value=JSON.parse(v)}};
const spoken=[];let voices=[{lang:'sv-SE',localService:false},{lang:'sv-SE',localService:true},{lang:'en-US',localService:true}];const speechSynthesis={
 getVoices(){return voices},speak(u){spoken.push(u)},cancel(){this.cancels=(this.cancels||0)+1},pause(){this.paused=true},resume(){this.paused=false}
};
const window={speechSynthesis,SpeechSynthesisUtterance:function(v){this.text=v},addEventListener(k,f){winListeners[k]=f}};
const document={documentElement:root,getElementById:el,addEventListener(k,f){docListeners[k]=f}};
const MutationObserver=function(f){changeLang=f;this.observe=()=>{}};
vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../assets/js/access.js'),'utf8'),vm.createContext({window,document,localStorage,MutationObserver,console}));
assert(!el('access-tools').hidden);
assert.equal(el('access-toggle').textContent,'Läs- och visningsstöd');
el('access-toggle').listeners.click();assert(!panel.hidden);assert.equal(el('access-toggle').attrs['aria-expanded'],'true');assert(el('access-close').focused);
panel.listeners.click({target:sizeButtons[2]});assert.equal(root.attrs['data-reading-size'],'130');assert.equal(style['--read-scale'],'1.3');assert.equal(localStorage.value.size,130);
boxes[1].checked=true;panel.listeners.change({target:boxes[1]});assert('data-reading-contrast' in root.attrs);
boxes[0].checked=true;panel.listeners.change({target:boxes[0]});assert('data-reading-spacing' in root.attrs);
boxes[2].checked=true;panel.listeners.change({target:boxes[2]});assert('data-reading-links' in root.attrs);
el('main').innerText='Science on Stage. Lärare delar idéer.';
panel.listeners.click({target:el('access-read')});
assert.equal(spoken.length,1);assert.equal(spoken[0].voice.localService,true);assert.equal(spoken[0].lang,'sv-SE');
panel.listeners.click({target:el('access-pause')});assert(speechSynthesis.paused);assert.equal(el('access-pause').textContent,'Fortsätt');
panel.listeners.click({target:el('access-pause')});assert(!speechSynthesis.paused);
spoken[0].onend();assert.equal(el('access-status').textContent,'Uppläsningen är klar.');
el('detailtitle').textContent='Rubrik';el('detailbody').innerText='Text';
el('detailread').listeners.click();assert.equal(spoken.at(-1).text,'Rubrik. Text');
el('detailread').listeners.click();assert.equal(el('detail-read-status').textContent,'Uppläsningen har stoppats.');
root.lang='en';changeLang();assert.equal(el('access-toggle').textContent,'Reading and display support');assert(panel.markup.includes('Read this page'));
root.lang='de';changeLang();assert.equal(el('access-toggle').textContent,'Lese- und Darstellungshilfe');panel.listeners.click({target:el('access-read')});assert(el('access-status').textContent.startsWith('Keine lokale deutsche'));assert.equal(spoken.length,2);
panel.listeners.click({target:el('access-reset')});assert(!('data-reading-size' in root.attrs));assert(!('data-reading-contrast' in root.attrs));assert(!('data-reading-spacing' in root.attrs));assert(!('data-reading-links' in root.attrs));assert.equal(localStorage.value.size,100);
docListeners.keydown({key:'Escape',preventDefault(){}});assert(panel.hidden);assert.equal(el('access-toggle').attrs['aria-expanded'],'false');assert(el('access-toggle').focused);
console.log('OK: display preferences, local voice selection (mock), read/pause/resume/stop, article reading, language switching, unavailable voice, reset and Escape.');
