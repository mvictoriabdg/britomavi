/* Case do Immus: capa + uma página dupla (texto curto + telas que se usam sozinhas). */
(function(){
const T={
 cover:{pt:'Assistente de IA para acolher e apoiar quem está se mudando de país',en:'An AI assistant to welcome and support people moving abroad'},
 chip:{pt:'Northwestern · 2025',en:'Northwestern · 2025'},
 lead:{pt:'Immus é meu projeto de tese de mestrado: um guia com IA para quem está se mudando de país.',en:'Immus is my master’s thesis project: an AI guide for people moving to another country.'},
 compK:{pt:'Componentes',en:'Components'},
 compH:{pt:'Arraste para ver todos',en:'Drag to see them all'},
 probK:{pt:'O problema',en:'The problem'},
 prob:{pt:'Quem se muda não sabe por onde começar. A informação existe, mas está espalhada, e muito do que importa é do dia a dia e ninguém escreve (que documentos o proprietário aceita, se precisa de carro para ir ao mercado). Num momento de tanta incerteza, faz falta um lugar que diga onde procurar e que seja adaptado à realidade de cada pessoa.',en:'People who move abroad don’t know where to start. The information exists, but it’s scattered, and much of what matters is everyday stuff nobody writes down (which documents a landlord accepts, whether you need a car to get groceries). In a moment of so much uncertainty, people need one place that tells them where to look and fits their own reality.'},
 chK:{pt:'O desafio de design',en:'The design challenge'},
 ch:{pt:'Ir além do chat genérico (ChatGPT, Gemini) e usar IA conversacional para criar um ambiente acolhedor. Os personagens e a cor trazem calor a um momento difícil.',en:'Go beyond the generic chat (ChatGPT, Gemini) and use conversational AI to create a welcoming space. The characters and color bring warmth to a hard moment.'},
 sysK:{pt:'Sistema visual',en:'Visual system'},
 sys:{pt:'Uma cor e um mascote por pilar.',en:'One color and one mascot per pillar.'},
 pillars:{pt:[['star','#2B8CFF','Aprender'],['sparkle','#FF3FD3','Explorar'],['sun','#FF8418','Pessoas e o guia'],[null,'#1D1A16','O que você faz ou escolhe']],en:[['star','#2B8CFF','Learning'],['sparkle','#FF3FD3','Exploring'],['sun','#FF8418','People and the guide'],[null,'#1D1A16','What you do or choose']]},
 resK:{pt:'Resultado',en:'Outcome'},
 res:{pt:'Projeto de tese, então o resultado é validação: feedback de usuários.',en:'It’s a thesis project, so the outcome is validation: user feedback.'},
 tags:{pt:['B2C','IA','Mobile'],en:['B2C','AI','Mobile']},
 story:{pt:[["O Immus é um guia baseado em IA. Quem se muda de país não sabe por onde começar a estabelecer a sua vida. A informação existe, mas está espalhada, e muito do que importa são conhecimentos sobre o dia a dia que ninguém documenta, como quais documentos são aceitos para alugar um imóvel ou quais marcas escolher no mercado.", "O maior desafio era criar algo que realmente oferecesse acolhimento às pessoas num momento de tanta incerteza. E que funcionasse tanto para quem se muda por conta própria quanto para quem se muda por uma empresa."], ["Em 2025, usar IA para isso tinha seus próprios desafios. Os chats genéricos, como ChatGPT e Gemini, respondiam bem a perguntas amplas, mas erravam no que é local e prático, e não sabiam o que só quem mora ali sabe. Num momento delicado, uma resposta errada custa caro em confiança.", "Por isso, a IA do Immus não responde sozinha. Ela traz glossário, checklist e relatos da comunidade para dentro da conversa, e conecta a pessoa com quem já passou pelo mesmo. A IA organiza, e a experiência vem das pessoas."], ["O outro desafio era de marca. Um app de mudança costuma parecer burocrático, e eu queria o oposto: algo quente, que tirasse o peso do momento. Os personagens fazem esse papel. Eles são companhia, narram cada passo e dão um rosto amigável à IA.", "As cores organizam o produto: uma cor e um personagem por pilar, para que a pessoa sempre saiba onde está. O preto fica para o que é dela, o que ela faz ou escolhe.", "PILLARS", "Como foi meu projeto de tese de mestrado na Northwestern, o resultado é validação: feedback de usuários."]],en:[["Immus is an AI-based guide. People who move abroad don’t know where to start building their life. The information exists, but it’s scattered, and much of what matters is everyday knowledge nobody documents, like which documents are accepted to rent a place or which brands to pick at the grocery store.", "The biggest challenge was to create something that truly offered people a sense of welcome in a moment of so much uncertainty. And that worked both for someone moving on their own and for someone moving through a company."], ["In 2025, using AI for this came with its own challenges. Generic chats like ChatGPT and Gemini handled broad questions well, but got local, practical things wrong, and couldn’t know what only locals know. In a delicate moment, a wrong answer costs a lot of trust.", "So the Immus AI doesn’t answer alone. It brings the glossary, checklists and community stories into the conversation, and connects people with someone who’s been through the same. The AI organizes, and the experience comes from people."], ["The other challenge was the brand. A relocation app usually feels bureaucratic, and I wanted the opposite: something warm that took the weight off the moment. The characters do that. They keep you company, narrate each step and give the AI a friendly face.", "Colors organize the product: one color and one character per pillar, so people always know where they are. Black is for what’s theirs, what they do or choose.", "PILLARS", "Since it was my master’s thesis project at Northwestern, the outcome is validation: user feedback."]]},
 next:{pt:'Próximo projeto →',en:'Next project →'},
 s:{pt:[['Onboarding','Cadastro com verificação, porque a comunidade precisa de confiança. Um guia narra cada passo, e a pergunta “o que te preocupa?” define por onde a IA começa.'],['Home','Responde “o que eu faço agora?” desde o primeiro dia, com o primeiro tema escolhido pelas respostas do onboarding.'],['Conversa','O coração do produto. Glossário, checklist e relatos da comunidade aparecem dentro da resposta, na hora em que fazem sentido.'],['Explorar','A cidade vista por quem mora nela. Mapa, bairros e membros da comunidade são uma coisa só.'],['Pessoas','A IA conecta com quem já passou pelo mesmo, explicando o motivo do match.'],['Review','Fecha o ciclo. Quem viveu conta como foi, a IA transforma em dica, e assim quem viveu ensina quem está chegando.']],
     en:[['Onboarding','Sign-up with verification, because the community needs trust. A guide narrates each step, and the question “what’s on your mind?” sets where the AI starts.'],['Home','Answers “what do I do now?” from day one, with the first topic picked from the onboarding answers.'],['Conversation','The heart of the product. Glossary, checklist and community stories show up inside the answer, right when they make sense.'],['Explore','The city through the eyes of people who live there. Map, neighborhoods and community members are one thing.'],['People','The AI connects you with someone who’s been through the same, and explains why it’s a match.'],['Review','Closes the loop. People who lived it tell how it went, the AI turns it into a tip, and those who lived it teach those arriving.']]}
};
const t=(k,l)=>T[k][l];
const IMG={sun:'immus/sun.png',star:'immus/star.png',sparkle:'immus/sparkle.png'};
const TILES=[['Onboarding','onb','#FDE6D2',{startStep:9}],['HomeFirstDay','first','#CDE0F4'],['Chat','chat','#FFE4CC'],['Explore','explore','#FCC8E9'],['Person','person','#FDE6D2'],['Review','review','#EFE9DF']];
function pages(l,single){
  const names=t('s',l);
  return [
   `<div class="pg im-cover"><div class="cv-t"><span class="cv-chip"><img src="tools/northwestern.png" alt="">${t('chip',l)}</span><h3>Immus</h3><p>${t('cover',l)}</p><ul class="cv-tools"><li><img src="tools/figma.png" alt="Figma" title="Figma"></li><li><img src="tools/cursor.png" alt="Cursor" title="Cursor"></li><li><img src="tools/chatgpt.png" alt="ChatGPT" title="ChatGPT"></li></ul></div><div class="cv-phones"><div class="phone" data-screen="Onboarding"></div><div class="phone" data-screen="Main"></div></div></div>`,
   ...(()=>{const G=[[0,2],[2,4],[4,6]],tl=TILES.map(([scr,auto,bg,props],i)=>`<div class="tile" style="background:${bg}"><div class="tt"><b>${String(i+1).padStart(2,'0')} · ${names[i][0]}</b><span>${names[i][1]}</span></div><div class="phone" data-screen="${scr}" data-auto="${auto}"${props?` data-props='${JSON.stringify(props)}'`:''}></div></div>`);
     return t('story',l).flatMap((ps,k)=>[`<div class="pg txt im-intro dm-story"><div class="scrollin">${k===0?'<h3 class="big">Immus</h3>':''}<div class="cols">${ps.map(x=>x==='PILLARS'?`<ul class="pillars">${t('pillars',l).map(([m,c,n])=>`<li><span style="background:${c}">${m?`<img src="${IMG[m]}" alt="">`:''}</span>${n}</li>`).join('')}</ul>`:`<p>${x}</p>`).join('')}${k===2?`<div class="tags">${t('tags',l).map(x=>`<span>${x}</span>`).join('')}</div>`:''}</div></div></div>`,
       `<div class="pg im-tiles"><div class="scrollin tiles">${tl.slice(G[k][0],G[k][1]).join('')}</div></div>`])})()
   ,single?`<div class="pg im-show"><div class="showwrap v scrollin"><span class="show-k">07 · ${t('compK',l)}</span><div class="phone flow" data-screen="Showcase" data-auto="show"></div></div></div>`
          :`<div class="pg im-show" data-spread><div class="showwrap scrollin"><div class="phone board-show" data-screen="Showcase" data-auto="show" data-w="1600" data-h="1100"></div></div><span class="show-k">07 · ${t('compK',l)}</span></div>`
  ].concat(single?[]:['<div class="pg"></div>']);
}

/* ---------- telas que se usam sozinhas ---------- */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function find(host,sel,text){const els=[...host.querySelectorAll(sel)];return text?els.find(e=>e.textContent.replace(/\s+/g,' ').trim().toLowerCase().includes(text.toLowerCase())):els[0]}
async function show(ph,el){
  const sc=el.closest('.scroll');
  if(sc){const er=el.getBoundingClientRect(),sr=sc.getBoundingClientRect(),k=ph.clientHeight/844;
    if(er.top<sr.top+20*k||er.bottom>sr.bottom-30*k){sc.scrollTo({top:sc.scrollTop+(er.top-sr.top)/k-sc.clientHeight*.35,behavior:'smooth'});await wait(550)}}
}
async function tap(ph,el,ok){
  if(!el||!ok())return false;
  await show(ph,el);if(!ok())return false;
  const wr=ph.closest('.showwrap');
  if(wr){const er=el.getBoundingClientRect(),w=wr.getBoundingClientRect();
    if(wr.scrollWidth>wr.clientWidth+4&&(er.left<w.left+10||er.right>w.right-10)){wr.scrollTo({left:wr.scrollLeft+(er.left-w.left)-w.width*.35,behavior:'smooth'});await wait(600);if(!ok())return false}
    if(wr.scrollHeight>wr.clientHeight+4&&(er.top<w.top+20||er.bottom>w.bottom-20)){wr.scrollTo({top:wr.scrollTop+(er.top-w.top)-w.height*.4,behavior:'smooth'});await wait(650);if(!ok())return false}}
  const r=el.getBoundingClientRect(),p=ph.getBoundingClientRect();
  const d=document.createElement('span');d.className='tapdot';d.style.left=(r.left-p.left+r.width/2)+'px';d.style.top=(r.top-p.top+r.height/2)+'px';ph.appendChild(d);
  await wait(260);if(!ok()){d.remove();return false}
  el.click();setTimeout(()=>d.remove(),700);return true;
}
async function type(ph,el,text,ok){
  if(!el||!ok())return;await tap(ph,el,ok);
  for(let i=1;i<=text.length;i++){if(!ok())return;el.value=text.slice(0,i);el.dispatchEvent(new Event('input',{bubbles:true}));await wait(90)}
}
const SCRIPTS={
 async onb(ph,h,ok){
  for(const c of ['Finding a home','Opening a bank account','The winter']){await tap(ph,find(h(),'button',c),ok);await wait(500)}
  await wait(500);await tap(ph,find(h(),'button[aria-label="Continue"]'),ok);await wait(1300);
  await tap(ph,find(h(),'button','Instagram'),ok);await wait(500);
  await type(ph,find(h(),'input[aria-label="Instagram"]'),'camila.rib',ok);await wait(700);
  await tap(ph,find(h(),'button[aria-label="Continue"]'),ok);await wait(2200);
  await tap(ph,find(h(),'button','nice to meet you'),ok);await wait(1300);
  await tap(ph,find(h(),'input[type=checkbox]'),ok);await wait(600);
  await tap(ph,find(h(),'button[aria-label="Continue"]'),ok);await wait(4200);
  return 'restart';
 },
 async first(ph,h,ok){await wait(1600);await tap(ph,find(h(),'button','Say hi'),ok);await wait(2600);await tap(ph,find(h(),'button','Wave sent'),ok);await wait(1800)},
 async chat(ph,h,ok){
  await wait(5600);
  await tap(ph,find(h(),'button','Guarantor'),ok);await wait(1700);
  await tap(ph,find(h(),'button','Security deposit'),ok);await wait(1500);
  await tap(ph,find(h(),'button','Proof of funds'),ok);await wait(900);
  await tap(ph,find(h(),'button','Enrollment'),ok);await wait(1100);
  await tap(ph,find(h(),'button','Connect'),ok);await wait(2600);
  return 'restart';
 },
 async explore(ph,h,ok){
  await wait(1000);await tap(ph,find(h(),'button','Near campus'),ok);await wait(900);
  await tap(ph,find(h(),'button.pinb[aria-label="Streeterville"]'),ok);await wait(1800);
  await tap(ph,find(h(),'button.pinb[aria-label="Hyde Park"]'),ok);await wait(1800);
  await tap(ph,find(h(),'button','Near campus'),ok);await wait(600);
  await tap(ph,find(h(),'button.pinb[aria-label="Lincoln Park"]'),ok);await wait(1800);
 },
 async person(ph,h,ok){await wait(1500);await tap(ph,find(h(),'button','Connect'),ok);await wait(2600);await tap(ph,find(h(),'button','Request sent'),ok);await wait(1200)},
 async review(ph,h,ok){
  await wait(1200);await tap(ph,h().querySelectorAll('button.star')[3],ok);await wait(1100);
  await tap(ph,find(h(),'button','Simple'),ok);await wait(1100);
  const r=find(h(),'input[type=range]');if(r&&ok()){await show(ph,r);for(const v of [3,2]){r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}));await wait(380)}}
  await tap(ph,find(h(),'button[aria-label="One week less"]'),ok);await wait(500);
  await tap(ph,find(h(),'button','about right'),ok);await wait(2600);
  await tap(ph,find(h(),'button','Share it'),ok);await wait(3200);
  return 'restart';
 },
 async show(ph,h,ok){
  const B=(sel,txt)=>find(h(),sel,txt);const seq=[
   ['button','Areas in my budget'],['button[aria-label="Housing topic"]'],['button[aria-label="Housing topic"]'],
   ['button','Credit score'],['button','Deposit'],['button','Proof of funds'],['button','Offer letter'],
   ['button[aria-label="5 stars"]'],['button','Connect'],['button[aria-label="One week more"]'],['button[aria-label="One week more"]'],['button','Pushed me'],
   ['button[aria-label="Streeterville"]'],['button[aria-label="Hyde Park"]'],['button','Advanced'],['button[role="switch"]'],
   ['button[aria-label="Continue"]'],['button[aria-label="Continue"]'],['button.card'],['button.card'],
   ['button[aria-current]','Explore'],['button[aria-current]','Meet'],['button[aria-current]','Home'],['button.btnp']];
  await wait(1200);
  for(const [sel,txt] of seq){if(!ok())return;await tap(ph,B(sel,txt),ok);await wait(750)}
  await wait(2500);return 'restart';
 },
 async main(ph,h,ok){await wait(1500);await tap(ph,find(h(),'button','Connect'),ok);await wait(2200);await tap(ph,find(h(),'button','Requested'),ok);await wait(1500)}
};
function autoplay(ph){
  if(reduce||ph.__auto||!SCRIPTS[ph.dataset.auto]||ph.closest('.leaf'))return;
  let run=0,visible=false;
  const sc=ph.querySelector('.scr');
  const go=async()=>{
    const me=++run,ok=()=>me===run&&visible&&ph.isConnected;
    while(ok()){
      const res=await SCRIPTS[ph.dataset.auto](ph,()=>sc,ok).catch(()=>'restart');
      if(!ok())break;
      if(res==='restart'){await remount(ph);await wait(400)}
    }
  };
  const io=new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!visible){visible=true;remount(ph).then(go)}else if(!v&&visible){visible=false;run++}},{threshold:ph.classList.contains('flow')?.02:.45});
  io.observe(ph);ph.__auto=io;
}
const ro=new ResizeObserver(es=>es.forEach(e=>{const ph=e.target;if(ph.classList.contains('flow')||ph.classList.contains('autoh')){fitFlow(ph);return}const s=ph.clientHeight/(+ph.dataset.h||844);const sc=ph.firstElementChild;if(sc)sc.style.transform=`scale(${s})`}));
function fitFlow(ph){const sc=ph.querySelector('.scr');if(!sc)return;const s=ph.clientWidth/(ph.classList.contains('autoh')?+ph.dataset.w:390);sc.style.transform=`scale(${s})`;ph.style.height=Math.ceil(sc.scrollHeight*s)+'px'}
const fro=new ResizeObserver(es=>es.forEach(e=>{const ph=e.target.closest('.phone.flow,.phone.autoh');if(ph)fitFlow(ph)}));
function props(ph){let p={};try{p=JSON.parse(ph.dataset.props||'{}')}catch(e){}p.lang=ph.__lang;return p}
function remount(ph){const sc=ph.querySelector('.scr');return window.DC?DC.mount(sc,ph.dataset.screen,props(ph)).catch(()=>{}):Promise.resolve()}
function mount(root,lang){
  if(!window.DC)return;
  root.querySelectorAll('.phone[data-screen]').forEach(ph=>{
    if(ph.__m)return;ph.__m=true;ph.__lang=lang;
    const sc=document.createElement('div');sc.className='scr';if(ph.dataset.w){sc.style.width=ph.dataset.w+'px';sc.style.height=ph.dataset.h+'px'}if(ph.classList.contains('flow')){sc.classList.add('flowmode');sc.style.width='390px';sc.style.height='auto';fro.observe(sc)}if(ph.classList.contains('autoh')){sc.style.height='auto';fro.observe(sc)}ph.appendChild(sc);ro.observe(ph);
    sc.__props={};
    remount(ph).then(()=>autoplay(ph));
  });
}
window.IMMUS={pages,mount,SCRIPTS,tap,find,wait,T};
})();
