// Test par „odpowiedzi w quizie → nagłówek i zdanie na ekranie kontaktu” (docs/kontakt-zdania.md).
// Uruchomienie: python3 -m http.server 8765 (w katalogu strony), potem: node tests/kontakt-zdania.test.js [adres]
// Wymaga Playwright (npm i playwright).
const {chromium}=require('playwright');
const U=process.argv[2]||'http://localhost:8765/';
const W='Witold';
const T={b:W+' oddzwoni w sprawie Twojej budowy',m:W+' oddzwoni w sprawie wymiany pieca',a:W+' oddzwoni w sprawie awarii pieca'};
const S={
 floor:'Omówicie, co przygotować pod pompę i podłogówkę przed wylewkami. Projektu nie musisz teraz wysyłać.',
 proj:W+' podpowie, które części projektu przydadzą się do wyceny. Nie musisz ich teraz wysyłać.',
 ss:'Omówicie, co przygotować pod pompę na kolejnym etapie budowy.',
 wyk:'Omówicie, co jest już gotowe i co trzeba jeszcze uzgodnić przed montażem pompy.',
 ociep:'Porozmawiacie o ociepleniu domu i o tym, co warto sprawdzić przed decyzją o wymianie pieca.',
 grz:W+' wyjaśni, jak ocenimy, czy Twoje obecne grzejniki nadają się do pracy z pompą ciepła.',
 aw:'Omówicie, co można zrobić po awarii i jaki termin wymiany wchodzi w grę.',
 fb:W+' omówi z Tobą kolejne kroki i powie, czego potrzebujemy do wyceny.'};
// steps: lista kliknięć; 'SW' = Chodzi o istniejący dom; 'BACK' = wstecz
const cases=[
 ['budowa + projekt + podłogówka',['projekt','150-200','podlogowka','m1','wielkopolska'],T.b,S.floor],
 ['budowa + SSO + podłogówka i grzejniki',['sso','150-200','oba','m1','wielkopolska'],T.b,S.floor],
 ['budowa + projekt + grzejniki',['projekt','150-200','grzejniki','m1','wielkopolska'],T.b,S.proj],
 ['budowa + SSZ + grzejniki',['ssz','150-200','grzejniki','m1','wielkopolska'],T.b,S.ss],
 ['budowa + SSZ + nie wiem',['ssz','150-200','nie-wiem','m1','wielkopolska'],T.b,S.ss],
 ['budowa + wykończenie + podłogówka (bez „przed wylewkami”)',['wykonczenie','150-200','podlogowka','m1','wielkopolska'],T.b,S.wyk],
 ['wymiana + nieocieplony + grzejniki (tylko ocieplenie)',['SW','modernizacja','gaz','150-200','nieocieplony','grzejniki','asap','wielkopolska'],T.m,S.ociep],
 ['wymiana + częściowo + podłogówka',['SW','modernizacja','gaz','150-200','czesciowo','podlogowka','asap','wielkopolska'],T.m,S.ociep],
 ['wymiana + ocieplony + grzejniki',['SW','modernizacja','gaz','150-200','ocieplony','grzejniki','asap','wielkopolska'],T.m,S.grz],
 ['wymiana + ocieplony + podłogówka (brak reguły)',['SW','modernizacja','gaz','150-200','ocieplony','podlogowka','asap','wielkopolska'],T.m,S.fb],
 ['wymiana + nie wiem + nie wiem',['SW','modernizacja','gaz','150-200','nie-wiem','nie-wiem','asap','wielkopolska'],T.m,S.fb],
 ['budowa + projekt + nie wiem (ogólne dla projektu)',['projekt','150-200','nie-wiem','m1','wielkopolska'],T.b,S.proj],
 ['budowa + SSO + nie wiem (ogólne dla SSO)',['sso','150-200','nie-wiem','m1','wielkopolska'],T.b,S.ss],
 ['budowa + wykończenie + podłogówka i grzejniki',['wykonczenie','150-200','oba','m1','wielkopolska'],T.b,S.wyk],
 ['wymiana + częściowo + grzejniki (ocieplenie wygrywa)',['SW','modernizacja','gaz','150-200','czesciowo','grzejniki','asap','wielkopolska'],T.m,S.ociep],
 ['wymiana + ocieplony + podłogówka i grzejniki',['SW','modernizacja','gaz','150-200','ocieplony','oba','asap','wielkopolska'],T.m,S.grz],
 ['wymiana + ocieplony + nie wiem (ogólne)',['SW','modernizacja','gaz','150-200','ocieplony','nie-wiem','asap','wielkopolska'],T.m,S.fb],
 ['awaria',['SW','awaria','gaz','150-200','inne'],T.a,S.aw],
 // budowa -> wstecz do początku -> awaria: bez budowy i projektu
 ['budowa → wstecz → istniejący dom → awaria',['projekt','150-200','podlogowka','m1','BACK','BACK','BACK','BACK','SW','awaria','gaz','150-200','inne'],T.a,S.aw],
 // budowa (podłogówka) → wstecz → zmiana etapu na wykończenie
 ['budowa podłogówka → wstecz → wykończenie',['sso','150-200','podlogowka','m1','wielkopolska','BACK','BACK','BACK','BACK','BACK','wykonczenie','150-200','podlogowka','m1','wielkopolska'],T.b,S.wyk],
];
(async()=>{const b=await chromium.launch();const errs=[];let fail=0;
for(const [name,steps,t,line] of cases){
 const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.goto(U,{waitUntil:'networkidle'});
 for(const s of steps){ if(s==='SW') await p.click('[data-unpreset]'); else if(s==='BACK') await p.click('[data-back]'); else await p.click(`[data-opt="${s}"]`); await p.waitForTimeout(180);}
 const got=await p.evaluate(()=>({t:document.querySelector('.quiz__title').textContent,h:(document.querySelector('.quiz__hint')||{}).textContent||'',
   prev:!!document.querySelector('.preview'),help:[...document.querySelectorAll('.field__help')].map(x=>x.textContent),fields:[...document.querySelectorAll('form.contact input:not([type=checkbox])')].map(x=>x.name).join(','),
   btn:document.querySelector('[data-submit]').textContent,call:!!document.querySelector('.quiz__call'),order:[...document.querySelectorAll('form.contact > *')].map(x=>x.className.split(' ')[0]).join('>')}));
 const ok=got.t===t&&got.h===line&&!got.prev&&got.help.length===0&&got.fields==='name,phone,email'&&got.btn==='Proszę o telefon';
 if(!ok) fail++;
 console.log((ok?'OK  ':'FAIL')+' '+name+(ok?'':'\n   tytuł: '+got.t+'\n   zdanie: '+got.h+'\n   '+JSON.stringify(got)));
 if(name==='awaria') console.log('     awaria: przycisk Zadzwoń nad formularzem =',got.call);
 if(name.startsWith('budowa → wstecz')){ // wyślij i sprawdź payload bez starych odpowiedzi
  await p.fill('#nd-name','Ola');await p.fill('#nd-phone','600123456');await p.check('#nd-contact_phone');await p.click('[data-submit]');await p.waitForTimeout(600);
  const lead=await p.evaluate(()=>JSON.parse(localStorage.getItem('nd_leads_demo')).pop());
  console.log('     payload answers:',JSON.stringify(lead.answers),'grade',lead.lead_grade);
 }
 await ctx.close();}
console.log(fail?fail+' FAIL':'wszystkie pary OK','ERR',errs);await b.close();process.exit(fail||errs.length?1:0);})();
