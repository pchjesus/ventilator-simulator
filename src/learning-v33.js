/** V3.3 review content; original approved v0.5.4 banks remain byte-identical. */
import {CORE_LESSONS,CORE_LESSON_EXTRAS} from "./student-learning.js";
const lessonOverrides=Object.freeze({
  "peep": {
    "caution": "PEEP를 무조건 높이는 것은 안전하지 않아. 과도하면 과팽창·혈역학적 부담이 생길 수 있어. 설정값 하나로 SpO₂나 혈압을 예측할 수 없어."
  },
  "fio2": {
    "caution": "FiO₂ 40%를 SpO₂ 40% 또는 PaO₂ 40 mmHg와 혼동하지 않아야 해. FiO₂만으로 산소화 결과를 알 수 없어."
  },
  "vte": {
    "simulator": "상단 VTE 352 mL는 화면 읽기용 고정 예시야. 설정 변경 후 측정한 실제 환자 결과가 아니야."
  },
  "ppeak": {
    "meaning": "Ppeak는 흡기 중 관찰되는 기도압의 최고값을 나타내는 측정 지표야.",
    "caution": "Ppeak와 설정 Pᵢ는 다른 개념이야. Ppeak 하나만 보고 분비물, 기도 저항 또는 순응도 문제를 확정할 수 없어."
  }
});
const exampleOverrides=Object.freeze({
  "peep": {
    "example": "PEEP 5 cmH₂O는 호기 끝에 유지하도록 설정한 압력이 5 cmH₂O라는 뜻이야."
  },
  "fio2": {
    "example": "FiO₂ 40%는 혼합가스 100부분 중 산소가 40부분(분율 0.40)이라는 뜻이야."
  },
  "vte": {
    "example": "VTE 352 mL는 한 번의 호기 용적이 352 mL로 표시되었다는 뜻이야."
  },
  "rate": {
    "example": "SIMV에서 f 15/min은 분당 강제호흡 15회 설정, fTOT 22/min은 분당 총 호흡 22회라는 표시야."
  },
  "ppeak": {
    "example": "Ppeak 15 cmH₂O는 흡기 중 최고 기도압이 15 cmH₂O로 표시되었다는 뜻이야."
  },
  "patient": {
    "example": "모니터 수치가 평소와 비슷해도 환자가 힘겹게 호흡한다면 호흡 노력과 흉곽 움직임을 직접 관찰하며 즉시 도움을 요청해."
  }
});
export const V33_CORE_LESSONS=Object.freeze(CORE_LESSONS.map(item=>Object.freeze({...item,...lessonOverrides[item.id]})));
export const V33_CORE_LESSON_EXTRAS=Object.freeze(Object.fromEntries(Object.entries(CORE_LESSON_EXTRAS).map(([id,item])=>[id,Object.freeze({...item,...exampleOverrides[id]})])));

