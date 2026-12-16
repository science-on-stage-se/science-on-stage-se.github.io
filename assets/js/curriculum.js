/* Editorial search guide: Swedish curriculum themes -> Science on Stage Europe live search.
   These are search suggestions, not certified curriculum mappings. No external requests before a click. */
(function(root){
'use strict';
const BASE='https://www.science-on-stage.eu/teachingmaterials';
const SK='https://www.skolverket.se/undervisning/grundskolan/laroplan-lgr22-for-grundskolan-samt-for-forskoleklassen-och-fritidshemmet/curriculums/LGR22';
const GY='https://www.skolverket.se/undervisning/gymnasieskolan/program-och-amnen-i-gymnasieskolan';
const PRE='https://www.skolverket.se/undervisning/forskolan/guide-till-andringar-i-forskolans-laroplan';
const subjects={
 no:['Naturorientering (NO)','Integrated science','Naturwissenschaften',[], 'GRGRBIO01'],
 bio:['Biologi','Biology','Biologie',['1'],'GRGRBIO01'],
 phys:['Fysik','Physics','Physik',['10'],'GRGRFYS01'],
 chem:['Kemi','Chemistry','Chemie',['2'],'GRGRKEM01'],
 maths:['Matematik','Mathematics','Mathematik',['7'],'GRGRMAT01'],
 tech:['Teknik','Technology','Technik',['11','6','239'],'GRGRTEK01'],
 nat:['Naturkunskap','Natural sciences','Naturkunde',[],null],
 prog:['Programmering','Programming','Programmierung',['6'],null]
};
const stages={
 pre:['Förskola','Preschool','Vorschule','',PRE,'Lpfö 18 (rev. 2025)',['no','maths','tech']],
 f:['Förskoleklass','Preschool class','Vorschulklasse','18',SK,'Lgr22',['no','maths','tech']],
 l:['Årskurs 1–3','Years 1–3','Klassen 1–3','18',SK,'Lgr22',['no','maths','tech']],
 m:['Årskurs 4–6','Years 4–6','Klassen 4–6','18',SK,'Lgr22',['bio','phys','chem','maths','tech']],
 h:['Årskurs 7–9','Years 7–9','Klassen 7–9','19',SK,'Lgr22',['bio','phys','chem','maths','tech']],
 g:['Gymnasiet','Upper secondary','Sekundarstufe II','19',GY,'Gy25 / Gy11',['bio','phys','chem','maths','tech','nat','prog']]
};
// Topics are paraphrased, grouped teaching themes. English terms are separate alternatives, not an AND query.
const raw=`
pre,f,l|no|Djur, växter och natur|Animals, plants and nature|Tiere, Pflanzen und Natur|plants;animals;nature
pre,f,l|no|Vatten, luft och enkla fenomen|Water, air and simple phenomena|Wasser, Luft und einfache Phänomene|water;air;experiments
pre,f,l|no|Ljus, ljud och rörelse|Light, sound and motion|Licht, Schall und Bewegung|light;sound;motion
pre,f,l|no|Hållbarhet och närmiljö|Sustainability and local environment|Nachhaltigkeit und Umwelt|sustainability;recycling;environment
f,l|no|Kroppen och sinnena|The body and senses|Körper und Sinne|human body;senses;health
l|no|Solsystemet och årstider|Solar system and seasons|Sonnensystem und Jahreszeiten|solar system;astronomy;seasons
l|no|Material, blandningar och lösningar|Materials, mixtures and solutions|Materialien, Gemische und Lösungen|materials;mixtures;water
pre,f,l|maths|Tal, antal och mönster|Numbers, quantities and patterns|Zahlen, Mengen und Muster|numbers;patterns;counting
pre,f,l|maths|Form, rum och symmetri|Shapes, space and symmetry|Formen, Raum und Symmetrie|geometry;symmetry;shapes
pre,f,l|maths|Mäta, jämföra och sortera|Measure, compare and sort|Messen, Vergleichen und Sortieren|measurement;sorting;data
l|maths|Stegvisa instruktioner och programmering|Step-by-step instructions and coding|Schrittweise Anleitungen und Programmieren|coding;algorithms;unplugged
l|maths|Räknesätt, bråk och problemlösning|Arithmetic, fractions and problem-solving|Rechnen, Brüche und Problemlösen|fractions;arithmetic;problem solving
pre,f,l|tech|Bygga och konstruera|Building and designing|Bauen und Konstruieren|construction;engineering;materials
f,l|tech|Enkla mekanismer i vardagen|Everyday mechanisms|Alltagsmechanismen|mechanics;levers;machines
l|tech|Datorer och programmerade föremål|Computers and programmed objects|Computer und programmierte Gegenstände|coding;robot;computer
m,h|bio|Ekosystem och biologisk mångfald|Ecosystems and biodiversity|Ökosysteme und Biodiversität|ecosystem;biodiversity;ecology
m,h|bio|Fotosyntes, cellandning och kretslopp|Photosynthesis, respiration and cycles|Fotosynthese, Zellatmung und Kreisläufe|photosynthesis;respiration;carbon cycle
m,h|bio|Kroppen och hälsa|Human body and health|Menschlicher Körper und Gesundheit|human body;health;heart
m,h|bio|Evolution och anpassning|Evolution and adaptation|Evolution und Anpassung|evolution;adaptation;natural selection
h|bio|Celler, arv och genetik|Cells, inheritance and genetics|Zellen, Vererbung und Genetik|DNA;genetics;cells
h|bio|Mikroorganismer och infektioner|Microorganisms and infections|Mikroorganismen und Infektionen|microorganisms;bacteria;microbiology
m,h|phys|Elektricitet och kretsar|Electricity and circuits|Elektrizität und Schaltkreise|electricity;circuits;electromagnetism
m,h|phys|Kraft, rörelse och enkla mätningar|Forces, motion and measurement|Kräfte, Bewegung und Messungen|mechanics;force;motion
m,h|phys|Ljus, ljud och reflektion|Light, sound and reflection|Licht, Schall und Reflexion|light;optics;sound
m,h|phys|Energi och värme|Energy and heat|Energie und Wärme|energy;heat;insulation
m,h|phys|Astronomi och rymden|Astronomy and space|Astronomie und Weltraum|astronomy;solar system;space
h|phys|Densitet, tryck och fasövergångar|Density, pressure and phase changes|Dichte, Druck und Phasenübergänge|density;pressure;states of matter
h|phys|Klimat och strålningsbalans|Climate and radiation balance|Klima und Strahlungsbilanz|climate;greenhouse effect;radiation
m,h|chem|Vatten, blandningar och separation|Water, mixtures and separation|Wasser, Gemische und Trennung|water;mixtures;separation
m,h|chem|Vardagskemi och material|Everyday chemistry and materials|Alltagschemie und Materialien|household;materials;chemistry
m,h|chem|Kemiska reaktioner|Chemical reactions|Chemische Reaktionen|chemical reaction;reaction;combustion
m,h|chem|Partiklar och materiens egenskaper|Particles and matter|Teilchen und Materie|particles;matter;atoms
h|chem|Syror, baser och pH|Acids, bases and pH|Säuren, Basen und pH|pH;acid;indicator
h|chem|Kol, organiska ämnen och kretslopp|Carbon, organic substances and cycles|Kohlenstoff, organische Stoffe und Kreisläufe|carbon;organic chemistry;carbon cycle
h|chem|Miljö, resurser och kemikalier|Environment, resources and chemicals|Umwelt, Ressourcen und Chemikalien|sustainability;recycling;pollution
m,h|maths|Tal, bråk och procent|Numbers, fractions and percentages|Zahlen, Brüche und Prozente|fractions;numbers;percentage
m,h|maths|Geometri, area, volym och skala|Geometry, area, volume and scale|Geometrie, Fläche, Volumen und Maßstab|geometry;volume;symmetry
m,h|maths|Mönster, algebra och ekvationer|Patterns, algebra and equations|Muster, Algebra und Gleichungen|algebra;patterns;equations
m,h|maths|Sannolikhet, statistik och data|Probability, statistics and data|Wahrscheinlichkeit, Statistik und Daten|statistics;probability;data
m,h|maths|Programmering och problemlösning|Coding and problem-solving|Programmieren und Problemlösen|coding;algorithms;problem solving
m,h|maths|Samband och förändring|Relationships and change|Zusammenhänge und Veränderung|proportion;functions;modelling
m,h|tech|Mekanismer, hållfasthet och konstruktion|Mechanisms, strength and construction|Mechanismen, Festigkeit und Konstruktion|engineering;construction;mechanics
m,h|tech|Elektriska och tekniska system|Electrical and technological systems|Elektrische und technische Systeme|electricity;circuits;systems
m,h|tech|Programmering, styrning och robotik|Coding, control and robotics|Programmieren, Steuerung und Robotik|robot;coding;microcontroller
m,h|tech|Design, material och återbruk|Design, materials and reuse|Design, Materialien und Wiederverwendung|materials;recycling;design
h|tech|Teknik, samhälle och hållbar utveckling|Technology, society and sustainability|Technik, Gesellschaft und Nachhaltigkeit|sustainability;energy;engineering
m,h|bio,phys,chem|Systematiska undersökningar och modeller|Scientific investigations and models|Naturwissenschaftliche Untersuchungen und Modelle|experiments;inquiry;modelling
g|bio|Celler, biomolekyler och metabolism|Cells, biomolecules and metabolism|Zellen, Biomoleküle und Stoffwechsel|cells;protein;photosynthesis
g|bio|Genetik, evolution och bioteknik|Genetics, evolution and biotechnology|Genetik, Evolution und Biotechnologie|DNA;genetics;biotechnology
g|bio|Ekologi, mångfald och hållbarhet|Ecology, diversity and sustainability|Ökologie, Vielfalt und Nachhaltigkeit|ecology;biodiversity;ecosystem
g|bio|Fysiologi och mikrobiologi|Physiology and microbiology|Physiologie und Mikrobiologie|human body;microbiology;physiology
g|phys|Mekanik, rörelse och energi|Mechanics, motion and energy|Mechanik, Bewegung und Energie|mechanics;motion;energy
g|phys|Elektriska och magnetiska fält|Electric and magnetic fields|Elektrische und magnetische Felder|electricity;magnetism;electromagnetism
g|phys|Vågor, optik och akustik|Waves, optics and acoustics|Wellen, Optik und Akustik|waves;optics;sound
g|phys|Termodynamik och klimat|Thermodynamics and climate|Thermodynamik und Klima|heat;thermodynamics;climate
g|phys|Modern fysik och kvantfysik|Modern physics and quantum physics|Moderne Physik und Quantenphysik|quantum;atomic physics;radiation
g|chem|Atomstruktur, bindningar och material|Atomic structure, bonding and materials|Atomstruktur, Bindungen und Materialien|chemical bonds;atoms;materials
g|chem|Kemiska reaktioner, energi och jämvikt|Reactions, energy and equilibrium|Reaktionen, Energie und Gleichgewicht|chemical reaction;equilibrium;energy
g|chem|Syror, baser och kemisk analys|Acids, bases and chemical analysis|Säuren, Basen und chemische Analyse|pH;acid;titration
g|chem|Organisk kemi och biokemi|Organic chemistry and biochemistry|Organische Chemie und Biochemie|organic chemistry;protein;biochemistry
g|chem|Redox och elektrokemi|Redox and electrochemistry|Redox und Elektrochemie|electrochemistry;battery;redox
g|maths|Algebra, funktioner och modellering|Algebra, functions and modelling|Algebra, Funktionen und Modellierung|functions;algebra;modelling
g|maths|Geometri och trigonometri|Geometry and trigonometry|Geometrie und Trigonometrie|geometry;trigonometry;vectors
g|maths|Statistik och sannolikhet|Statistics and probability|Statistik und Wahrscheinlichkeit|statistics;probability;data
g|maths|Förändring, derivata och integraler|Change, derivatives and integrals|Veränderung, Ableitungen und Integrale|calculus;derivative;functions
g|tech|Teknisk utveckling, design och konstruktion|Engineering design and development|Technische Entwicklung, Design und Konstruktion|engineering;design;construction
g|tech|Material, energi och hållbarhet|Materials, energy and sustainability|Materialien, Energie und Nachhaltigkeit|materials;energy;sustainability
g|tech,prog|Programmering och automatisering|Coding and automation|Programmieren und Automatisieren|coding;robot;algorithm
g|prog|AI, data och maskininlärning|AI, data and machine learning|KI, Daten und maschinelles Lernen|artificial intelligence;machine learning;data
g|nat|Ekosystem, klimat och hållbar utveckling|Ecosystems, climate and sustainability|Ökosysteme, Klima und Nachhaltigkeit|sustainability;climate;ecosystem
g|nat|Hälsa, kroppen och bioteknik|Health, the body and biotechnology|Gesundheit, Körper und Biotechnologie|health;human body;DNA
g|nat|Energi, resurser och vardagskemi|Energy, resources and everyday chemistry|Energie, Ressourcen und Alltagschemie|energy;recycling;chemistry
g|bio,phys,chem,nat|Experiment, analys och modeller|Experiments, analysis and models|Experimente, Analyse und Modelle|experiments;inquiry;modelling
`;
const topics=raw.trim().split('\n').map((line,i)=>{const [grades,subs,sv,en,de,words]=line.split('|');return {id:String(i),grades:grades.split(','),subs:subs.split(','),labels:[sv,en,de],terms:words.split(';')};});
const translations={
 sv:{title:'Hitta material utifrån läroplanen',intro:'Vad arbetar ni med i klassrummet? Välj stadium, ämne och arbetsområde så hjälper vi dig att hitta idéer i SonS Europes materialdatabas.',stage:'Stadium',subject:'Ämne / område',topic:'Arbetsområde',language:'Materialets språk',all:'Alla',choose:'Välj stadium',anysubject:'Alla ämnen',anytopic:'Alla arbetsområden',keyword:'Sökord på engelska (kan ändras)',placeholder:'Exempel: electricity, photosynthesis',alternatives:'Prova även:',search:'Sök hos Science on Stage Europe',broad:'Sök utan ämnes- och stadiefilter',catalog:'Hela materialdatabasen',curriculum:'Styrdokument hos Skolverket',note:'Arbetsområdena är ett urval av teman från svenska styrdokument. SonS Europe använder grövre stadieindelningar. Bedöm därför själv materialets nivå och koppling till det centrala innehållet eller förskolans mål. Sökningen visar aktuella träffar på SonS Europes webbplats i en ny flik.',noage:'Sökningen för förskolan omfattar material från alla stadier.',lang:['Alla språk','Svenska','Engelska','Tyska'],terms:'Förslag på sökord',reset:'Rensa'},
 en:{title:'Find resources by Swedish curriculum',intro:'What are you teaching? Choose a stage, subject and topic to find ideas in the Science on Stage Europe catalogue.',stage:'School stage',subject:'Subject / area',topic:'Topic',language:'Resource language',all:'All',choose:'Choose stage',anysubject:'All subjects',anytopic:'All topics',keyword:'English search term (editable)',placeholder:'E.g. electricity, photosynthesis',alternatives:'Also try:',search:'Search Science on Stage Europe',broad:'Search without subject or stage filters',catalog:'Full teaching catalogue',curriculum:'Curricula at the Swedish National Agency for Education',note:'Topics are selected themes from Swedish curricula. Science on Stage Europe uses broader age categories; check suitability and alignment with the curriculum or preschool goals yourself. Current results open on the European website in a new tab.',noage:'Preschool searches include resources for all stages.',lang:['All languages','Swedish','English','German'],terms:'Suggested search terms',reset:'Clear'},
 de:{title:'Material nach schwedischem Lehrplan finden',intro:'Was steht im Unterricht an? Wählen Sie Schulstufe, Fach und Thema, um Ideen in der Materialdatenbank von Science on Stage Europe zu finden.',stage:'Schulstufe',subject:'Fach / Bereich',topic:'Thema',language:'Materialsprache',all:'Alle',choose:'Schulstufe wählen',anysubject:'Alle Fächer',anytopic:'Alle Themen',keyword:'Englischer Suchbegriff (änderbar)',placeholder:'Z. B. electricity, photosynthesis',alternatives:'Auch möglich:',search:'Bei Science on Stage Europe suchen',broad:'Ohne Fach- und Stufenfilter suchen',catalog:'Gesamte Materialdatenbank',curriculum:'Schwedische Lehrpläne bei Skolverket',note:'Die Themen sind eine Auswahl aus schwedischen Lehrplänen. Science on Stage Europe verwendet gröbere Alterskategorien. Prüfen Sie bitte die Eignung und den Bezug zum Lehrplan bzw. zu den Vorschulzielen. Die aktuellen Ergebnisse öffnen sich auf der europäischen Website in einem neuen Tab.',noage:'Bei der Vorschule werden Materialien aller Stufen durchsucht.',lang:['Alle Sprachen','Schwedisch','Englisch','Deutsch'],terms:'Vorgeschlagene Suchbegriffe',reset:'Zurücksetzen'}
};
const languages=['','180','168','165'];
const state={stage:'',subject:'',topic:'',keyword:'',language:''};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function matchingTopics(stage,subject){return topics.filter(t=>(!stage||t.grades.includes(stage))&&(!subject||t.subs.includes(subject)));}
function searchURL(s,broad=false){const q=new URLSearchParams();const level=stages[s.stage]?.[3];if(!broad&&level)q.set('education_level',level);if(!broad&&subjects[s.subject])for(const id of subjects[s.subject][3])q.append('school_subject[]',id);if(s.keyword.trim())q.set('materialfilter_search_string',s.keyword.trim());if(languages.includes(s.language)&&s.language)q.append('language[]',s.language);return BASE+(q.size?'?'+q:'');}
function curriculumURL(s){if(!s.stage)return SK;if(['pre','f','g'].includes(s.stage))return stages[s.stage][4];const subject=subjects[s.subject]?.[4];return subject?SK+'/'+subject:SK;}
function html(lang){const x=translations[lang]||translations.sv;return `<section class="resource-search curriculum-search" aria-labelledby="curriculum-heading"><div class="curriculum-intro"><h2 id="curriculum-heading">${x.title}</h2><p>${x.intro}</p></div><form id="curriculum-form" class="curriculum-form"><div class="curriculum-fields"><label for="curriculum-stage">${x.stage}<select id="curriculum-stage" name="stage"></select></label><label for="curriculum-subject">${x.subject}<select id="curriculum-subject" name="subject"></select></label><label for="curriculum-topic">${x.topic}<select id="curriculum-topic" name="topic"></select></label><label for="curriculum-language">${x.language}<select id="curriculum-language" name="language"></select></label></div><div class="curriculum-keyword"><label for="curriculum-keyword">${x.keyword}<input type="search" id="curriculum-keyword" name="keyword" placeholder="${x.placeholder}" maxlength="100" lang="en" autocomplete="off"></label><a id="curriculum-submit" class="btn" href="${BASE}" target="_blank" rel="noopener noreferrer" aria-describedby="external-tab-note">${x.search} ↗</a></div><div id="curriculum-alternatives" class="curriculum-terms" hidden aria-label="${x.terms}"></div><div class="curriculum-links"><a id="curriculum-broad" href="${BASE}" target="_blank" rel="noopener noreferrer" aria-describedby="external-tab-note">${x.broad} ↗</a><a href="${BASE}" target="_blank" rel="noopener noreferrer" aria-describedby="external-tab-note">${x.catalog} ↗</a><button type="button" class="curriculum-reset" id="curriculum-reset">${x.reset}</button></div><p class="curriculum-note">${x.note} <span id="curriculum-age-note"></span> <a id="curriculum-source" href="${SK}" target="_blank" rel="noopener noreferrer" aria-describedby="external-tab-note">${x.curriculum} ↗</a></p></form></section>`;}
function mount(lang){const f=document.getElementById('curriculum-form');if(!f||!f.querySelector)return;const x=translations[lang]||translations.sv;const ix={sv:0,en:1,de:2}[lang]??0;const get=id=>f.querySelector('#curriculum-'+id);const el={stage:get('stage'),subject:get('subject'),topic:get('topic'),language:get('language'),keyword:get('keyword'),alternatives:get('alternatives'),submit:get('submit'),broad:get('broad'),source:get('source'),age:get('age-note'),reset:get('reset')};
 const fill=(field,items,value)=>{field.innerHTML=items.map(([v,label])=>`<option value="${esc(v)}">${esc(label)}</option>`).join('');field.value=value;};
 function refreshSubjects(){let keys=stages[state.stage]?.[6]||Object.keys(subjects);if(!keys.includes(state.subject))state.subject='';fill(el.subject,[['',x.anysubject],...keys.map(k=>[k,subjects[k][ix]])],state.subject);}
 function refreshTopics(){let ts=matchingTopics(state.stage,state.subject);if(!ts.some(t=>t.id===state.topic)){state.topic='';}fill(el.topic,[['',x.anytopic],...ts.map(t=>[t.id,t.labels[ix]])],state.topic);}
 function update(){el.submit.href=searchURL(state);el.broad.href=searchURL(state,true);el.source.href=curriculumURL(state);el.source.textContent=x.curriculum+(stages[state.stage]?' · '+stages[state.stage][5]:'')+' ↗';el.age.textContent=state.stage==='pre'?x.noage:'';const topic=topics.find(t=>t.id===state.topic);const altern=topic?.terms.filter(t=>t!==state.keyword)||[];el.alternatives.hidden=!altern.length;el.alternatives.replaceChildren();if(altern.length){const span=document.createElement('span');span.textContent=x.alternatives;el.alternatives.append(span);for(const term of altern){const b=document.createElement('button');b.type='button';b.lang='en';b.textContent=term;b.addEventListener('click',()=>{el.keyword.value=state.keyword=term;update();el.keyword.focus();});el.alternatives.append(b);}}}
 function reset(){Object.assign(state,{stage:'',subject:'',topic:'',keyword:'',language:''});el.stage.value='';el.language.value='';el.keyword.value='';refreshSubjects();refreshTopics();update();}
 fill(el.stage,[['',x.all],...Object.entries(stages).map(([k,s])=>[k,s[ix]])],state.stage);fill(el.language,languages.map((v,i)=>[v,x.lang[i]]),state.language);refreshSubjects();refreshTopics();el.keyword.value=state.keyword;update();
 el.stage.addEventListener('change',()=>{state.stage=el.stage.value;state.topic='';state.keyword='';el.keyword.value='';refreshSubjects();refreshTopics();update();});
 el.subject.addEventListener('change',()=>{state.subject=el.subject.value;state.topic='';state.keyword='';el.keyword.value='';refreshTopics();update();});
 el.topic.addEventListener('change',()=>{state.topic=el.topic.value;state.keyword=topics.find(t=>t.id===state.topic)?.terms[0]||'';el.keyword.value=state.keyword;update();});
 el.language.addEventListener('change',()=>{state.language=el.language.value;update();});el.keyword.addEventListener('input',()=>{state.keyword=el.keyword.value;update();});el.reset.addEventListener('click',()=>{reset();el.stage.focus();});f.addEventListener('submit',e=>{e.preventDefault();el.submit.click();});
}
const api={html,mount,matchingTopics,searchURL,curriculumURL,topics,stages,subjects};root.CurriculumSearch=api;if(typeof module==='object')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
