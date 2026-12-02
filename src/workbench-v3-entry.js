import "./app.js";

/* View-only navigation adapter: one source of truth remains src/app.js.
   No device, quiz, LAB or CASE handlers are redefined. */
(function(){
 const root=document.body;
 const types=new Set(['concepts','quiz','lab','case','review']);
 function applyLessonView(view){
  if(!types.has(view)&&!['help','circuit','alarm'].includes(view))return;
  root.dataset.lessonView=view;
  const title=document.getElementById('wb3-learning-title');
  const link=document.querySelector('.learning-quick-nav [data-learning-jump="'+view+'"]');
  if(title)title.textContent=link?link.textContent.trim():({help:'설정·장비 도움말',circuit:'호흡 회로',alarm:'알람 학습'})[view]||title.textContent;
  document.querySelectorAll('[data-learning-jump]').forEach(a=>{
   const active=a.dataset.learningJump===view;
   a.dataset.wbActive=String(active);
   if(active)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');
  });
 }
 applyLessonView('concepts');
 document.addEventListener('wb-lesson-view',e=>applyLessonView(e.detail));
 // Capture first, so the canonical app navigation handler sees the target as visible.
 document.addEventListener('click',function(e){
  const jump=e.target.closest('[data-learning-jump]');
  if(jump&&types.has(jump.dataset.learningJump))applyLessonView(jump.dataset.learningJump);
  const review=e.target.closest('[data-review-target]');
  if(review&&types.has(review.dataset.reviewTarget))applyLessonView(review.dataset.reviewTarget);
  const quizRoute=e.target.closest('[data-wb-lesson-target]');
  if(quizRoute)applyLessonView(quizRoute.dataset.wbLessonTarget);
  if(e.target.closest('.core-return-button'))applyLessonView('quiz');
  if(e.target.closest('#lab-start'))applyLessonView('lab');
  if(e.target.closest('#tab-case,.learning-next-actions button[data-review-target="case"]'))applyLessonView('case');
 },true);
 // Visual anchor navigation may open a concept without going via the quick nav.
 // This handler operates on visual state only and does not touch any lesson data.
 const observer=new MutationObserver(()=>{
  const tab=document.getElementById('tab-core');
  const a=document.querySelector('.learning-quick-nav a[data-wb-active="true"]');
  const caseTab=document.getElementById('tab-case');
  if(caseTab?.getAttribute('aria-selected')==='true'&&a?.dataset.learningJump!=='case')applyLessonView('case');
  else if(tab?.getAttribute('aria-selected')==='true'&&a?.dataset.learningJump==='case')applyLessonView('concepts');
 });
 const tab=document.getElementById('tab-core');
 if(tab)observer.observe(tab,{attributes:true,attributeFilter:['aria-selected']});
})();

/* V3 presentation coordinator. Never owns device settings, B+ quiz answers,
   case choices, waveform generation, or modal confirmation state. */
