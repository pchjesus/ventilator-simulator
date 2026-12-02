import './workbench-v3-entry.js';

/* UI-only decoration for existing workbench learning content.
 * Never edits source question data, answer/session state, device settings or labs. */

(function(){
  'use strict';
  const panel=document.getElementById('learning-panel');
  if(!panel)return;
  document.body.classList.add('wb4-interiors');
  const make=(tag,cls,text)=>{
    const el=document.createElement(tag);if(cls)el.className=cls;
    if(text!==undefined)el.textContent=text;return el;
  };
  const leading={
    concepts:['01 · 핵심 개념','핵심 정의와 간호 관찰을 함께 익혀. 카드를 누르면 원리·오개념·근거를 더 볼 수 있어.','6 TOPICS'],
    quiz:['02 · 기본 형성평가','개념과 설정·측정값의 차이를 확인해.','10 QUESTIONS'],
    lab:['03 · 파형 LAB','변화를 예상한 뒤 같은 축에서 기준·실험 파형을 비교해.','4 STAGES'],
    review:['05 · 복습','학습 결과를 확인하고 필요한 단계로 곧바로 돌아갈 수 있어.','REVIEW']
  };
  function addLead(root,key){
    if(!root||root.querySelector(':scope>.wb4-pane-lead'))return;
    const data=leading[key];if(!data)return;
    const head=make('div','wb4-pane-lead');
    const copy=make('div');copy.append(make('strong',null,data[0]),make('p',null,data[1]));
    head.append(copy,make('span','wb4-lead-mark',data[2]));
    root.prepend(head);
  }
  addLead(document.getElementById('core-learning-content'),'concepts');
  addLead(document.getElementById('core-labs'),'lab');
  addLead(document.getElementById('learning-review'),'review');
  function quizDecorate(){
    const root=document.getElementById('core-quiz-root');if(!root)return;
    addLead(root,'quiz');
    for(const button of root.querySelectorAll('.core-quiz-answer:not([data-wb4-ready])')){
      // Explicitly retain the original option text for accessibility and test selectors.
      const raw=button.textContent.trim();
      const match=/^([A-Z])\.\s*([\s\S]*)$/.exec(raw);
      if(!match)continue;
      button.dataset.wb4Ready='true';
      const number=make('span','wb4-choice-index',match[1]);number.setAttribute('aria-hidden','true');
      const copy=make('span','wb4-choice-copy',match[2]);
      button.replaceChildren(number,copy);
      button.setAttribute('aria-label',raw);
    }
    for(const feedback of root.querySelectorAll('.core-quiz-feedback:not([data-wb4-ready])')){
      feedback.dataset.wb4Ready='true';
      const explanations=feedback.querySelector('.core-quiz-explanations');
      if(!explanations)continue;
      const details=make('details','wb4-quiz-explanations');
      details.append(make('summary',null,'선택지별 해설과 오개념 자세히 보기'));
      explanations.replaceWith(details);details.append(explanations);
      if(document.body.dataset.wb3Level==='detail')details.open=true;
    }
  }
  function caseDecorate(){
    const root=document.getElementById('case-content');if(!root)return;
    if(root.querySelector('.case-card')&&!root.querySelector('.wb5-case-recommendation')){
      const note=make('p','wb5-case-recommendation');
      note.append(make('span','wb5-basic-recommendation','기본 CASE · 4개 사례에서 관찰과 보고를 연습해.'),make('span','wb5-detail-recommendation','상세 CASE · 같은 4개 사례의 자료 해석·판단·보고를 별도로 연습해. 기본 답안과 심화 답안은 각각 유지돼.'));
      root.prepend(note);
    }
    for(const card of root.querySelectorAll('.case-card:not([data-wb4-ready])')){
      card.dataset.wb4Ready='true';
      const objectives=card.querySelector(':scope>.case-objectives');
      if(!objectives)continue;
      const details=make('details','wb4-case-goals');
      details.append(make('summary',null,'학습 목표 '+objectives.children.length+'개 살펴보기'));
      objectives.replaceWith(details);details.append(objectives);
    }
  }
  const labStages=[['01','예상'],['02','관찰'],['03','해석'],['04','정리']];
  const lab=document.getElementById('core-labs');
  if(lab&&!lab.querySelector('.wb4-lab-track')){
    const ol=make('ol','wb4-lab-track');
    for(const [number,label] of labStages){const li=make('li');li.append(make('span',null,number),make('strong',null,label));ol.append(li);}
    const lead=lab.querySelector('.wb4-pane-lead');if(lead)lead.after(ol);else lab.prepend(ol);
  }
  function labTrack(){
    if(!lab)return;
    const root=lab.querySelector('#lab-workspace');
    let current=1;const phase=root?.dataset.labPhase;
    if(root&&!root.hidden){current=phase==='completed'?4:phase?.startsWith('interpret')?3:phase==='observation'?2:1;}
    const completed=phase==='completed'&&!root.hidden;
    for(const [index,li] of [...lab.querySelectorAll('.wb4-lab-track li')].entries()){
      if(index+1===current)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current');
      const done=(index+1<current||completed);li.dataset.done=String(done);const mark=done?'✓ 완료':index+1===current?'현재':'대기';if(li.querySelector('span').textContent!==mark)li.querySelector('span').textContent=mark;
    }
  }
  let queued=false;
  function schedule(){
    if(queued)return;queued=true;
    queueMicrotask(()=>{queued=false;quizDecorate();caseDecorate();labTrack();});
  }
  const quiz=document.getElementById('core-quiz-root'),cases=document.getElementById('case-content');
  if(quiz)new MutationObserver(schedule).observe(quiz,{childList:true,subtree:true});
  if(cases)new MutationObserver(schedule).observe(cases,{childList:true,subtree:true});
  const labWorkspace=document.getElementById('lab-workspace');
  if(labWorkspace)new MutationObserver(schedule).observe(labWorkspace,{attributes:true,attributeFilter:['hidden','data-lab-phase'],subtree:true});
  // Opening deeper resources is the student's own action: no state resets on mode change.
  schedule();
})();
