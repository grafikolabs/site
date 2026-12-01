import{t as e}from"./work-DeMgu3jK.js";import{_ as t,a as n,d as r,l as i,m as a,n as o,o as s,p as c,s as l,u}from"./contact-FOhsk_RR.js";import{t as d}from"./lightbox-D_jesPGE.js";var f=`/site/`,p=e=>document.querySelector(e),m=e=>String(e).padStart(2,`0`),h=matchMedia(`(prefers-reduced-motion: reduce)`).matches,g=new URLSearchParams(location.search).get(`slug`)||location.pathname.match(/work\/([^/]+)\/?$/)?.[1],_=e.projects.filter(e=>e.case),v=e.projects.find(e=>e.slug===g);document.querySelectorAll(`.nav__brand`).forEach(e=>{e.href=f,e.querySelector(`img`).src=`${f}brand/mark.svg`}),p(`#backLink`).href=`${f}#archive`,p(`.nav__cta`).href=`${f}#contact`,o({projectHref:`${f}#contact`,hideOver:`.case__foot, .case__next`}),v?y(v):p(`#case`).innerHTML=`<section class="case__missing"><p class="mono kicker">Specimen not found</p>
    <h1 class="case__client">This experiment<br />isn't on file.</h1><a class="mono nav__cta" href="${f}#archive">Browse the archive</a></section>`;function y(e){let t=r[e.chapter]||{code:`—`,verb:``,label:``,accent:`#cde6ea`},o=_.indexOf(e),u=_[(o+1)%_.length];document.documentElement.style.setProperty(`--accent`,t.accent),document.title=`${e.client} — ${t.label||`Case study`} · Grafiko Labs`,p(`#navCode`).textContent=`EXP ${t.code} — ${t.verb}`,p(`#tubeLabel`).textContent=t.code;let h=x(e.media),g=e.media.filter(e=>!(e.doc&&h.has(e.doc))),v=e.media.find(t=>t.id===e.hero)||g.find(e=>e.type===`image`&&e.w>=e.h)||g[0],y=e=>e&&e.h>e.w,w=y(v)?[v,...g.filter(e=>e!==v&&y(e))].slice(0,innerWidth<760?1:3):[v].filter(Boolean),T=g.filter(e=>!w.includes(e)),E=[...w,...T,...[...h.values()].flat()];E.forEach((t,n)=>{t.label=`${e.client} — fig. ${m(n+1)}`});let D=e.disciplines.map(e=>a[e]||e);p(`#case`).innerHTML=`
    <header class="case__head">
      <p class="mono case__kicker reveal" style="--i:0">
        <span>EXP ${t.code} · ${s(t.verb)} — ${s(t.label)}</span>
        <span>${o>=0?`Case study ${m(o+1)} / ${m(_.length)}`:`Specimen`}</span>
      </p>
      <h1 class="case__client reveal" style="--i:1">${s(e.client)}</h1>
      ${e.headline?`<p class="case__headline reveal" style="--i:2">${s(e.headline)}</p>`:``}
      <dl class="case__facts mono reveal" style="--i:3">
        ${b(`Client`,e.client)}
        ${e.industry&&e.industry!==`unclear`&&e.industry!==`Various`?b(`Industry`,e.industry):``}
        ${b(`Disciplines`,D.join(`, `))}
        ${e.via?b(`Delivered via`,e.via):``}
        ${e.kind===`concept`||e.kind===`collection`?b(`Type`,e.kind===`concept`?`Self-initiated concept`:`Collection`):``}
        ${b(`Specimens`,m(E.length))}
      </dl>
    </header>

    ${y(v)?`<div class="case__hero case__hero--reel">${w.map((e,t)=>`<figure data-i="${t}" data-cursor="View">${l(e,{alt:e.label,eager:!0})}${e.caption?`<figcaption class="mono">${s(e.caption)}</figcaption>`:``}</figure>`).join(``)}</div>`:v?`<figure class="case__hero" data-i="0" data-cursor="View">${l(v,{alt:v.label,eager:!0})}</figure>`:``}

    ${e.intro?`<section class="case__intro">
      <p class="mono kicker">Observation</p>
      <p class="case__lede">${s(e.intro)}</p>
      <ul class="case__method mono">${D.map((e,t)=>`<li><span>${m(t+1)}</span>${s(e)}</li>`).join(``)}</ul>
    </section>`:``}

    <section class="case__plates" aria-label="Work"></section>

    ${[...h.entries()].map(([e,t])=>`
      <section class="case__doc">
        <p class="mono case__doc-label"><span>Document</span><span>${m(t.length)} pages · drag →</span></p>
        <div class="case__doc-strip" data-lenis-prevent-wheel>${t.map(e=>`<figure class="case__page" data-i="${E.indexOf(e)}" data-cursor="View">${i(e,{alt:e.label})}</figure>`).join(``)}</div>
      </section>`).join(``)}

    ${u&&u!==e?`<a class="case__next" href="${f}work/${u.slug}/" data-cursor="Next">
      <p class="mono kicker">Next experiment</p>
      <span class="case__next-client">${s(u.client)} <i>→</i></span>
      <span class="case__next-media">${i(u.media.find(e=>e.id===u.cover)||u.media.find(e=>e.type===`image`)||u.media[0],{small:!0,alt:``})}</span>
    </a>`:``}

    <footer class="case__foot mono">
      <a href="mailto:${c.email}">${c.email}</a>
      <a href="${c.whatsapp}" target="_blank" rel="noopener">WhatsApp the lab</a>
      <a href="${f}#archive">All work</a>
    </footer>`;let O=p(`.case__plates`),k=e=>!P&&e.length<3&&e.every(y),A=e=>k(e)?` style="width:${(e.length/3*100).toFixed(2)}%;margin-inline:auto"`:``,j=(e,t)=>e.w/e.h*(k(t)?t.length/t.reduce((e,t)=>e+t.w/t.h,0):1),M=()=>{O.innerHTML=S(T,innerWidth<760?1.25:2.7).map(e=>`<div class="case__row"${A(e)}>${e.map(t=>`<figure class="case__plate" data-i="${E.indexOf(t)}" data-cursor="View" style="flex:${j(t,e).toFixed(3)} 1 0;aspect-ratio:${t.w}/${t.h}">
      ${l(t,{alt:t.label})}<figcaption class="mono">Fig. ${m(E.indexOf(t)+1)}${t.caption?` · ${s(t.caption)}`:``}${t.audio?` · open for sound`:``}</figcaption></figure>`).join(``)}</div>`).join(``),N()},N=n(document),P=innerWidth<760;M(),addEventListener(`resize`,()=>{innerWidth<760!==P&&(P=!P,M())}),p(`#case`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-i]`);t&&d(E,+t.dataset.i)}),C()}function b(e,t){return`<div><dt>${e}</dt><dd>${s(t)}</dd></div>`}function x(e){let t=new Map;for(let n of e)n.doc&&t.set(n.doc,[...t.get(n.doc)||[],n]);for(let[e,n]of t)n.length<3&&t.delete(e);return t}function S(e,t){let n=[],r=[],i=0,a=!1;for(let o of e){let e=o.w/o.h;if(e>1.9&&t>2){r.length&&n.push(r),n.push([o]),r=[],i=0;continue}r.push(o),i+=e,(i>=(a?t*1.25:t)||r.length===3)&&(n.push(r),r=[],i=0,a=!a)}return r.length&&n.push(r),n}function C(){document.querySelectorAll(`.case__doc-strip`).forEach(e=>{let t=0,n=0,r=!1,i=!1;e.addEventListener(`pointerdown`,a=>{a.pointerType===`mouse`&&(r=!0,i=!1,t=a.clientX,n=e.scrollLeft)}),addEventListener(`pointermove`,a=>{if(!r)return;let o=a.clientX-t;Math.abs(o)>4&&(i=!0),e.scrollLeft=n-o}),addEventListener(`pointerup`,()=>{r=!1}),e.addEventListener(`click`,e=>{i&&(e.stopPropagation(),e.preventDefault())},!0)})}var w=new t({lerp:h?1:.1,smoothWheel:!h});new MutationObserver(()=>document.documentElement.classList.contains(`is-locked`)?w.stop():w.start()).observe(document.documentElement,{attributes:!0,attributeFilter:[`class`]});var T=u(),E=p(`#tubeFill`),D=performance.now();function O(e){let t=Math.min(.05,(e-D)/1e3);D=e,w.raf(e);let n=document.documentElement.scrollHeight-innerHeight;E.style.height=`calc(${(w.scroll/Math.max(1,n)*100).toFixed(2)}% - 4px)`;let r=document.querySelector(`.case__hero:not(.case__hero--reel) > *`);if(r&&!h){let e=r.parentElement.getBoundingClientRect(),t=Math.min(1,Math.max(0,-e.top/innerHeight));r.style.transform=`scale(${1.12-t*.12}) translateY(${t*6}%)`}T(t),requestAnimationFrame(O)}requestAnimationFrame(O);