/** V3.4 optional advanced CASE track. Existing source cases and engines are read-only.
 * Educational inference, fictional records, clinical expert review pending. */
import {findCase,CASE_SOURCES} from "./preclinical-cases.js";
export const ADVANCED_CASE_TASKS=Object.freeze({
  "orientation": {
    "goal": "설정·측정·미확인 정보를 분류하고 인수인계 계획을 구성한다.",
    "steps": [
      [
        "자료 구분",
        "FiO₂ 40%, PEEP 5 cmH₂O와 앱의 상단 VTE·fTOT가 제시됐다. 현재 환자 상태에 대해 확실히 말할 수 있는 것은?",
        [
          "설정 수치는 공급 조건의 예시이고 상단 수치는 고정 예시다. 실제 환자 반응은 확인되지 않았다.",
          "설정과 상단 수치를 함께 보면 환자 환기 상태를 확인한 것으로 기록할 수 있다.",
          "FiO₂와 PEEP를 보면 현재 환자의 산소화 상태를 판단할 수 있다."
        ],
        0,
        "설정값과 고정 표시값은 실제 측정 결과가 아니야. 환자 상태는 직접 확인해야 해."
      ],
      [
        "추가 사정",
        "인수인계에서 환기와 산소화를 함께 평가하려면 어떤 자료 묶음이 가장 도움이 될까?",
        [
          "기계의 설정값과 모드 이름만 수집한다.",
          "현재 환자 호흡양상·산소화 추세, 실제 VTE·호흡수·기도압, 기도·회로 상태를 함께 확인한다.",
          "이전 환자의 정상 범위와 화면 예시값만 비교한다."
        ],
        1,
        "직접 사정과 실제 장비 자료를 연결하되 환자 상태와 측정 조건을 함께 확인해야 해."
      ],
      [
        "보고 구성",
        "아직 실제 환자 측정값이 없는 상태에서 인수인계할 내용으로 가장 적절한 것은?",
        [
          "예시 수치가 안정적으로 보여 환기 상태가 양호하다고 보고한다.",
          "현재 산소화 수치가 없으므로 환자 상태에는 문제가 없다고 보고한다.",
          "설정 예시는 확인했지만 환자 반응은 미확인이라고 구분하고, 지도자와 함께 필요한 사정 항목을 확인할 계획을 제시한다."
        ],
        2,
        "확인한 사실과 미확인 항목을 구분해 전달하면 고정 예시를 실제 기록으로 오인하지 않아."
      ]
    ],
    "report": [
      "S",
      "기계환기 환자 첫 인수인계 상황이며 실제 환자 반응은 아직 확인하지 못했어.",
      "B",
      "교육용 SIMV(PC)+PS, FiO₂ 40%, PEEP 5 cmH₂O 예시를 확인했어.",
      "A",
      "현재 호흡양상·산소화와 실제 장비의 측정값은 미확인 상태야.",
      "R",
      "지도자와 함께 직접 사정 및 기도·회로 상태 확인을 요청해."
    ]
  },
  "desaturation": {
    "goal": "산소화와 호흡노력의 변화 추세를 연결하고 미확인 원인을 구분한다.",
    "steps": [
      [
        "추세 해석",
        "SpO₂ 97→88%, 호흡수 18→30회/분과 호흡노력 증가를 함께 보았어. 현재 자료가 시사하는 것은?",
        [
          "SpO₂ 측정 신호가 미확인이므로 환자 상태를 관찰할 필요가 없다.",
          "호흡수 증가로 충분한 보상 여부를 확정할 수 있다.",
          "산소화 악화와 호흡부담 증가가 의심되므로 즉시 환자 사정과 도움 요청이 필요하다."
        ],
        2,
        "두 지표와 직접 관찰이 함께 변했어. 신호 확인을 병행하되 도움 요청을 지연하지 않아."
      ],
      [
        "원인과 자료",
        "악화 원인을 더 구분하려고 할 때 확인할 자료의 조합은?",
        [
          "현재 기기 경보·설정, 인공기도 및 회로 상태, 측정 신호와 환자의 흉곽 움직임을 함께 확인한다.",
          "기계의 설정 호흡수가 정상 범위인지 여부만 확인한다.",
          "SpO₂가 가장 낮았던 순간의 숫자만 확인해 원인을 결정한다."
        ],
        0,
        "산소화 악화의 원인은 단일 값으로 결정할 수 없어. 환자·기도·회로·신호를 통합해 평가해."
      ],
      [
        "보고 구성",
        "지도자에게 어떤 내용을 전달하는 것이 가장 유용할까?",
        [
          "산소포화도가 낮아졌고 기기 이상이 원인이라고 보고한다.",
          "SpO₂ 97→88%, 호흡수 18→30회/분 및 호흡노력 증가를 알리고, 측정 신호·기도·회로·현재 설정이 미확인임을 구분해 즉시 평가를 요청한다.",
          "현재 수치만 전달하고 호흡노력 변화는 나중에 설명한다."
        ],
        1,
        "이전과 현재의 변화, 직접 관찰, 확인되지 않은 원인, 도움 요청을 구분하는 보고야."
      ]
    ],
    "report": [
      "S",
      "SpO₂가 97%에서 88%로 감소했고 호흡노력이 증가했어.",
      "B",
      "성인 기계환기 환자이며 현재 설정과 회로 상태는 아직 평가되지 않았어.",
      "A",
      "호흡수 18→30회/분과 흉곽 움직임 변화가 있고 측정 신호·기도·회로 확인이 필요해.",
      "R",
      "즉시 환자 평가와 도움을 요청해. 원인은 아직 확정하지 않았어."
    ]
  },
  "mas-neonate": {
    "goal": "현재 악화 징후, 흉부 영상, 이전 ABGA를 시간과 검체에 맞춰 종합한다.",
    "steps": [
      [
        "우선 판단",
        "MAS 신생아의 SpO₂가 96→89%로 감소했고 흉곽 움직임이 변했어. 초기 영상 자료를 고려한 판단은?",
        [
          "영상에 침윤과 과팽창이 있으므로 현재 악화의 원인은 이미 확정됐어.",
          "현재 환아의 호흡과 산소화 악화를 즉시 사정·보고하고, 영상은 배경 자료로 활용한다.",
          "새 혈액가스 결과를 확인할 때까지 도움 요청을 보류한다."
        ],
        1,
        "초기 영상은 MAS의 배경을 이해하는 자료이지 현재 악화 원인을 확정하지 않아. 급격한 악화에서는 직접 사정과 도움 요청이 우선이야."
      ],
      [
        "검사 해석",
        "이전 ABGA(pH 7.29, PaCO₂ 52, PaO₂ 58)는 현재 악화 인지 15분 전 FiO₂ 0.50에서 채혈했어. 적절한 해석은?",
        [
          "현재 PaO₂가 58 mmHg임을 확정할 수 있다.",
          "HCO₃⁻ 24만으로 현재 산염기 상태가 정상이라고 판단한다.",
          "호흡성 산증 양상을 시사하지만 채혈 당시의 자료야. 현재 산소화·환기 상태와 공급 조건은 별도로 확인해야 해."
        ],
        2,
        "pH 저하와 PaCO₂ 상승은 호흡성 산증 양상을 시사해. 검사 시점과 산소 조건이 현재와 다를 수 있어."
      ],
      [
        "보고 구성",
        "신생아의 현재 상태와 검사 정보를 연결해 어떻게 보고할까?",
        [
          "SpO₂ 감소 및 흉곽 변화와 이전 ABGA 결과·채혈 시점·당시 FiO₂를 구분해 알리고 현재 상태와 기도·회로 평가를 요청한다.",
          "15분 전 ABGA를 현재 실시간 값으로 보고한다.",
          "영상과 검사 결과로 기도 폐쇄가 확정되었다고 보고한다."
        ],
        0,
        "현재 관찰과 과거 검사값을 구분하고 원인 확정을 피해야 해."
      ]
    ],
    "report": [
      "S",
      "NICU 기계환기 중인 신생아의 SpO₂가 96→89%로 떨어지고 흉곽 움직임이 변했어.",
      "B",
      "39주 MAS 가상 사례, 초기 영상에서 불균일한 침윤과 일부 과팽창이 관찰됐어.",
      "A",
      "15분 전 FiO₂ 0.50에서 채혈한 ABGA는 pH 7.29, PaCO₂ 52, PaO₂ 58이야. 현재 상태와 공급 조건은 별도 확인이 필요해.",
      "R",
      "즉시 환아 및 인공기도·회로 평가를 요청해."
    ]
  },
  "rsv-infant": {
    "goal": "분비물·호흡 변화와 모세혈 혈액가스의 의미 및 한계를 연결한다.",
    "steps": [
      [
        "우선 판단",
        "RSV 영아의 SpO₂ 하락, 분비물 증가 및 흉곽 움직임 변화가 함께 나타났어. 어떤 판단이 적절할까?",
        [
          "분비물이 증가했으므로 분비물만이 악화 원인이라고 판단한다.",
          "SpO₂ 수치만 다시 확인하고 환아의 호흡노력은 고려하지 않는다.",
          "환아의 상태를 직접 확인하고 즉시 도움을 요청하며 신호·인공기도·회로를 함께 평가한다."
        ],
        2,
        "분비물 증가는 중요한 관찰이지만 다른 원인을 배제하지 못해. 실제 환아 사정과 보고를 우선해."
      ],
      [
        "검사 해석",
        "악화 인지 이전의 CBG(pH 7.28, PCO₂ 56, HCO₃⁻ 25)를 검토했어. 이 검사로 말할 수 있는 것은?",
        [
          "pH와 PCO₂는 환기·산염기 이상을 시사하지만 동맥혈 PaO₂를 확인한 검사는 아니다.",
          "PCO₂ 수치로 동맥혈 PaO₂를 계산할 수 있다.",
          "현재 산소화가 충분한지 이 검사만으로 확인할 수 있다."
        ],
        0,
        "모세혈 혈액가스는 환기·산염기 해석에 활용할 수 있지만 동맥혈 산소화 측정과 동일하지 않아. 시점·관류·채혈 조건도 중요해."
      ],
      [
        "보고 구성",
        "현재 관찰과 CBG 결과를 묶어 보고할 때 가장 적절한 것은?",
        [
          "CBG의 PCO₂를 PaO₂라고 전달한다.",
          "SpO₂ 하락과 분비물·흉곽 변화, 이전 CBG의 pH·PCO₂ 및 검체 종류를 명확히 전달하고 현재 산소화·기도 상태의 즉시 평가를 요청한다.",
          "이전 CBG만 보고하고 현재 환아 변화는 제외한다."
        ],
        1,
        "현재 관찰과 이전 검사, 모세혈 검체의 한계, 미확인 조건을 명확히 구분해 보고해."
      ]
    ],
    "report": [
      "S",
      "PICU RSV 영아에서 SpO₂ 하락, 분비물 증가와 흉곽 움직임 변화가 관찰됐어.",
      "B",
      "삽관 환아이며 이전에 모세혈 혈액가스를 채혈했어.",
      "A",
      "CBG pH 7.28, PCO₂ 56, HCO₃⁻ 25야. 동맥혈 PaO₂와 현재 FiO₂는 확인되지 않았어.",
      "R",
      "즉시 환아·기도·회로 및 현재 산소화 평가를 요청해."
    ]
  }
});
export function startCaseDepth(id){
 if(!ADVANCED_CASE_TASKS[id]||!findCase(id))throw new RangeError("Unknown advanced CASE");
 return {caseId:id,index:0,answers:[],done:false};
}
function checkDepth(state){
 const task=ADVANCED_CASE_TASKS[state?.caseId];
 if(!task||!Number.isInteger(state.index)||state.index<0||state.index>=task.steps.length||!Array.isArray(state.answers)||state.answers.length<state.index||state.answers.length>state.index+1||typeof state.done!=="boolean")throw new RangeError("Invalid advanced CASE state");
 if(state.done&&(state.index!==task.steps.length-1||state.answers.length!==task.steps.length))throw new RangeError("Invalid completed advanced CASE");
 if(state.answers.some((a,i)=>!Number.isInteger(a)||a<0||a>=task.steps[i][2].length))throw new RangeError("Invalid advanced CASE answer");
 return task;
}
export function chooseCaseDepth(state,answer){
 const task=checkDepth(state);
 if(state.done||state.answers.length!==state.index||!Number.isInteger(answer)||answer<0||answer>=task.steps[state.index][2].length)throw new RangeError("Invalid advanced CASE choice");
 return {...state,answers:[...state.answers,answer]};
}
export function advanceCaseDepth(state){
 const task=checkDepth(state);
 if(state.done||state.answers.length!==state.index+1)throw new RangeError("Answer advanced CASE first");
 return state.index===task.steps.length-1?{...state,done:true}:{...state,index:state.index+1};
}
export function scoreCaseDepth(state){const task=checkDepth(state);return {correct:state.answers.filter((a,i)=>a===task.steps[i][3]).length,total:task.steps.length};}
export function availableDepthPanels(scenario,state){
 checkDepth(state);if(scenario.id!==state.caseId)throw new RangeError("CASE identity mismatch");
 return (scenario.clinicalData?.panels||[]).filter(p=>state.done||p.availableFromStep<=state.index);
}
export function createCaseDepthController(onChange){
 const sessions=new Map(),notes=new Map();let active=null;
 const el=(tag,cls,copy)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(copy!==undefined)node.textContent=copy;return node;};
 const button=(copy,fn,cls)=>{const b=el("button",cls,copy);b.type="button";b.addEventListener("click",fn);return b;};
 const status=id=>!sessions.has(id)?"시작 전":sessions.get(id).done?"완료":(sessions.get(id).index+1)+"/3 단계";
 const refresh=selector=>{onChange();const target=document.querySelector(selector);if(target){if(!target.matches("button,input,textarea,a,summary,[tabindex]"))target.tabIndex=-1;target.focus({preventScroll:true});const heading=target.matches(".case-feedback")?target.querySelector("strong")||target:target;heading.scrollIntoView({block:"center",behavior:"auto"});}};
 const open=(id,restart=false)=>{if(restart||!sessions.has(id))sessions.set(id,startCaseDepth(id));if(restart)notes.delete(id);active=id;};
 const close=()=>{active=null;};
 function render(root){
  const state=sessions.get(active),scenario=findCase(active),task=checkDepth(state);
  const score=scoreCaseDepth(state);root.dataset.caseDepth="advanced";
  root.append(el("p","wb6-kicker","심화 CASE · 임상 판단"),el("h2","case-heading",scenario.title));
  root.append(button("← 사례 목록 (심화 답안 유지)",()=>{close();refresh(".wb6-advanced-entry");},"case-back wb6-back"));
  root.append(el("p","case-intro",task.goal),el("p","case-review-warning","가상 자료 · 교육용 추론 · 전문가 감수 전. 실제 환자 악화 시 검사나 학습 진행을 기다리지 않아."));
  const track=el("ol","wb6-case-track");track.setAttribute("aria-label","심화 분석 단계");
  for(const [i,step] of task.steps.entries()){const li=el("li",null,(i+1)+". "+step[0]);if(!state.done&&i===state.index)li.setAttribute("aria-current","step");if(state.done||i<state.index)li.append(el("span",null," · 완료"));track.append(li);}root.append(track);
  const data=el("section","wb6-case-data");data.append(el("h3",null,"현재 확인 가능한 가상 자료"));
  const facts=el("ul","wb6-case-facts");for(const v of scenario.vignette)facts.append(el("li",null,v));data.append(facts);
  for(const panel of availableDepthPanels(scenario,state)){
   const block=el("section","wb6-case-record");block.dataset.depthPanel=panel.id;block.append(el("h4",null,panel.title),el("p","wb6-record-meta",panel.collectedAt),el("p","wb6-record-meta","검체/종류: "+panel.sampleType+" · "+panel.oxygenContext));
   if(panel.values){const table=el("table","case-lab-table");const caption=el("caption",null,"가상 검사 수치");table.append(caption);const head=el("tr");for(const t of ["항목","값","단위"]){const th=el("th",null,t);th.scope="col";head.append(th);}table.append(head);for(const v of panel.values){const tr=el("tr");for(const t of [v.label,String(v.value),v.unit||"—"])tr.append(el("td",null,t));table.append(tr);}block.append(table);}
   else{const list=el("ul","wb6-case-facts");for(const finding of panel.findings||[])list.append(el("li",null,finding));block.append(list);}
   data.append(block);
  }
  if((scenario.clinicalData?.panels.length||0)>availableDepthPanels(scenario,state).length)data.append(el("p","wb6-record-meta","이전 혈액가스 자료는 첫 판단을 마친 다음 학습 단계에서 공개돼. 실제 대응 지연을 의미하지 않아."));
  root.append(data);
  if(state.done){
   root.append(el("h3","case-result","심화 분석 완료"),el("p","case-score",score.correct+"/"+score.total+" 문항 · 기본 CASE 점수와 별도"));
   for(const [i,step] of task.steps.entries()){const d=el("details","wb6-answer-review");d.append(el("summary",null,(i+1)+". "+step[0]+" · "+(state.answers[i]===step[3]?"개념 확인":"복습 필요")),el("p",null,step[1]),el("p",null,"내 선택: "+step[2][state.answers[i]]),el("p",null,"권장 판단: "+step[2][step[3]]),el("p",null,step[4]));root.append(d);}
   const report=el("section","wb6-report");report.append(el("h3",null,"보고 연습 · 비채점"),el("p",null,"관찰한 사실, 이전 자료, 미확인 항목과 도움 요청을 구분해 직접 작성해 봐. 페이지를 새로고침하면 사라져."));
   const label=el("label",null,"나의 SBAR 보고");label.htmlFor="wb6-case-report";const input=el("textarea");input.id="wb6-case-report";input.rows=4;input.maxLength=1500;input.value=notes.get(active)||"";const id=active;const note=el("p","wb7-note-status",input.value?"작성 중 · 이 페이지에서 유지됨":"미작성 · 입력하면 이 페이지에서 유지돼.");input.addEventListener("input",()=>{notes.set(id,input.value);note.textContent=input.value?"작성 중 · 이 페이지에서 유지됨":"미작성 · 입력하면 이 페이지에서 유지돼.";});report.append(label,input,note);
   const example=el("details","wb6-answer-review");example.append(el("summary",null,"보고 예시 비교하기"));for(let i=0;i<task.report.length;i+=2){const p=el("p");p.append(el("strong",null,task.report[i]+" · "),document.createTextNode(task.report[i+1]));example.append(p);}report.append(example);root.append(report);
   root.append(button("심화 분석 다시 풀기",()=>{open(state.caseId,true);refresh(".wb6-case-answer");},"case-primary wb6-restart"));
  }else{
   const step=task.steps[state.index],answered=state.answers.length>state.index;
   root.append(el("p","case-progress","심화 "+(state.index+1)+" / "+score.total+" · "+step[0]),el("h3","case-question",step[1]));
   const options=el("div","case-answers");
   for(const [i,copy] of step[2].entries()){const b=button(String.fromCharCode(65+i)+". "+copy,()=>{sessions.set(active,chooseCaseDepth(state,i));refresh(".case-feedback");},"case-answer wb6-case-answer");b.disabled=answered;if(answered&&state.answers[state.index]===i){b.classList.add("selected");b.setAttribute("aria-pressed","true");}options.append(b);}root.append(options);
   if(!answered)root.append(el("p","case-hint","선택지를 누르면 바로 제출돼. 이후 해설과 다음 판단을 확인해."));
   if(answered){const feedback=el("section","case-feedback");feedback.setAttribute("role","status");feedback.dataset.outcome=state.answers[state.index]===step[3]?"correct":"review";feedback.append(el("strong",null,state.answers[state.index]===step[3]?"답안 제출 완료 · 정답":"답안 제출 완료 · 복습 필요"),el("p","wb7-selected-answer","내 선택: "+step[2][state.answers[state.index]]),el("p","wb7-correct-answer","권장 판단: "+step[2][step[3]]),el("p",null,step[4]));root.append(feedback);root.append(button(state.index===score.total-1?"심화 결과 보기":"다음 판단 →",()=>{sessions.set(active,advanceCaseDepth(state));refresh(".case-question, .case-result");},"case-primary wb6-next"));}
  }
  const sources=el("div","case-sources");sources.append(el("strong",null,"원 사례 참고자료 · 문항은 교육적 적용"));for(const id of scenario.sources){const src=CASE_SOURCES[id];if(!src)continue;const a=el("a",null,src.label);a.href=src.url;a.target="_blank";a.rel="noopener noreferrer";sources.append(a);}root.append(sources);
 }
 return {get active(){return active;},open,close,status,render,completed:()=>[...sessions.values()].filter(s=>s.done).length,started:()=>sessions.size};
}