(()=>{
 'use strict';
 const root=document.body;
 const byId=id=>document.getElementById(id);
 const setButtonState=(selector,property,value)=>document.querySelectorAll(selector).forEach(button=>{
  button.setAttribute('aria-pressed',String(button.dataset[property]===value));
 });
 const tools=byId('mobile-tools');
 const layoutMenu=document.querySelector('.wb3-layout');
 const moreMenu=document.querySelector('.wb3-more');
 if(tools)tools.open=false;
 root.dataset.wb3Level='basic';
 root.dataset.wb3Layout='balanced';
 root.dataset.wb3ExtraSettings='false';
 root.dataset.wb3AllMonitors='false';
 root.dataset.wb3MobilePanel='learning';
 function adjustLayout(mode){
  if(!['balanced','device','study','study-only'].includes(mode))return;
  root.dataset.wb3Layout=mode;
  setButtonState('[data-wb3-layout]','wb3Layout',mode);
  if(layoutMenu)layoutMenu.open=false;
 }
 function setLevel(level){
  if(!['basic','detail'].includes(level))return;
  root.dataset.wb3Level=level;
  setButtonState('[data-wb3-level]','wb3Level',level);
  document.dispatchEvent(new Event("wb3-level-change"));
  const extras=byId('wb3-settings-expand');
  if(extras)extras.hidden=level==='detail';
  const all=byId('wb3-monitor-expand');
  if(all)all.hidden=level==='detail';
  updateLabels();
 }
 function updateLabels(){
  const basic=root.dataset.wb3Level==='basic';
  const extra=root.dataset.wb3ExtraSettings==='true';
  const monitors=root.dataset.wb3AllMonitors==='true';
  const x=byId('wb3-settings-expand');
  if(x){x.textContent=extra?'추가 설정 3개 접기':'추가 설정 3개 보기 · Tᵢ / PS / V-TRIG';x.setAttribute('aria-expanded',String(extra));x.hidden=!basic;}
  const m=byId('wb3-monitor-expand');
  if(m){m.textContent=monitors?'핵심 지표만 보기':'전체 지표 7개 보기';m.setAttribute('aria-expanded',String(monitors));m.hidden=!basic;}
  const mobile=byId('wb3-mobile-switch');
  if(mobile){const device=root.dataset.wb3MobilePanel==='device';mobile.textContent=device?'학습 보기':'장비 보기';mobile.setAttribute('aria-controls',device?'learning-panel':'device-panel');mobile.setAttribute('aria-pressed',String(device));}
 }
 function mobilePanel(panel){
  if(!['device','learning'].includes(panel))return;
  root.dataset.wb3MobilePanel=panel;
  updateLabels();
  if(matchMedia('(max-width:1100px)').matches)window.scrollTo({top:0,behavior:'instant'});
 }
 function migrateModelNotes(){
  const notes=[];
  for(const p of document.querySelectorAll('#core-learning-content .core-concept-body p')){
   const strong=p.querySelector('strong');
   if(strong&&strong.textContent.trim().startsWith('이 앱의 자료 구분')){
    p.classList.add('wb3-meta-note');
    const text=p.textContent.replace(/^이 앱의 자료 구분\s*·?\s*/,'').trim();
    if(text)notes.push(text);
   }
  }
  return notes;
 }
 function updateManualGuide(){
  const target=byId('manual-dialog-body');
  if(!target||target.querySelector('.wb3-manual-guide'))return;
  const notes=migrateModelNotes();
  const box=document.createElement('section');box.className='wb3-manual-guide';
  box.innerHTML='<h3>화면 사용법 · V3</h3><p><b>학습 수준</b>: 기본은 간호대학 3학년을 위한 핵심 표시값·설정 4개를 먼저 보여주며, 상세는 7개 전체와 독립 심화 형성평가 6문항, LAB 추가 해석 과제를 보여줘. 기본 10문항과 심화 평가의 진행은 따로 유지돼.</p><p><b>화면 배치</b>: 개념·형성평가·LAB·CASE 전환 시 패널 너비는 유지돼. 데스크톱에서는 화면 배치 메뉴로 좌·우 패널의 너비만 조절할 수 있어. 모바일에서는 장비 보기와 학습 보기로 전환해.</p>';
  if(notes.length){
   const details=document.createElement('details');
   const summary=document.createElement('summary');summary.textContent='개념별 시뮬레이션 구현 범위';details.append(summary);
   const list=document.createElement('ul');notes.forEach(text=>{const li=document.createElement('li');li.textContent=text;list.append(li);});details.append(list);box.append(details);
  }
  target.prepend(box);
 }
 migrateModelNotes();
 function closeOutside(event){
  const target=event.target;
  if(layoutMenu&&layoutMenu.open&&!layoutMenu.contains(target))layoutMenu.open=false;
  if(moreMenu&&moreMenu.open&&!moreMenu.contains(target))moreMenu.open=false;
  if(tools&&tools.open&&!tools.contains(target))tools.open=false;
 }
 document.addEventListener('click',event=>{
  const target=event.target;
  const level=target.closest('button[data-wb3-level]');
  if(level){setLevel(level.dataset.wb3Level);return;}
  const layout=target.closest('button[data-wb3-layout]');
  if(layout){adjustLayout(layout.dataset.wb3Layout);return;}
  if(target.closest('#wb3-settings-expand')){root.dataset.wb3ExtraSettings=String(root.dataset.wb3ExtraSettings!=='true');updateLabels();return;}
  if(target.closest('#wb3-monitor-expand')){root.dataset.wb3AllMonitors=String(root.dataset.wb3AllMonitors!=='true');updateLabels();return;}
  if(target.closest('#wb3-mobile-switch')){mobilePanel(root.dataset.wb3MobilePanel==='device'?'learning':'device');return;}
  if(target.closest('#mobile-learning-back')){mobilePanel('learning');return;}
  // Device education shortcuts actually reveal the learning surface on narrow screens.
  if(target.closest('#device-panel .device-help,#device-panel .help,#shortcut-help,#shortcut-circuit')){
    if(matchMedia('(max-width:1100px)').matches){mobilePanel('learning');const heading=byId('wb3-learning-title');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}}
  }
  if(target.closest('#wb3-open-reading')){byId('open-reading')?.click();tools.open=false;return;}
  if(target.closest('#open-manual')){updateManualGuide();return;}
  const extra=target.closest('[data-wb3-open-tab]');
  if(extra){const ref=byId('tab-'+extra.dataset.wb3OpenTab);if(ref){
    if(ref.closest('#extra-learning'))byId('extra-learning').open=true;
    ref.click();
    document.querySelectorAll('.learning-quick-nav a').forEach(a=>{a.dataset.wbActive='false';a.removeAttribute('aria-current');});
    const label=byId('wb3-learning-title');if(label)label.textContent=extra.textContent.trim();
    moreMenu.open=false;mobilePanel('learning');
   }return;}
  const jump=target.closest('[data-learning-jump]');
  if(jump){const title=byId('wb3-learning-title');if(title)title.textContent=jump.textContent.trim();if(moreMenu)moreMenu.open=false;}
  closeOutside(event);
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){
  if(layoutMenu)layoutMenu.open=false;
  if(moreMenu)moreMenu.open=false;
  if(tools)tools.open=false;
 }});
 if(byId('wb3-settings-expand'))byId('wb3-settings-expand').setAttribute('aria-controls','settings');
 if(byId('wb3-monitor-expand'))byId('wb3-monitor-expand').setAttribute('aria-controls','monitor');
 setLevel('basic');adjustLayout('balanced');updateLabels();
})();
