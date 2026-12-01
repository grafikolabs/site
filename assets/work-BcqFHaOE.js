import{t as e}from"./work-Cg4BHDCv.js";import{a as t,l as n,n as r,o as i,p as a,r as o,s,t as c,u as l}from"./media-CVMEGm1H.js";import{t as u}from"./lightbox-CsNuRtlS.js";var d=`/site/`,f=e=>document.querySelector(e),p=e=>String(e).padStart(2,`0`),m=matchMedia(`(prefers-reduced-motion: reduce)`).matches,h=new URLSearchParams(location.search).get(`slug`)||location.pathname.match(/work\/([^/]+)\/?$/)?.[1],g=e.projects.filter(e=>e.case),_=e.projects.find(e=>e.slug===h);document.querySelectorAll(`.nav__brand`).forEach(e=>{e.href=d,e.querySelector(`img`).src=`${d}brand/mark.svg`}),f(`#backLink`).href=`${d}#archive`,f(`.nav__cta`).href=`${d}#contact`,_?v(_):f(`#case`).innerHTML=`<section class="case__missing"><p class="mono kicker">Specimen not found</p>
    <h1 class="case__client">This experiment<br />isn't on file.</h1><a class="mono nav__cta" href="${d}#archive">Browse the archive</a></section>`;function v(e){let i=s[e.chapter]||{code:`—`,verb:``,label:``,accent:`#cde6ea`},a=g.indexOf(e),m=g[(a+1)%g.length];document.documentElement.style.setProperty(`--accent`,i.accent),document.title=`${e.client} — ${i.label||`Case study`} · Grafiko Labs`,f(`#navCode`).textContent=`EXP ${i.code} — ${i.verb}`,f(`#tubeLabel`).textContent=i.code;let h=b(e.media),_=e.media.filter(e=>!(e.doc&&h.has(e.doc))),v=e.media.find(t=>t.id===e.hero)||_.find(e=>e.type===`image`&&e.w>=e.h)||_[0],C=e=>e&&e.h>e.w,w=C(v)?[v,..._.filter(e=>e!==v&&C(e))].slice(0,innerWidth<760?1:3):[v].filter(Boolean),T=_.filter(e=>!w.includes(e)),E=[...w,...T,...[...h.values()].flat()];E.forEach((t,n)=>{t.label=`${e.client} — fig. ${p(n+1)}`});let D=e.disciplines.map(e=>l[e]||e);f(`#case`).innerHTML=`
    <header class="case__head">
      <p class="mono case__kicker reveal" style="--i:0">
        <span>EXP ${i.code} · ${r(i.verb)} — ${r(i.label)}</span>
        <span>${a>=0?`Case study ${p(a+1)} / ${p(g.length)}`:`Specimen`}</span>
      </p>
      <h1 class="case__client reveal" style="--i:1">${r(e.client)}</h1>
      ${e.headline?`<p class="case__headline reveal" style="--i:2">${r(e.headline)}</p>`:``}
      <dl class="case__facts mono reveal" style="--i:3">
        ${y(`Client`,e.client)}
        ${e.industry&&e.industry!==`unclear`&&e.industry!==`Various`?y(`Industry`,e.industry):``}
        ${y(`Disciplines`,D.join(`, `))}
        ${e.via?y(`Delivered via`,e.via):``}
        ${e.kind===`concept`||e.kind===`collection`?y(`Type`,e.kind===`concept`?`Self-initiated concept`:`Collection`):``}
        ${y(`Specimens`,p(E.length))}
      </dl>
    </header>

    ${C(v)?`<div class="case__hero case__hero--reel">${w.map((e,t)=>`<figure data-i="${t}" data-cursor="View">${o(e,{alt:e.label,eager:!0})}${e.caption?`<figcaption class="mono">${r(e.caption)}</figcaption>`:``}</figure>`).join(``)}</div>`:v?`<figure class="case__hero" data-i="0" data-cursor="View">${o(v,{alt:v.label,eager:!0})}</figure>`:``}

    ${e.intro?`<section class="case__intro">
      <p class="mono kicker">Observation</p>
      <p class="case__lede">${r(e.intro)}</p>
      <ul class="case__method mono">${D.map((e,t)=>`<li><span>${p(t+1)}</span>${r(e)}</li>`).join(``)}</ul>
    </section>`:``}

    <section class="case__plates" aria-label="Work"></section>

    ${[...h.entries()].map(([e,n])=>`
      <section class="case__doc">
        <p class="mono case__doc-label"><span>Document</span><span>${p(n.length)} pages · drag →</span></p>
        <div class="case__doc-strip" data-lenis-prevent-wheel>${n.map(e=>`<figure class="case__page" data-i="${E.indexOf(e)}" data-cursor="View">${t(e,{alt:e.label})}</figure>`).join(``)}</div>
      </section>`).join(``)}

    ${m&&m!==e?`<a class="case__next" href="${d}work/${m.slug}/" data-cursor="Next">
      <p class="mono kicker">Next experiment</p>
      <span class="case__next-client">${r(m.client)} <i>→</i></span>
      <span class="case__next-media">${t(m.media.find(e=>e.id===m.cover)||m.media.find(e=>e.type===`image`)||m.media[0],{small:!0,alt:``})}</span>
    </a>`:``}

    <footer class="case__foot mono">
      <a href="mailto:${n.email}">${n.email}</a>
      <a href="${n.whatsapp}" target="_blank" rel="noopener">WhatsApp the lab</a>
      <a href="${d}#archive">All work</a>
    </footer>`;let O=f(`.case__plates`),k=e=>!P&&e.length<3&&e.every(C),A=e=>k(e)?` style="width:${(e.length/3*100).toFixed(2)}%;margin-inline:auto"`:``,j=(e,t)=>e.w/e.h*(k(t)?t.length/t.reduce((e,t)=>e+t.w/t.h,0):1),M=()=>{O.innerHTML=x(T,innerWidth<760?1.25:2.7).map(e=>`<div class="case__row"${A(e)}>${e.map(t=>`<figure class="case__plate" data-i="${E.indexOf(t)}" data-cursor="View" style="flex:${j(t,e).toFixed(3)} 1 0;aspect-ratio:${t.w}/${t.h}">
      ${o(t,{alt:t.label})}<figcaption class="mono">Fig. ${p(E.indexOf(t)+1)}${t.caption?` · ${r(t.caption)}`:``}${t.audio?` · open for sound`:``}</figcaption></figure>`).join(``)}</div>`).join(``),N()},N=c(document),P=innerWidth<760;M(),addEventListener(`resize`,()=>{innerWidth<760!==P&&(P=!P,M())}),f(`#case`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-i]`);t&&u(E,+t.dataset.i)}),S()}function y(e,t){return`<div><dt>${e}</dt><dd>${r(t)}</dd></div>`}function b(e){let t=new Map;for(let n of e)n.doc&&t.set(n.doc,[...t.get(n.doc)||[],n]);for(let[e,n]of t)n.length<3&&t.delete(e);return t}function x(e,t){let n=[],r=[],i=0,a=!1;for(let o of e){let e=o.w/o.h;if(e>1.9&&t>2){r.length&&n.push(r),n.push([o]),r=[],i=0;continue}r.push(o),i+=e,(i>=(a?t*1.25:t)||r.length===3)&&(n.push(r),r=[],i=0,a=!a)}return r.length&&n.push(r),n}function S(){document.querySelectorAll(`.case__doc-strip`).forEach(e=>{let t=0,n=0,r=!1,i=!1;e.addEventListener(`pointerdown`,a=>{a.pointerType===`mouse`&&(r=!0,i=!1,t=a.clientX,n=e.scrollLeft)}),addEventListener(`pointermove`,a=>{if(!r)return;let o=a.clientX-t;Math.abs(o)>4&&(i=!0),e.scrollLeft=n-o}),addEventListener(`pointerup`,()=>{r=!1}),e.addEventListener(`click`,e=>{i&&(e.stopPropagation(),e.preventDefault())},!0)})}var C=new a({lerp:m?1:.1,smoothWheel:!m});new MutationObserver(()=>document.documentElement.classList.contains(`is-locked`)?C.stop():C.start()).observe(document.documentElement,{attributes:!0,attributeFilter:[`class`]});var w=i(),T=f(`#tubeFill`),E=performance.now();function D(e){let t=Math.min(.05,(e-E)/1e3);E=e,C.raf(e);let n=document.documentElement.scrollHeight-innerHeight;T.style.height=`calc(${(C.scroll/Math.max(1,n)*100).toFixed(2)}% - 4px)`;let r=document.querySelector(`.case__hero:not(.case__hero--reel) > *`);if(r&&!m){let e=r.parentElement.getBoundingClientRect(),t=Math.min(1,Math.max(0,-e.top/innerHeight));r.style.transform=`scale(${1.12-t*.12}) translateY(${t*6}%)`}w(t),requestAnimationFrame(D)}requestAnimationFrame(D);