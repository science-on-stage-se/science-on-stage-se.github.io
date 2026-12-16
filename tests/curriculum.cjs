const assert=require('node:assert/strict');
const C=require('../assets/js/curriculum.js');
const base={stage:'h',subject:'phys',topic:'',keyword:'electricity',language:'168'};
const url=new URL(C.searchURL(base));
assert.equal(url.hostname,'www.science-on-stage.eu');assert.equal(url.searchParams.get('education_level'),'19');assert.deepEqual(url.searchParams.getAll('school_subject[]'),['10']);assert.equal(url.searchParams.get('materialfilter_search_string'),'electricity');assert.equal(url.searchParams.get('language[]'),'168');
const broad=new URL(C.searchURL(base,true));assert(!broad.searchParams.has('education_level'));assert(!broad.searchParams.has('school_subject[]'));assert.equal(broad.searchParams.get('materialfilter_search_string'),'electricity');assert.equal(broad.searchParams.get('language[]'),'168');
assert(!new URL(C.searchURL({...base,stage:'pre',subject:'no'})).searchParams.has('education_level'));assert(!new URL(C.searchURL({...base,stage:'pre',subject:'no'})).searchParams.has('school_subject[]'));
assert.equal(new URL(C.searchURL({...base,keyword:'a&b <test> ?'})).searchParams.get('materialfilter_search_string'),'a&b <test> ?');
for(const [stage,details] of Object.entries(C.stages))for(const subj of details[6])assert(C.matchingTopics(stage,subj).length,stage+' '+subj);
assert(C.matchingTopics('h','chem').some(t=>t.terms.includes('pH')));assert(C.matchingTopics('g','phys').some(t=>t.terms.includes('quantum')));assert(!C.matchingTopics('pre','maths').some(t=>t.terms.includes('coding')));
assert(C.curriculumURL(base).includes('GRGRFYS01'));assert(C.curriculumURL({...base,stage:'g'}).includes('gymnasieskolan'));
for(const t of C.topics){assert(t.labels.every(Boolean));assert(t.terms.every(Boolean));assert(t.grades.every(g=>C.stages[g]));assert(t.subs.every(s=>C.subjects[s]));}
console.log('OK: '+C.topics.length+' topic groups, all stage/subject combinations, live URLs, broad mode, source URLs and escaping.');
