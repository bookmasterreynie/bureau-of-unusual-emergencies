(() => {
  'use strict';
  const emergencies = window.BUREAU_EMERGENCIES || [];
  const artifacts = window.BUREAU_ARTIFACTS || [];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const monthKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`; };
  const monthLabel = () => new Intl.DateTimeFormat(undefined,{month:'long',year:'numeric'}).format(new Date());
  const storage = {
    getEmail(){ try{return localStorage.getItem('bue.member.email.v1') || '';}catch{return '';} },
    setEmail(email){ try{localStorage.setItem('bue.member.email.v1',email);}catch{} },
    getRedemption(){ try{return JSON.parse(localStorage.getItem('bue.member.redemption.v1') || 'null');}catch{return null;} },
    setRedemption(record){ try{localStorage.setItem('bue.member.redemption.v1',JSON.stringify(record));}catch{} }
  };

  function setupNavigation(){
    const toggle=$('[data-menu-toggle]'), nav=$('[data-main-nav]');
    if(toggle && nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
    const year=$('[data-year]'); if(year) year.textContent=String(new Date().getFullYear());
    const random=$('[data-random-case]'); if(random){random.addEventListener('click',()=>{if(!emergencies.length)return;const item=emergencies[Math.floor(Math.random()*emergencies.length)];location.href=random.dataset.randomCase+`?id=${encodeURIComponent(item.id)}`;});}
  }

  function caseCard(item, prefix='case.html'){
    return `<a class="case-card" href="${prefix}?id=${encodeURIComponent(item.id)}">
      <div class="card-top"><span class="case-icon" aria-hidden="true">${esc(item.icon)}</span><span class="pill ${item.severity==='Safety concern'?'red':''}">${esc(item.severity)}</span></div>
      <div class="micro">${esc(item.ref)} / ${esc(item.category)}</div>
      <h3>${esc(item.title)}</h3><p>${esc(item.short)}</p>
      <div class="card-bottom"><span>${esc(item.level)}</span><span class="arrow" aria-hidden="true">↗</span></div>
    </a>`;
  }

  function homePage(){
    const target=$('[data-home-featured]');
    if(target){target.innerHTML=emergencies.filter(e=>e.featured).slice(0,3).map(e=>caseCard(e,'emergencies/case.html')).join('');}
    const count=$('[data-case-count]');if(count)count.textContent=String(emergencies.length).padStart(2,'0');
    const artifactCount=$('[data-artifact-count]');if(artifactCount)artifactCount.textContent=String(artifacts.length).padStart(2,'0');
  }

  function emergenciesPage(){
    const list=$('[data-emergency-list]'), input=$('[data-emergency-search]'), filters=$('[data-category-filters]'), count=$('[data-result-count]');
    if(!list)return;
    const categories=['All files',...new Set(emergencies.map(e=>e.category))];
    let active='All files', query='';
    if(filters){filters.innerHTML=categories.map((c,i)=>`<button class="filter-btn ${i===0?'active':''}" type="button" data-filter="${esc(c)}">${esc(c)}</button>`).join('');
      filters.addEventListener('click',e=>{const btn=e.target.closest('[data-filter]');if(!btn)return;active=btn.dataset.filter;$$('[data-filter]',filters).forEach(b=>b.classList.toggle('active',b===btn));render();});}
    if(input)input.addEventListener('input',()=>{query=input.value.trim().toLowerCase();render();});
    function render(){const filtered=emergencies.filter(item=>(active==='All files'||item.category===active)&&(!query||[item.title,item.short,item.category,item.ref,item.reasoning].join(' ').toLowerCase().includes(query)));list.innerHTML=filtered.length?filtered.map(e=>caseCard(e,'case.html')).join(''):'<div class="empty-state" style="grid-column:1/-1"><strong>No matching case file.</strong><br>Try a different term or remove a filter. The Bureau is not hiding it. Probably.</div>';if(count)count.textContent=`${filtered.length} OF ${emergencies.length} FILES DISPLAYED`;}
    render();
  }

  function diagram(type){
    const common=`<svg viewBox="0 0 680 280" role="img" aria-label="Illustrated incident diagram" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#c9bea8"/></pattern></defs><rect width="680" height="280" rx="14" fill="url(#dots)"/>`;
    const end='</svg>';
    const drawings={
      usb:`<g transform="translate(90 54)"><rect x="0" y="50" width="205" height="100" rx="12" fill="#34494d"/><rect x="170" y="68" width="55" height="64" rx="6" fill="#19282b"/><rect x="183" y="83" width="29" height="34" rx="3" fill="#d2c7b2"/><path d="M226 100H360" stroke="#d65c37" stroke-width="9" stroke-linecap="round"/><rect x="350" y="70" width="115" height="60" rx="10" fill="#c8c0b2" stroke="#19282b" stroke-width="4"/><rect x="364" y="83" width="87" height="34" rx="5" fill="#19282b"/><path d="M411 83V117" stroke="#d65c37" stroke-width="5"/><path d="M355 48L373 28L391 48" fill="none" stroke="#d65c37" stroke-width="4"/><text x="0" y="185" font-size="15" font-family="DM Mono, monospace" fill="#526166">PORT</text><text x="365" y="185" font-size="15" font-family="DM Mono, monospace" fill="#526166">ALIGN BEFORE INSERTION</text></g><path d="M510 82l25 25-25 25" fill="none" stroke="#d65c37" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><text x="500" y="165" font-size="13" font-family="DM Mono, monospace" fill="#526166">NO FORCE</text>`,
      goose:`<g transform="translate(130 38)"><path d="M160 150c-48 2-76-23-75-55 1-29 27-50 63-48 20 1 35 12 44 31 8 17 2 34-12 46l-20 26Z" fill="#f7f4eb" stroke="#19282b" stroke-width="5"/><path d="M184 105c-4-32 1-62 24-83 12-11 29-13 41-5 11 8 11 23 1 33l-24 24" fill="none" stroke="#19282b" stroke-width="13" stroke-linecap="round"/><path d="M242 20l30 8-28 10" fill="#d65c37" stroke="#19282b" stroke-width="3"/><circle cx="247" cy="13" r="3.5" fill="#19282b"/><path d="M112 151l-18 34m64-32 3 32" stroke="#c39a54" stroke-width="7" stroke-linecap="round"/><path d="M300 152l105-10 26 33-118 0Z" fill="#c97d49" stroke="#19282b" stroke-width="4"/><path d="M313 149l26-35 21 37" fill="#6c955c" stroke="#19282b" stroke-width="3"/><text x="30" y="230" fill="#526166" font-size="14" font-family="DM Mono, monospace">GIVE THE BIRD SPACE</text><path d="M430 65c30 0 45 14 45 32" fill="none" stroke="#d65c37" stroke-width="4" stroke-dasharray="6 8"/><path d="M464 89l12 11 7-15" fill="none" stroke="#d65c37" stroke-width="4"/>`,
      sink:`<g transform="translate(100 38)"><path d="M40 40h365l-30 42H70Z" fill="#f7f4eb" stroke="#19282b" stroke-width="5"/><path d="M72 82h302v60c0 34-28 62-62 62H134c-34 0-62-28-62-62Z" fill="#d4ded9" stroke="#19282b" stroke-width="5"/><circle cx="223" cy="167" r="17" fill="#19282b"/><circle cx="223" cy="167" r="8" fill="#c39a54"/><path d="M218 8c-20 23-20 35 0 43 19-8 19-20 0-43Z" fill="#71a7ad" stroke="#19282b" stroke-width="3"/><path d="M223 51v80" stroke="#71a7ad" stroke-width="5" stroke-dasharray="7 7"/><rect x="269" y="111" width="69" height="31" rx="5" fill="#e8d9a6" stroke="#19282b" stroke-width="3" transform="rotate(-13 269 111)"/><text x="55" y="236" fill="#526166" font-size="14" font-family="DM Mono, monospace">STOP WATER • DO NOT REACH INTO DISPOSAL</text></g>`,
      wave:`<g transform="translate(90 36)" stroke="#19282b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="120" cy="83" r="37" fill="#e8c5a5"/><path d="M72 219v-46c0-34 21-56 48-56s48 22 48 56v46" fill="#6b8790"/><path d="M135 131l45-57 20-20" fill="none"/><path d="M200 54l-2-28 24-13 16 14-12 20" fill="#e8c5a5"/><path d="M200 54l22 6" fill="none"/><path d="M350 219v-46c0-34 21-56 48-56s48 22 48 56v46" fill="#b3a38b"/><circle cx="398" cy="83" r="37" fill="#e8c5a5"/><path d="M365 81l8-6m42 6 8-6"/><path d="M280 44c19-18 44-18 62 0m-51-21c15-12 31-12 45 0" fill="none" stroke="#d65c37" stroke-width="4"/><text x="260" y="244" fill="#526166" stroke="none" font-size="14" font-family="DM Mono, monospace">ACKNOWLEDGE. CONTINUE. RECOVER.</text></g>`,
      chat:`<g transform="translate(100 45)"><rect x="10" y="0" width="190" height="160" rx="16" fill="#fffdf7" stroke="#19282b" stroke-width="4"/><rect x="32" y="25" width="145" height="18" rx="7" fill="#e7dfcf"/><rect x="32" y="57" width="117" height="18" rx="7" fill="#d65c37"/><rect x="32" y="89" width="145" height="18" rx="7" fill="#e7dfcf"/><path d="M65 161l-20 25 49-25" fill="#fffdf7" stroke="#19282b" stroke-width="4"/><path d="M260 88h77" stroke="#d65c37" stroke-width="5" stroke-dasharray="7 8"/><path d="M325 73l18 15-18 15" fill="none" stroke="#d65c37" stroke-width="5"/><rect x="370" y="0" width="190" height="160" rx="16" fill="#fffdf7" stroke="#19282b" stroke-width="4"/><rect x="392" y="25" width="145" height="18" rx="7" fill="#d65c37"/><rect x="392" y="57" width="117" height="18" rx="7" fill="#e7dfcf"/><rect x="392" y="89" width="145" height="18" rx="7" fill="#e7dfcf"/><path d="M500 161l20 25-49-25" fill="#fffdf7" stroke="#19282b" stroke-width="4"/><text x="20" y="230" fill="#526166" font-size="14" font-family="DM Mono, monospace">CHECK THE RECIPIENT BEFORE SENDING</text></g>`,
      printer:`<g transform="translate(135 40)"><rect x="75" y="0" width="230" height="75" rx="8" fill="#fffdf7" stroke="#19282b" stroke-width="5"/><path d="M105 20h170v33H105Z" fill="#e7dfcf"/><rect x="35" y="70" width="310" height="142" rx="20" fill="#87989a" stroke="#19282b" stroke-width="5"/><rect x="93" y="120" width="190" height="72" rx="5" fill="#f7f4eb" stroke="#19282b" stroke-width="4"/><path d="M117 146h132m-132 18h85" stroke="#c7bda9" stroke-width="6"/><path d="M345 121h55" stroke="#d65c37" stroke-width="5"/><path d="M388 106l18 15-18 15" fill="none" stroke="#d65c37" stroke-width="5"/><text x="40" y="247" fill="#526166" font-size="14" font-family="DM Mono, monospace">FOLLOW THE MODEL'S ACCESS INSTRUCTIONS</text></g>`,
      microwave:`<g transform="translate(110 45)"><rect x="20" y="12" width="430" height="170" rx="18" fill="#53666a" stroke="#19282b" stroke-width="5"/><rect x="43" y="35" width="310" height="125" rx="10" fill="#e7e2d7" stroke="#19282b" stroke-width="4"/><rect x="365" y="38" width="65" height="42" rx="7" fill="#f3eddf" stroke="#19282b" stroke-width="3"/><circle cx="398" cy="120" r="20" fill="#e7dfcf" stroke="#19282b" stroke-width="4"/><path d="M160 121c-24-33 16-43 4-75m59 75c-19-30 14-45 6-72m48 72c-17-27 11-37 5-58" fill="none" stroke="#d65c37" stroke-width="7" stroke-linecap="round"/><path d="M490 20l18 34h-36Z" fill="#d65c37"/><text x="490" y="70" fill="#a94327" font-size="11" font-family="DM Mono, monospace" text-anchor="middle">ALARM</text><text x="35" y="232" fill="#526166" font-size="14" font-family="DM Mono, monospace">TURN OFF • KEEP DOOR CLOSED IF FLAME IS INSIDE</text></g>`
    };
    return common+(drawings[type]||drawings.usb)+end;
  }

  function casePage(){
    const root=$('[data-case-content]');if(!root)return;
    const id=new URLSearchParams(location.search).get('id');
    const item=emergencies.find(e=>e.id===id);
    if(!item){root.innerHTML='<div class="error-panel"><div class="eyebrow">FILE NOT FOUND</div><h1>That case is not in our records.</h1><p class="muted">The Bureau recommends returning to the index. The filing cabinet is only so large.</p><a class="btn" href="./index.html">Return to case index</a></div>';return;}
    document.title=`${item.title} | Bureau of Unusual Emergencies`;
    root.innerHTML=`<div class="container"><div class="case-title-block"><div class="breadcrumb"><a href="../index.html">Home</a><span>/</span><a href="./index.html">Emergency index</a><span>/</span><span>${esc(item.ref)}</span></div><div class="section-kicker">${esc(item.category)} / Official case file</div><h1>${esc(item.title)}</h1><p class="lead">${esc(item.short)}</p><div class="case-meta"><span class="pill">${esc(item.ref)}</span><span class="pill ${item.severity==='Safety concern'?'red':''}">${esc(item.severity)}</span><span class="pill">${esc(item.level)}</span></div></div>
      <div class="case-layout"><main class="case-main"><div class="diagram-panel"><div class="diagram-title"><span>Incident schematic</span><span>FIG. 01 / NOT TO SCALE</span></div>${diagram(item.visual)}</div>
      <section class="case-section"><div class="eyebrow">01 / Situation report</div><h2>What happened</h2><p>${esc(item.intro)}</p><hr class="rule"><div class="micro">Likely contributing circumstances</div><p>${esc(item.trigger)}</p></section>
      <section class="case-section"><div class="eyebrow">02 / Response protocol</div><h2>What to do</h2>${item.response.map((step,i)=>`<div class="response-step"><div class="step-number">${String(i+1).padStart(2,'0')}</div><div><h3>${esc(step.title)}</h3><p>${esc(step.body)}</p><div class="why-note"><strong>Why this works:</strong> ${esc(step.why)}</div></div></div>`).join('')}</section>
      <section class="case-section"><div class="eyebrow">03 / Things not to do</div><h2>Prohibited improvisations</h2><ul class="avoid-list">${item.avoid.map(a=>`<li>${esc(a)}</li>`).join('')}</ul></section>
      <section class="case-section"><div class="eyebrow">04 / Incident analysis</div><h2>Why might someone do this?</h2><p>${esc(item.reasoning)}</p><h3 style="font:700 16px var(--sans);margin-top:22px">Prevention and future readiness</h3><p>${esc(item.prevention)}</p></section>
      <div class="notice-strip"><div class="notice-icon">i</div><p><strong>Scope note:</strong> This is general informational and satirical guidance, not a substitute for professional advice or emergency services. Where a situation becomes genuinely unsafe, prioritize safety and contact the appropriate help.</p></div>
      </main><aside class="case-side"><div class="side-card"><div class="eyebrow">Bureau classification</div><h3>Incident summary</h3><div class="side-stat"><span>Reference</span><span>${esc(item.ref)}</span></div><div class="side-stat"><span>Department</span><span>${esc(item.category)}</span></div><div class="side-stat"><span>Severity</span><span>${esc(item.severity)}</span></div><div class="side-stat"><span>Protocol</span><span>${esc(item.level)}</span></div><p style="margin:15px 0 0">This file is an informational guide. It is not an emergency dispatch service.</p></div><div class="sidebar-links"><h3>Related records</h3>${emergencies.filter(e=>e.id!==item.id).slice(0,4).map(e=>`<a href="case.html?id=${encodeURIComponent(e.id)}">${esc(e.title)} <span class="arrow">↗</span></a>`).join('')}<a href="./index.html">View all case files →</a></div></aside></div></div>`;
  }

  function artifactIcon(kind){
    if(kind==='certificate')return `<svg viewBox="0 0 220 110" aria-hidden="true"><rect x="35" y="9" width="150" height="91" rx="3" fill="#fbf6e9" stroke="#19282b" stroke-width="3"/><rect x="42" y="16" width="136" height="77" fill="none" stroke="#d65c37" stroke-width="2"/><path d="M70 38h80M80 50h60M91 66h38" stroke="#c8bda9" stroke-width="3"/><circle cx="110" cy="79" r="8" fill="#d65c37"/></svg>`;
    if(kind==='image')return `<svg viewBox="0 0 220 110" aria-hidden="true"><rect x="31" y="11" width="158" height="87" rx="4" fill="#d9d0c0"/><path d="M51 80q13-48 53-51 30-4 45 20 15 20 18 31Z" fill="#7b8078" stroke="#19282b" stroke-width="3"/><path d="M64 76l42-43 28 42" fill="#aaa99b"/><path d="M31 88h158" stroke="#19282b" stroke-width="2"/></svg>`;
    if(kind==='report')return `<svg viewBox="0 0 220 110" aria-hidden="true"><path d="M60 8h90l20 20v75H60Z" fill="#fbf6e9" stroke="#19282b" stroke-width="3"/><path d="M150 8v22h20" fill="none" stroke="#19282b" stroke-width="3"/><path d="M78 45h74M78 57h74M78 69h58M78 81h67" stroke="#bdb4a4" stroke-width="4"/><path d="M78 24h42" stroke="#d65c37" stroke-width="5"/></svg>`;
    return `<svg viewBox="0 0 220 110" aria-hidden="true"><rect x="50" y="12" width="120" height="88" rx="5" fill="#d3a16e" stroke="#19282b" stroke-width="3"/><path d="M50 38h120M110 12v88" stroke="#8a603f" stroke-width="3"/><path d="M80 58h60" stroke="#f0d5ad" stroke-width="5"/></svg>`;
  }

  function artifactCard(item, membership=false){
    const action=membership?`<a class="btn orange" href="./membership.html?item=${encodeURIComponent(item.id)}">Choose this artifact <span aria-hidden="true">→</span></a>`:`<a class="btn secondary" href="./membership.html?item=${encodeURIComponent(item.id)}">View access details <span aria-hidden="true">→</span></a>`;
    return `<article class="artifact-card"><div class="artifact-visual">${artifactIcon(item.kind)}</div><div class="artifact-tag">${esc(item.ref)} / ${esc(item.tag)}</div><h3>${esc(item.title)}</h3><div class="micro">${esc(item.subtitle)}</div><p>${esc(item.description)}</p><div class="card-bottom"><span>${esc(item.format)} / ${esc(item.size)}</span><span>MONTHLY SELECTION</span></div>${action}</article>`;
  }
  function artifactsPage(){const list=$('[data-artifact-list]');if(list)list.innerHTML=artifacts.map(a=>artifactCard(a,false)).join('');}

  function membershipPage(){
    const form=$('[data-member-form]'), emailInput=$('[data-member-email]'), status=$('[data-member-status]'), options=$('[data-redeem-options]'), monthNode=$('[data-month-label]'), registered=$('[data-member-registered]'), emailNode=$('[data-saved-email]'), editButton=$('[data-edit-email]');
    if(!form||!options)return;
    if(monthNode)monthNode.textContent=monthLabel();
    let savedEmail=storage.getEmail();
    const chosenId=new URLSearchParams(location.search).get('item');
    function refresh(){
      savedEmail=storage.getEmail();
      const redemption=storage.getRedemption();
      const used=redemption&&redemption.month===monthKey();
      if(savedEmail){form.classList.add('hidden');if(registered)registered.classList.remove('hidden');if(emailNode)emailNode.textContent=savedEmail;}
      else{form.classList.remove('hidden');if(registered)registered.classList.add('hidden');}
      if(status){
        if(used){const a=artifacts.find(x=>x.id===redemption.artifactId);status.className='member-status';status.innerHTML=`<strong>Monthly selection recorded.</strong> You selected ${esc(a?a.title:'an artifact')} for ${esc(monthLabel())}. The next selection window begins next month.`;}
        else if(savedEmail){status.className='member-status';status.innerHTML=`<strong>Honorary registration active.</strong> You may select one artifact during ${esc(monthLabel())}. No payment or email verification is involved.`;}
        else{status.className='member-status hidden';}
      }
      options.innerHTML=artifacts.map(item=>{
        const isChosen=chosenId===item.id;
        let label='Download this artifact';let disabled=!savedEmail||!!used;
        if(used)label='Monthly selection used'; else if(!savedEmail)label='Register to unlock';
        return `<div class="redeem-option"><div class="artifact-tag">${esc(item.ref)} / ${esc(item.format)}</div><h4>${esc(item.title)}</h4><p>${esc(item.description)}</p><button class="btn ${isChosen?'orange':'secondary'}" type="button" data-redeem="${esc(item.id)}" ${disabled?'disabled':''}>${esc(label)}</button></div>`;
      }).join('');
      $$('[data-redeem]',options).forEach(btn=>btn.addEventListener('click',()=>redeem(btn.dataset.redeem)));
    }
    function redeem(id){
      const redemption=storage.getRedemption();
      if(!storage.getEmail()){if(status){status.className='member-status warning';status.textContent='Please register your email address first.';}return;}
      if(redemption&&redemption.month===monthKey()){refresh();return;}
      const item=artifacts.find(a=>a.id===id);if(!item)return;
      storage.setRedemption({month:monthKey(),artifactId:item.id,redeemedAt:new Date().toISOString()});
      refresh();
      const anchor=document.createElement('a');anchor.href=`downloads/${encodeURIComponent(item.file)}`;anchor.download=item.file;anchor.hidden=true;document.body.appendChild(anchor);anchor.click();anchor.remove();
    }
    form.addEventListener('submit',e=>{e.preventDefault();const email=(emailInput.value||'').trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){emailInput.setAttribute('aria-invalid','true');emailInput.focus();return;}storage.setEmail(email);emailInput.removeAttribute('aria-invalid');refresh();});
    if(editButton)editButton.addEventListener('click',()=>{form.classList.remove('hidden');if(registered)registered.classList.add('hidden');if(emailInput){emailInput.value=storage.getEmail();emailInput.focus();}});
    refresh();
  }

  function suggestionsPage(){
    const form=$('[data-suggestion-form]'), status=$('[data-suggestion-status]'), copyBtn=$('[data-copy-suggestion]');if(!form)return;
    function values(){return {title:($('#suggestion-title')?.value||'').trim(),detail:($('#suggestion-detail')?.value||'').trim(),sender:($('#suggestion-sender')?.value||'').trim()};}
    function draft(){const v=values();return `Incident Documentation Proposal\n\nIncident: ${v.title||'[please describe the incident]'}\n\nAdditional details:\n${v.detail||'[no additional details supplied]'}\n\nContact email (optional): ${v.sender||'Not supplied'}\n\nSubmitted to the Bureau of Unusual Emergencies.`;}
    if(copyBtn)copyBtn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(draft());if(status){status.className='member-status';status.textContent='Email draft copied. Paste it into a message to the Bureau inbox.';}}catch{if(status){status.className='member-status warning';status.textContent='Clipboard access is unavailable in this browser. Select and copy the email draft below.';}}});
    form.addEventListener('submit',e=>{e.preventDefault();const v=values();if(!v.title){$('#suggestion-title')?.focus();return;}const recipient=(window.BUREAU_CONFIG?.suggestionEmail||'').trim();if(!recipient){if(status){status.className='member-status warning';status.innerHTML='The Bureau inbox has not been configured yet. The site owner must add an address in <code>assets/js/config.js</code>. You can still use the copy button to prepare the message.';}return;}const subject=encodeURIComponent(`Incident suggestion: ${v.title}`);const body=encodeURIComponent(draft());window.location.href=`mailto:${encodeURIComponent(recipient)}?subject=${subject}&body=${body}`;if(status){status.className='member-status';status.textContent='Your email application should open with the suggestion prepared. Review it and press Send.';}});
    const preview=$('[data-email-preview]');if(preview){['suggestion-title','suggestion-detail','suggestion-sender'].forEach(id=>{const el=$('#'+id);el?.addEventListener('input',()=>{preview.textContent=draft();});});preview.textContent=draft();}
  }

  document.addEventListener('DOMContentLoaded',()=>{
    setupNavigation();homePage();emergenciesPage();casePage();artifactsPage();membershipPage();suggestionsPage();
  });
})();
