import test from "node:test";
import assert from "node:assert/strict";
import {PRECLINICAL_CASES} from "../src/preclinical-cases.js";
import {startCase} from "../src/case-engine.js";
import {ADVANCED_CASE_TASKS,startCaseDepth,chooseCaseDepth,advanceCaseDepth,scoreCaseDepth,availableDepthPanels} from "../src/case-v34.js";
test("four advanced CASE tracks preserve original scenario identity and contain three valid reasoning steps",()=>{
 assert.deepEqual(Object.keys(ADVANCED_CASE_TASKS).sort(),PRECLINICAL_CASES.map(c=>c.id).sort());
 for(const c of PRECLINICAL_CASES){
  const t=ADVANCED_CASE_TASKS[c.id];assert.equal(t.steps.length,3);assert.equal(t.report.length,8);
  for(const step of t.steps){assert.equal(step[2].length,3);assert.ok(step[3]>=0&&step[3]<3);assert.ok(step[4].length>15);}
 }
});
test("advanced CASE answers and progression are independent and gate clinical records",()=>{
 for(const scenario of PRECLINICAL_CASES){
  const basic=startCase(scenario.id);let s=startCaseDepth(scenario.id);assert.throws(()=>advanceCaseDepth(s));
  assert.ok(availableDepthPanels(scenario,s).every(p=>p.availableFromStep===0));
  for(const step of ADVANCED_CASE_TASKS[scenario.id].steps){const prev=s;s=chooseCaseDepth(s,step[3]);assert.notEqual(prev,s);assert.throws(()=>chooseCaseDepth(s,step[3]));s=advanceCaseDepth(s);}
  assert.equal(s.done,true);assert.deepEqual(scoreCaseDepth(s),{correct:3,total:3});assert.deepEqual(basic,startCase(scenario.id));assert.throws(()=>advanceCaseDepth(s));
 }
});
