/* Case LiveOps (Wildlife Studios): capa, texto em colunas e telas numeradas com animações automáticas. */
(function(){
const SRC={list:'liveops/list.jpg',cards:'liveops/cards.jpg',imp:'liveops/import.jpg',tpl:'liveops/tpl.jpg',setup:'liveops/setup.jpg',images:'liveops/images.jpg',details:'liveops/details.jpg',wheel:'liveops/wheel.jpg',video:'liveops/cards.mp4'};
const T={
 cover:{pt:'Uma plataforma para escalar a estratégia de monetização dos jogos da Wildlife',en:'A platform to help scale Wildlife’s games monetization strategy'},
 chip:{pt:'Wildlife Studios · 2021–2022',en:'Wildlife Studios · 2021–2022'},
 lead:{pt:'LiveOps é a plataforma em que os jogos da Wildlife Studios, a maior empresa de games da América Latina, criam ofertas, pop-ups e colecionáveis.',en:'LiveOps is the platform where Wildlife Studios games, from the largest game company in Latin America, create offers, pop-ups and collectibles.'},
 p:{pt:[
  'No time de plataforma, o desafio era criar um jeito comum de produzir itens de monetização para todos os jogos, cada um com o seu processo, e absorver os novos estúdios que se juntavam à Wildlife.',
  'Construímos junto com os jogos, com shadowing e feedback semanal. O catálogo de ofertas começou simples, parecido com as planilhas que eles já usavam. Por isso a tabela.',
  'Mas template, audiência e entrega ficavam em outras ferramentas, e cada oferta tem muitas variações por audiência. Trouxemos a planilha para dentro do produto: a criação em massa gera várias ofertas, com várias audiências, de uma vez. Os status mostram em que etapa cada uma está.',
  'Depois da criação em massa, 2 jogos adotaram a plataforma em 1 mês. O refino visual aqui é menor, e por isso gosto de mostrá-lo: dá para ver a evolução em relação aos outros projetos.'],
 en:[
  'On the platform team, the challenge was to create one shared way to produce monetization items for every game, each with its own process, and to take in the new studios joining Wildlife.',
  'We built it together with the games, through shadowing and weekly feedback. The offers catalog started simple, close to the spreadsheets they already used. Hence the table.',
  'But template, audience and delivery lived in other tools, and each offer has many variations by audience. We brought the spreadsheet into the product: bulk creation makes many offers, with many audiences, at once. Statuses show which stage each one is in.',
  'After bulk creation shipped, 2 games adopted the platform within a month. There’s less visual polish here, and that’s why I like to show it: you can see the evolution compared with the other projects.']},
 story:{pt:[["LiveOps é a plataforma em que os jogos da Wildlife Studios, a maior empresa de games da América Latina, criam ofertas, pop-ups e colecionáveis. No time de plataforma, o desafio era criar um jeito comum de produzir itens de monetização para todos os jogos, cada um com o seu processo, e absorver os novos estúdios que se juntavam à Wildlife.", "E o desafio não era só de interface. Os times internos de cada jogo já operavam de um jeito próprio, com ferramentas de terceiros e muito Excel. Antes de desenhar, precisei entender como cada time trabalhava naquele momento, para plataformizar algo que ainda nem existia sem quebrar a rotina de quem mantinha os jogos no ar."], ["Construímos junto com os jogos, com shadowings e feedbacks semanais. O catálogo de ofertas começou simples, parecido com as planilhas com dados das ofertas que eles já usavam.", "As outras partes, como a integração do template, a audiência e a forma de entrega da oferta, eram definidas cada uma em uma ferramenta, e cada oferta pode ter variações por audiência. Por isso, trouxemos a planilha que já era usada para dentro do produto e a automatizamos com a criação em massa, que permite definir, com poucos cliques, as outras partes de várias ofertas de uma vez só.", "Os status mostram em que etapa cada uma está."], ["Depois da criação em massa, 50% dos jogos associados à empresa adotaram a plataforma em um mês, e as ofertas criadas cresceram 243% de um trimestre para o outro.", "Depois, outros módulos foram incorporados à plataforma do LiveOps, como as coleções e as rodas da fortuna."]],en:[["LiveOps is the platform where Wildlife Studios games, from the largest game company in Latin America, create offers, pop-ups and collectibles. On the platform team, the challenge was to create one shared way to produce monetization items for every game, each with its own process, and to take in the new studios joining Wildlife.", "And the challenge wasn’t only about the interface. Each game’s internal team already worked its own way, with third-party tools and a lot of Excel. Before designing, I had to understand how each team worked at that moment, to turn into a platform something that didn’t even exist yet, without breaking the routine of the people keeping the games live."], ["We built it together with the games, through shadowing sessions and weekly feedback. The offers catalog started simple, close to the spreadsheets with offer data they already used.", "The other parts, such as template integration, audience and how the offer is delivered, were each defined in a different tool, and each offer can have variations by audience. So we brought the spreadsheet they already used into the product and automated it with bulk creation, which lets teams define the other parts of many offers at once, in a few clicks.", "Statuses show which stage each one is in."], ["After bulk creation shipped, 50% of the company’s games adopted the platform within a month, and offers created grew 243% quarter over quarter.", "Later, other modules were brought into the LiveOps platform, such as collections and wheels of fortune."]]},
 stat:{pt:'mais ofertas criadas, de um trimestre para o outro',en:'more offers created, quarter over quarter'},
 tags:{pt:['B2B','Plataforma interna','Criação em massa'],en:['B2B','Internal platform','Bulk creation']},
 next:{pt:'Próximo projeto →',en:'Next project →'},
 s:{pt:[
  ['Lista com ações em massa','A tabela segue a lógica das planilhas. Ao selecionar ofertas, um card no pé da tela libera lançar, duplicar, cancelar, arquivar e excluir, com confirmação.'],
  ['Visualização em cards','Os times encontravam as ofertas pela imagem, por isso os cards. As mesmas ações em massa da lista.'],
  ['Importar planilha','A criação em massa começa por um arquivo .csv, o formato que os times já usavam.'],
  ['Criação em massa','Template, entrega e setup de todas as ofertas importadas num só fluxo, com a prévia no celular.'],
  ['Imagens por audiência','Uma imagem atende várias audiências, em vez de uma imagem por audiência.'],
  ['Detalhes e status','Cada oferta mostra em que momento está, quando começa, quando termina e quem mexeu nela.'],
  ['Álbum de colecionáveis','Outro módulo da plataforma: os cards colecionáveis de cada capítulo.'],
  ['Roleta','A criação das roletas grátis e premium, com as chances de cada prêmio.']],
 en:[
  ['List with bulk actions','The table follows the logic of spreadsheets. Selecting offers brings up a card at the bottom to launch, duplicate, cancel, archive or delete, with confirmation.'],
  ['Card view','Teams found offers by their image, hence the cards. Same bulk actions as the list.'],
  ['Import a spreadsheet','Bulk creation starts from a .csv file, the format teams already used.'],
  ['Bulk creation','Template, delivery and setup for every imported offer in one flow, with a phone preview.'],
  ['Images by audience','One image serves many audiences, instead of one image per audience.'],
  ['Details and status','Each offer shows where it is, when it starts and ends, and who changed it.'],
  ['Collectible album','Another module of the platform: the collectible cards of each chapter.'],
  ['Wheel','Creating free and premium wheels, with the odds of each prize.']]},
 bar:{pt:['ofertas selecionadas','Lançar','Duplicar','Arquivar','3 ofertas lançadas'],en:['offers selected','Launch','Duplicate','Archive','3 offers launched']}
};
const t=(k,l)=>T[k][l];
const shot=(src,cls='')=>`<div class="shot ${cls}"><i></i><img src="${src}" alt="" loading="lazy"></div>`;
function tiles(l){
  const s=t('s',l),b=t('bar',l);
  const rows=[34.7,40.4,46.1];
  const cap=(i)=>`<div class="tt"><b>${String(i+1).padStart(2,'0')} · ${s[i][0]}</b><span>${s[i][1]}</span></div>`;
  return [
   `<div class="tile lo" style="background:#E6EEF9">${cap(0)}<div class="shot"><i></i><div class="phone live" data-screen="LO_List" data-auto="lo_list" data-w="1440" data-h="1024" style="aspect-ratio:1440/1024"></div></div></div>`,
   `<div class="tile lo" style="background:#EEF1F5">${cap(1)}<div class="shot"><i></i><div class="phone live" data-screen="LO_Main" data-auto="lo_cards" data-w="1440" data-h="1024" style="aspect-ratio:1440/1024"></div></div></div>`,
   `<div class="tile lo" style="background:#DCE8F8">${cap(2)}<div class="modal"><img src="${SRC.imp}" alt=""></div></div>`,
   `<div class="tile lo" style="background:#E6EEF9">${cap(3)}<div class="shot fade2 nat"><i></i><div class="fv"><img src="${SRC.tpl}" alt=""><img src="${SRC.setup}" alt=""></div></div></div>`,
   `<div class="tile lo" style="background:#DCE8F8">${cap(4)}<div class="modal live"><div class="phone live autoh" data-screen="LO_Images" data-auto="lo_images" data-w="760" data-h="760"></div></div></div>`,
   `<div class="tile lo" style="background:#EEF1F5">${cap(5)}${shot(SRC.details)}</div>`,
   `<div class="tile lo" style="background:#E6EEF9">${cap(6)}<div class="shot"><i></i><video src="${SRC.video}" muted loop playsinline autoplay preload="metadata"></video></div></div>`,
   `<div class="tile lo" style="background:#EEF1F5">${cap(7)}<div class="shot pan" style="aspect-ratio:16/11"><i></i><div class="pv"><img src="${SRC.wheel}" alt=""></div></div></div>`
  ];
}
const TEAM=[{"img": "liveops/t0.jpg", "href": "https://www.linkedin.com/in/manoelgumes/", "name": "Manoel Gumes", "role": "Product Manager"}, {"img": "liveops/t1.jpg", "href": "https://www.linkedin.com/in/renata-carriel/", "name": "Renata Carriel", "role": "Lead Designer"}, {"img": "liveops/t2.jpg", "href": "https://www.linkedin.com/in/tiago-suzukayama-80335754/", "name": "Tiago Suzukayama", "role": "Software Engineer"}, {"img": "liveops/t3.jpg", "href": "https://www.linkedin.com/in/felipedeckert/", "name": "Felipe Deckert", "role": "Software Engineer"}];
function pages(l,single){
  return [
   `<div class="pg lo-cover"><div class="cv-t"><span class="cv-chip"><img src="tools/wildlife.png" alt="">${t('chip',l)}</span><h3>LiveOps</h3><p>${t('cover',l)}</p><ul class="cv-tools"><li><img src="tools/figma.png" alt="Figma" title="Figma"></li><li><img src="tools/ae.png" alt="Adobe After Effects" title="Adobe After Effects"></li></ul></div><div class="lo-shot"><div class="shot"><i></i><img src="${SRC.list}" alt=""></div></div></div>`,
   ...(()=>{const st=t('story',l),tl=tiles(l),G=[[0,2],[2,5],[5,8]];
     return st.flatMap((ps,k)=>[`<div class="pg txt im-intro dm-story"><div class="scrollin">${k===0?'<h3 class="big">LiveOps</h3>':''}<div class="cols">${ps.map(x=>`<p>${x}</p>`).join('')}${k===2?`<div class="tags">${t('tags',l).map(x=>`<span>${x}</span>`).join('')}</div>${window.teamRow?teamRow(l,TEAM):''}`:''}</div></div></div>`,
       `<div class="pg im-tiles"><div class="scrollin tiles">${tl.slice(G[k][0],G[k][1]).join('')}</div></div>`])})()
  ];
}
/* animação da seleção em massa */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const CBX=10.5,DOTX=14.5;
async function bulk(el,ok){
  const w=el.querySelector('.bwrap'),cur=w.querySelector('.cur'),cbs=[...w.querySelectorAll('.cb')],dots=[...w.querySelectorAll('.dot')],hls=[...w.querySelectorAll('.rowhl')];
  const move=async(x,y)=>{cur.style.left=x+'%';cur.style.top=y+'%';await wait(650)};
  const click=async()=>{cur.classList.add('down');await wait(180);cur.classList.remove('down')};
  w.className='bwrap';[...cbs,...dots,...hls].forEach(e=>e.classList.remove('on'));
  cur.style.left='60%';cur.style.top='80%';await wait(900);
  for(let k=0;k<cbs.length;k++){if(!ok())return;await move(CBX,parseFloat(cbs[k].style.top));await click();cbs[k].classList.add('on');hls[k].classList.add('on');if(k===0)w.classList.add('sel');await wait(250)}
  if(!ok())return;await wait(500);
  const bb=w.querySelector('.bbar em').getBoundingClientRect(),wr=w.getBoundingClientRect();
  await move((bb.left+bb.width/2-wr.left)/wr.width*100,(bb.top+bb.height/2-wr.top)/wr.height*100);await click();
  if(!ok())return;w.classList.add('launching');await wait(500);
  dots.forEach((d,k)=>setTimeout(()=>d.classList.add('on'),k*180));
  w.classList.remove('sel');w.classList.add('done');await wait(2600);
  if(!ok())return;w.classList.remove('launching','done');[...cbs,...dots,...hls].forEach(e=>e.classList.remove('on'));await wait(900);
}
function scripts(){
  if(!window.IMMUS||IMMUS.SCRIPTS.lo_list)return;
  const {tap,find,wait:w}=IMMUS,S=IMMUS.SCRIPTS;
  const boxes=h=>[...h().querySelectorAll('input[type=checkbox]')];
  const bulk=async(ph,h,ok,rows)=>{
    await w(1400);
    for(const r of rows){await tap(ph,boxes(h)[r],ok);await w(500)}
    await w(700);await tap(ph,find(h(),'button','Launch ('),ok);await w(1200);
    const c=[...h().querySelectorAll('button')].filter(b=>b.textContent.trim()==='Launch').pop();await tap(ph,c,ok);await w(3400);return 'restart';
  };
  S.lo_list=(ph,h,ok)=>bulk(ph,h,ok,[1,2,4]);
  S.lo_cards=(ph,h,ok)=>bulk(ph,h,ok,[1,3]);
  S.lo_images=async(ph,h,ok)=>{
    await w(1300);await tap(ph,find(h(),'button[aria-label="Remove Audience 6"]'),ok);await w(1100);
    const adds=[...h().querySelectorAll('button')].filter(b=>/Add audience/.test(b.textContent));await tap(ph,adds[1],ok);await w(900);
    await tap(ph,find(h(),'button','Audience 6'),ok);await w(1200);
    await tap(ph,find(h(),'button[aria-label="Remove Audience 1"]'),ok);await w(1100);
    const adds2=[...h().querySelectorAll('button')].filter(b=>/Add audience/.test(b.textContent));await tap(ph,adds2[0],ok);await w(900);
    await tap(ph,find(h(),'button','Audience 1'),ok);await w(2200);return 'restart';
  };
}
function mount(root,lang){
  scripts();if(window.IMMUS)IMMUS.mount(root,lang);
  root.querySelectorAll('[data-bulk]').forEach(el=>{
    if(el.__m||el.closest('.leaf'))return;el.__m=true;if(reduce)return;
    let vis=false,run=0;
    const go=async()=>{const me=++run,ok=()=>me===run&&vis&&el.isConnected;while(ok())await bulk(el,ok)};
    new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!vis){vis=true;go()}else if(!v){vis=false;run++}},{threshold:.5}).observe(el);
  });
  root.querySelectorAll('video').forEach(v=>{if(reduce){v.removeAttribute('autoplay');v.pause()}else{const p=v.play();if(p)p.catch(()=>{})}});
}
window.LIVEOPS={pages,mount,SRC,T};
})();
