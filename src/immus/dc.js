/* Mini runtime para as telas do Immus (formato .dc.html do canvas).
   Lê o template de <x-dc>, a lógica em <script type="text/x-dc"> e monta a tela
   dentro de um elemento, com {{valores}}, <sc-if>, <sc-for>, onClick/onChange
   e navegação entre telas pelos links *.dc.html. */
(function(){
  const cache={};
  class DCLogic{
    constructor(props){this.props=props||{};this.state={}}
    setState(p){Object.assign(this.state,typeof p==='function'?p(this.state):p);if(this.__render)this.__render()}
  }
  function parse(txt,name){
    if(window.IMMUS_IMG)txt=txt.replace(/immus\/(sun|star|sparkle)\.png/g,(m,k)=>window.IMMUS_IMG[k]||m);
    const doc=new DOMParser().parseFromString(txt,'text/html');
    const x=doc.querySelector('x-dc');
    let css='';
    x.querySelectorAll('helmet style').forEach(s=>css+=s.textContent);
    const h=x.querySelector('helmet');if(h)h.remove();
    const sc=doc.querySelector('script[type="text/x-dc"]');
    let props={};try{props=JSON.parse(sc.getAttribute('data-props')||'{}')}catch(e){}
    const Comp=new Function('DCLogic',sc.textContent+'\n;return Component;')(DCLogic);
    /* estilos com escopo por tela */
    const scoped=css.replace(/(^|})\s*([^{}@][^{}]*)\{/g,(m,b,sel)=>{
      if(/^\s*(from|to|\d+%)/.test(sel))return m;
      return b+sel.split(',').map(s=>{s=s.trim();if(/^(body|html)$/.test(s))return `[data-dc="${name}"]`;if(/^\*$/.test(s))return `[data-dc="${name}"] *`;return `[data-dc="${name}"] ${s}`}).join(',')+'{';
    });
    const st=document.createElement('style');st.textContent=scoped.replace(/@keyframes\s+([\w-]+)/g,`@keyframes $1`);document.head.appendChild(st);
    return {tpl:x.innerHTML,Comp,props};
  }
  function load(name){
    if(!cache[name])cache[name]=(window.DC_SRC&&window.DC_SRC[name]?Promise.resolve(window.DC_SRC[name]):fetch('immus/screens/'+name+'.html').then(r=>r.text())).then(t=>parse(t,name));
    return cache[name];
  }
  const get=(scope,path)=>{path=path.trim();if(path==='true')return true;if(path==='false')return false;if(/^-?\d+(\.\d+)?$/.test(path))return +path;
    let v=scope;for(const k of path.split('.')){if(v==null)return undefined;v=v[k]}return v};
  const RX=/\{\{([^}]*)\}\}/g;
  const interp=(s,scope)=>{const only=s.match(/^\{\{([^}]*)\}\}$/);if(only)return get(scope,only[1]);return s.replace(RX,(m,p)=>{const v=get(scope,p);return v==null?'':v})};
  const EV={onclick:['click'],onchange:['input','change'],oninput:['input'],onpointerdown:['pointerdown'],onpointermove:['pointermove'],onpointerup:['pointerup'],onpointercancel:['pointercancel'],onkeydown:['keydown']};
  function build(src,scope,out){
    for(const n of [...src.childNodes]){
      if(n.nodeType===3){out.appendChild(document.createTextNode(n.nodeValue.includes('{{')?String(interp(n.nodeValue,scope)??''):n.nodeValue));continue}
      if(n.nodeType!==1)continue;
      const tag=n.tagName.toLowerCase();
      if(tag==='sc-if'){if(interp(n.getAttribute('value')||'',scope))build(n,scope,out);continue}
      if(tag==='sc-for'){const list=interp(n.getAttribute('list')||'',scope)||[],as=n.getAttribute('as')||'item';
        list.forEach((it,i)=>build(n,Object.assign(Object.create(scope),{[as]:it,index:i}),out));continue}
      const el=document.createElementNS(n.namespaceURI,n.localName);
      el.__on={};
      for(const a of n.attributes){
        const an=a.name.toLowerCase();if(an.startsWith('hint-'))continue;
        if(EV[an]){const fn=interp(a.value,scope);const tog=n.localName==='select'||(n.localName==='input'&&/checkbox|radio/i.test(n.getAttribute('type')||''));const evs=an==='onchange'&&tog?['change']:EV[an];if(typeof fn==='function')evs.forEach(t=>el.__on[t]=fn);continue}
        let v=a.value;if(v.includes('{{'))v=interp(v,scope);
        if(v===false||v==null)continue;
        if(an==='href'&&/\.dc\.html$/.test(v)){el.setAttribute('data-go',v.replace('.dc.html',''));el.setAttribute('href','#');continue}
        el.setAttribute(a.name,v===true?'':String(v));
      }
      build(n.content||n,scope,el);
      out.appendChild(el);
    }
    return out;
  }
  function morph(a,b){
    if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName){a.replaceWith(b);return}
    if(a.nodeType===3){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;return}
    if(a.nodeType!==1)return;
    for(const at of [...a.attributes])if(!b.hasAttribute(at.name))a.removeAttribute(at.name);
    for(const at of [...b.attributes])if(a.getAttribute(at.name)!==at.value)a.setAttribute(at.name,at.value);
    a.__on=b.__on;
    if(a.tagName==='INPUT'&&/checkbox|radio/i.test(a.type))a.checked=b.hasAttribute('checked');
    if('disabled' in a)a.disabled=b.hasAttribute('disabled');
    if((a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.tagName==='SELECT')&&b.hasAttribute('value')){const v=b.getAttribute('value');if(a.value!==v)a.value=v}
    const ac=[...a.childNodes],bc=[...b.childNodes];
    bc.forEach((c,i)=>{if(ac[i])morph(ac[i],c);else a.appendChild(c)});
    for(let i=bc.length;i<ac.length;i++)ac[i].remove();
  }
  const live=new Set();
  function sweep(){for(const inst of live)if(!inst.host.isConnected){try{inst.c.componentWillUnmount&&inst.c.componentWillUnmount()}catch(e){}live.delete(inst)}}
  async function mount(host,name,extra){
    sweep();
    const def=await load(name);
    if(host.__inst){try{host.__inst.c.componentWillUnmount&&host.__inst.c.componentWillUnmount()}catch(e){}live.delete(host.__inst)}
    const props=Object.assign({},def.props,extra||{});
    const c=new def.Comp(props);
    const tplEl=document.createElement('template');tplEl.innerHTML=def.tpl;
    host.setAttribute('data-dc',name);
    const root=document.createElement('div');root.className='dc-root';
    host.replaceChildren(root);
    let queued=false;
    const render=()=>{const vals=c.renderVals?c.renderVals():{};const frag=document.createElement('div');frag.className='dc-root';build(tplEl.content,Object.assign({},vals),frag);
      if(!root.firstChild){while(frag.firstChild)root.appendChild(frag.firstChild)}else morph(root,frag)};
    c.__render=()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;if(host.isConnected||!root.firstChild)render()})};
    render();
    const inst={host,c};host.__inst=inst;live.add(inst);
    if(!host.__wired){host.__wired=true;
      const handle=e=>{let t=e.target;while(t&&t!==host){
          if(e.type==='click'&&t.getAttribute&&t.getAttribute('data-go')){e.preventDefault();const to=t.getAttribute('data-go');mount(host,to,host.__props&&host.__props[to]);return}
          if(t.__on&&t.__on[e.type]){if(e.type==='click'&&t.tagName==='A')e.preventDefault();const el=t;t.__on[e.type](new Proxy(e,{get:(o,k)=>k==='currentTarget'?el:(typeof o[k]==='function'?o[k].bind(o):o[k])}));return}
          t=t.parentNode}};
      ['click','input','change','pointerdown','pointermove','pointerup','pointercancel','keydown'].forEach(tp=>host.addEventListener(tp,handle));
    }
    try{c.componentDidMount&&c.componentDidMount()}catch(e){console.error(e)}
    return c;
  }
  window.DC={mount,load,sweep};
})();
