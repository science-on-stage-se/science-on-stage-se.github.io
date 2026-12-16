/* Local reading and display support; no external script, service or telemetry. */
(() => {
  'use strict';
  const root=document.documentElement;
  const $=id=>document.getElementById(id);
  const container=$('access-tools'),panel=$('access-panel'),toggle=$('access-toggle');
  const detailButton=$('detailread'),detailStatus=$('detail-read-status'),detail=$('detaildialog');
  if(!container||!panel||!toggle) return;
  const copy={
    sv:{title:'Läs- och visningsstöd',open:'Läs- och visningsstöd',close:'Stäng',size:'Textstorlek',spacing:'Ökat radavstånd',contrast:'Hög kontrast',links:'Tydliga understrukna länkar',audio:'Uppläsning',read:'Läs upp sidan',pause:'Pausa',resume:'Fortsätt',stop:'Stoppa',reset:'Återställ',note:'Uppläsning använder en lokal röst i din webbläsare eller enhet. Den ersätter inte en skärmläsare.',notSupported:'Den här webbläsaren saknar stöd för uppläsning.',noVoice:'Ingen lokal svensk röst finns tillgänglig. Lägg till en svensk talsyntesröst i enhetens inställningar eller använd din skärmläsare.',reading:'Läser upp texten.',paused:'Uppläsningen är pausad.',stopped:'Uppläsningen har stoppats.',done:'Uppläsningen är klar.',error:'Det gick inte att läsa upp texten. Prova en annan webbläsare eller en lokal skärmläsare.',detailRead:'Läs upp artikeln',detailStop:'Stoppa uppläsningen'},
    en:{title:'Reading and display support',open:'Reading and display support',close:'Close',size:'Text size',spacing:'More line spacing',contrast:'High contrast',links:'Clearly underlined links',audio:'Read aloud',read:'Read this page',pause:'Pause',resume:'Resume',stop:'Stop',reset:'Reset',note:'Reading aloud uses a local voice on your browser or device. It is not a replacement for a screen reader.',notSupported:'This browser does not support speech synthesis.',noVoice:'No local English voice is available. Add an English speech voice in your device settings or use your screen reader.',reading:'Reading the text aloud.',paused:'Reading is paused.',stopped:'Reading stopped.',done:'Reading complete.',error:'Unable to read the text aloud. Try another browser or a local screen reader.',detailRead:'Read article aloud',detailStop:'Stop reading'},
    de:{title:'Lese- und Darstellungshilfe',open:'Lese- und Darstellungshilfe',close:'Schließen',size:'Textgröße',spacing:'Größerer Zeilenabstand',contrast:'Hoher Kontrast',links:'Links deutlich unterstreichen',audio:'Vorlesen',read:'Seite vorlesen',pause:'Pause',resume:'Fortsetzen',stop:'Stopp',reset:'Zurücksetzen',note:'Die Vorlesefunktion nutzt eine lokale Stimme Ihres Browsers oder Geräts. Sie ersetzt keinen Screenreader.',notSupported:'Dieser Browser unterstützt keine Sprachausgabe.',noVoice:'Keine lokale deutsche Stimme verfügbar. Fügen Sie in den Geräteeinstellungen eine deutsche Stimme hinzu oder verwenden Sie Ihren Screenreader.',reading:'Der Text wird vorgelesen.',paused:'Vorlesen pausiert.',stopped:'Vorlesen beendet.',done:'Vorlesen abgeschlossen.',error:'Vorlesen fehlgeschlagen. Versuchen Sie einen anderen Browser oder einen lokalen Screenreader.',detailRead:'Artikel vorlesen',detailStop:'Vorlesen beenden'}
  };
  const locale=()=>copy[root.lang]||copy.sv;
  let preferences={size:100,spacing:false,contrast:false,links:false};
  try {
    const saved=JSON.parse(localStorage.getItem('sons-access-025')||'null');
    if(saved&&[100,115,130,150].includes(saved.size)) preferences={size:saved.size,spacing:!!saved.spacing,contrast:!!saved.contrast,links:!!saved.links};
  } catch (_) {}
  function apply(save=true) {
    if(preferences.size===100){root.removeAttribute('data-reading-size');root.style.removeProperty('--read-scale');}
    else {root.setAttribute('data-reading-size',String(preferences.size));root.style.setProperty('--read-scale',String(preferences.size/100));}
    for(const key of ['spacing','contrast','links'])root.toggleAttribute('data-reading-'+key,preferences[key]);
    if(save)try{localStorage.setItem('sons-access-025',JSON.stringify(preferences));}catch(_){}
    panel.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.size)===preferences.size)));
    panel.querySelectorAll('[data-visual]').forEach(box=>box.checked=preferences[box.dataset.visual]);
  }
  const engine=typeof window.speechSynthesis!=='undefined'&&typeof window.SpeechSynthesisUtterance==='function'?window.speechSynthesis:null;
  let phase='idle',context='page',sequence=0,utterance=null;
  const statusKey={idle:'',speaking:'reading',paused:'paused'};
  function status(key){
    const target=context==='detail'?detailStatus:$('access-status');
    if(target)target.textContent=key?locale()[key]:'';
  }
  function sync(){
    const t=locale(), p=$('access-pause'),s=$('access-stop');
    if(p){p.disabled=!engine||phase==='idle'||context!=='page';p.textContent=phase==='paused'?t.resume:t.pause;}
    if(s)s.disabled=!engine||phase==='idle'||context!=='page';
    if(detailButton)detailButton.textContent=phase!=='idle'&&context==='detail'?t.detailStop:t.detailRead;
  }
  function stop(report=false){
    sequence++; if(engine)engine.cancel(); utterance=null;phase='idle';status(report?'stopped':'');sync();
  }
  // Restrict speech to locally installed voices, rather than a cloud service.
  function findVoice(){
    if(!engine)return null;
    const prefix=(root.lang||'sv').split('-')[0];
    const available=engine.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().split(/[-_]/)[0]===prefix);
    return available.find(v=>v.default)||available[0]||null;
  }
  function chunks(text){
    const words=text.replace(/\s+/g,' ').trim().split(' '),out=[];
    let part='';
    for(const word of words){
      if(part.length+word.length>200&&part){out.push(part);part='';}
      part+=(part?' ':'')+word;
    }
    if(part)out.push(part);
    return out;
  }
  function read(which){
    stop();context=which;
    if(!engine){status('notSupported');return;}
    const voice=findVoice();
    if(!voice){status('noVoice');return;}
    const source=which==='detail'?$('detailbody'):$('main');
    const heading=which==='detail'?$('detailtitle').textContent+'. ':'';
    const queue=chunks(heading+(source?.innerText||''));
    if(!queue.length)return;
    const key=++sequence;
    phase='speaking';status('reading');sync();
    let index=0;
    function next(){
      if(key!==sequence)return;
      if(index===queue.length){phase='idle';utterance=null;status('done');sync();return;}
      utterance=new window.SpeechSynthesisUtterance(queue[index++]);
      utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=0.95;
      utterance.onend=()=>{if(key===sequence)next();};
      utterance.onerror=()=>{if(key===sequence){phase='idle';utterance=null;status('error');sync();}};
      engine.speak(utterance);
    }
    next();
  }
  function build(){
    const t=locale();
    toggle.textContent=t.open;
    panel.innerHTML=`<div class="access-panel-head"><h2 id="access-heading">${t.title}</h2><button id="access-close" type="button">${t.close}</button></div>
      <fieldset><legend>${t.size}</legend><div class="access-size">${[100,115,130,150].map(n=>`<button type="button" data-size="${n}" aria-pressed="false">${n} %</button>`).join('')}</div></fieldset>
      <fieldset><label><input type="checkbox" data-visual="spacing">${t.spacing}</label><label><input type="checkbox" data-visual="contrast">${t.contrast}</label><label><input type="checkbox" data-visual="links">${t.links}</label></fieldset>
      <fieldset><legend>${t.audio}</legend><div class="access-audio"><button id="access-read" type="button" ${engine?'':'disabled'}>${t.read}</button><button id="access-pause" type="button" disabled>${t.pause}</button><button id="access-stop" type="button" disabled>${t.stop}</button></div>
      <p>${t.note}</p><p id="access-status" class="access-status" role="status">${engine?'':t.notSupported}</p></fieldset>
      <div class="access-muted"><button id="access-reset" type="button">${t.reset}</button></div>`;
    apply(false);sync();
  }
  function setOpen(open,focus=true){
    panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));
    if(focus)(open?$('access-close'):toggle)?.focus();
  }
  build();container.hidden=false;
  if(detailButton)detailButton.hidden=!engine;
  toggle.addEventListener('click',()=>setOpen(panel.hidden));
  panel.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(button.dataset.size){preferences.size=Number(button.dataset.size);apply();return;}
    switch(button.id){
      case 'access-close':setOpen(false);break;
      case 'access-reset':preferences={size:100,spacing:false,contrast:false,links:false};apply();stop();break;
      case 'access-read':read('page');break;
      case 'access-stop':stop(true);break;
      case 'access-pause':
        if(!engine||context!=='page')break;
        if(phase==='speaking'){engine.pause();phase='paused';status('paused');sync();}
        else if(phase==='paused'){engine.resume();phase='speaking';status('reading');sync();}
        break;
    }
  });
  panel.addEventListener('change',event=>{
    const k=event.target.dataset.visual;
    if(['spacing','contrast','links'].includes(k)){preferences[k]=event.target.checked;apply();}
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!panel.hidden&&!detail?.open){event.preventDefault();setOpen(false);}
  });
  detailButton?.addEventListener('click',()=>{if(phase!=='idle'&&context==='detail')stop(true);else read('detail');});
  detail?.addEventListener('close',()=>{if(context==='detail')stop();});
  window.addEventListener('hashchange',()=>{stop();setOpen(false,false);});
  new MutationObserver(()=>{stop();build();}).observe(root,{attributes:true,attributeFilter:['lang']});
})();