/** V3.3 advanced formative practice. Synthetic prompts; expert review pending. Independent of original CORE and CASE. */
export const ADVANCED_CORE_QUESTIONS=Object.freeze([
  {
    "id": "advanced-peep",
    "conceptId": "peep",
    "stem": "PEEP를 변경한 뒤 가상 환자의 SpO₂가 상승했지만 혈압이 감소했다. 두 변화의 해석으로 적절한 것은?",
    "options": [
      "산소화가 개선됐으므로 혈압 변화는 의미가 없다.",
      "산소화와 혈역학을 함께 평가하고 변화와 시점을 지도자에게 보고한다.",
      "PEEP가 혈압 저하의 유일한 원인이라고 확정한다."
    ],
    "answer": 1,
    "rationale": "산소화와 순환 상태를 함께 사정하고 시간적 연관만으로 원인을 확정하지 않아.",
    "sourceIds": [
      "aarc",
      "merck"
    ]
  },
  {
    "id": "advanced-fio2",
    "conceptId": "fio2",
    "stem": "가상 환자의 FiO₂가 40%에서 60%로 바뀌었다. 실제 환자 반응을 평가할 자료를 고른다면?",
    "options": [
      "FiO₂ 증가량만 확인한다.",
      "공급 산소 농도와 PaO₂가 같은 숫자인지 확인한다.",
      "SpO₂ 추세와 환자 상태, 필요한 경우 ABGA 및 검사 시점의 설정을 함께 확인한다."
    ],
    "answer": 2,
    "rationale": "산소 공급 설정과 환자의 산소화 측정값은 별개야. 측정 시점과 임상 맥락을 함께 확인해.",
    "sourceIds": [
      "aarc",
      "merck"
    ]
  },
  {
    "id": "advanced-vte",
    "conceptId": "vte",
    "stem": "가상의 압력제어 환자에서 설정 압력은 같지만 VTE가 이전보다 감소했다. 적절한 해석은?",
    "options": [
      "호흡 역학, 호흡 노력, 누출 등과 실제 측정값을 함께 검토한다.",
      "설정 압력이 같으므로 측정 VTE도 반드시 같아야 한다.",
      "VTE 감소만으로 순응도 저하를 확정한다."
    ],
    "answer": 0,
    "rationale": "압력제어에서 같은 설정도 용적을 보장하지 않아. 여러 영향 요인과 환자 상태를 함께 평가해.",
    "sourceIds": [
      "aarc",
      "merck"
    ]
  },
  {
    "id": "advanced-rate",
    "conceptId": "rate",
    "stem": "SIMV 환자의 f 설정은 동일하지만 fTOT가 증가하고 호흡노력이 커졌다. 어떤 판단이 타당할까?",
    "options": [
      "총 호흡수가 증가했으므로 환기가 반드시 좋아졌다.",
      "호흡수 추세, 호흡 노력, 용적·환기 상태를 함께 평가한다.",
      "설정 f와 총 호흡수가 다르므로 무조건 기기 오류다."
    ],
    "answer": 1,
    "rationale": "총 호흡수는 자발호흡을 포함할 수 있으며 호흡수만으로 환기의 적절성을 판단할 수 없어.",
    "sourceIds": [
      "aarc",
      "merck"
    ]
  },
  {
    "id": "advanced-ppeak",
    "conceptId": "ppeak",
    "stem": "가상 환자에서 Ppeak가 이전보다 높아졌다. 아직 Pplat이나 회로·기도 상태를 확인하지 않았다. 적절한 판단은?",
    "options": [
      "분비물이 원인이라고 확정한다.",
      "Ppeak와 Pplat은 같은 값이므로 별도 자료가 필요 없다.",
      "환자·회로·기도 상태와 적절한 조건에서 얻은 압력 자료를 함께 평가한다."
    ],
    "answer": 2,
    "rationale": "Ppeak 단독으로 저항과 순응도 문제를 확정하지 않아. Pplat 등은 서로 다른 압력 정보를 제공해.",
    "sourceIds": [
      "aarc",
      "merck"
    ]
  },
  {
    "id": "advanced-patient",
    "conceptId": "patient",
    "stem": "가상 환자의 호흡노력이 갑자기 증가했다. 모니터의 한 숫자는 이전과 비슷하다. 실습학생의 판단은?",
    "options": [
      "환자 상태를 직접 확인하며 지도자·의료진에게 즉시 도움을 요청하고 관찰 자료를 공유한다.",
      "숫자가 이전과 같으므로 관찰을 미룬다.",
      "지도자 확인 없이 환기 설정을 크게 변경한다."
    ],
    "answer": 0,
    "rationale": "악화 의심 시 직접 사정과 즉각적인 도움 요청이 우선이며 학생은 기관의 대응 체계와 지도 범위를 따라야 해.",
    "sourceIds": [
      "aarc"
    ]
  }
]);
export function startAdvancedCore(){return {index:0,answers:[],done:false};}
function validateAdvancedCore(state){
 if(!state||!Number.isInteger(state.index)||state.index<0||state.index>=ADVANCED_CORE_QUESTIONS.length||!Array.isArray(state.answers)||state.answers.length<state.index||state.answers.length>state.index+1||typeof state.done!=="boolean")throw new RangeError("Invalid advanced CORE state");
 if(state.done&&(state.index!==ADVANCED_CORE_QUESTIONS.length-1||state.answers.length!==ADVANCED_CORE_QUESTIONS.length))throw new RangeError("Invalid advanced completion");
 for(const [index,answer] of state.answers.entries())if(!Number.isInteger(answer)||answer<0||answer>=ADVANCED_CORE_QUESTIONS[index].options.length)throw new RangeError("Invalid saved answer");
}
export function chooseAdvancedCore(state,choice){validateAdvancedCore(state);if(state.done||state.answers.length!==state.index||!Number.isInteger(choice)||choice<0||choice>=ADVANCED_CORE_QUESTIONS[state.index].options.length)throw new RangeError("Invalid advanced choice");return {...state,answers:[...state.answers,choice]};}
export function advanceAdvancedCore(state){validateAdvancedCore(state);if(state.done||state.answers.length!==state.index+1)throw new RangeError("Advanced question unanswered");return state.index===ADVANCED_CORE_QUESTIONS.length-1?{...state,done:true}:{...state,index:state.index+1};}
export function scoreAdvancedCore(state){validateAdvancedCore(state);return {correct:state.answers.filter((a,i)=>a===ADVANCED_CORE_QUESTIONS[i].answer).length,total:ADVANCED_CORE_QUESTIONS.length};}
