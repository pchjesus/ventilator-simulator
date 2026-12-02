import assert from "node:assert/strict";
import {chromium} from "playwright";
import {mkdir} from "node:fs/promises";
await mkdir("artifacts/browser",{recursive:true});
const browser=await chromium.launch({headless:true});
try{
 for(const [width,height] of [[320,700],[390,844],[700,880],[1366,768]]){
  const p=await browser.newPage({viewport:{width,height},reducedMotion:"reduce"});const errors=[];p.on("pageerror",e=>errors.push(e.message));
  await p.goto("http://127.0.0.1:8077/",{waitUntil:"networkidle"});
  const jump=async n=>p.locator('[data-learning-jump="'+n+'"]').click();
  const view=async n=>{assert.equal(await p.locator("body").getAttribute("data-lesson-view"),n);assert.equal(await p.locator('[data-learning-jump="'+n+'"]').getAttribute("aria-current"),"step");};
  const inView=async loc=>{const b=await loc.boundingBox();assert.ok(b&&b.y>=0&&b.y+b.height<=height,"feedback heading in viewport "+width+" "+JSON.stringify(b));};
  const device=await p.locator("#settings").textContent(),monitor=await p.locator("#monitor").textContent();
  await jump("lab");await p.locator("#lab-start").click();
  for(const id of ["peep","rate","fio2"]){
   await p.locator('[data-lab-experiment="'+id+'"]').click();
   assert.ok(await p.locator("#lab-predict-submit").isDisabled());
   assert.match(await p.locator("#lab-predict-root .wb7-submit-hint").textContent(),/선택/);
   assert.equal(await p.locator("#lab-graph path[data-lab-series]").count(),0);
   await p.locator("#lab-predict-root input").first().check();
   assert.ok(await p.locator("#lab-predict-submit").isEnabled());
   await p.locator("#lab-predict-submit").click();
   await inView(p.locator("#lab-predict-root .lab-question-outcome"));
   assert.match(await p.locator("#lab-predict-root .lab-question-outcome").textContent(),/제출 완료/);
   assert.ok(await p.locator("#lab-to-observation").isVisible());
   if(id==="peep")await p.screenshot({path:"artifacts/browser/v341-submit-"+width+".png"});
   await p.locator("#lab-to-observation").click();assert.ok(await p.locator("#lab-graph").isVisible());
   assert.equal(await p.locator("#lab-predict-root .wb7-lab-history").evaluate(e=>e.open),false);
   assert.equal(await p.locator("#lab-graph path[data-lab-series]").count(),2);
   await p.locator('[data-lab-graph="flow"]').click();
   await p.locator("#lab-to-interpret").click();
   assert.ok(await p.locator("#lab-interpret-submit").isDisabled());await p.locator("#lab-interpret-root input").first().check();await p.locator("#lab-interpret-submit").click();
   await inView(p.locator("#lab-interpret-root .lab-question-outcome"));await p.locator("#lab-to-review").click();
   assert.ok(await p.locator("#lab-final-review").isVisible());assert.equal(await p.locator("#lab-observation-history").evaluate(e=>e.open),false);
   assert.equal(await p.locator(".wb4-lab-track li[data-done=true]").count(),4);
   await p.locator("#lab-final-review .learning-next-actions button").first().click();await view("concepts");
   assert.ok(await p.locator('[data-concept-id="'+id+'"]').evaluate(e=>e.open));
   await p.locator("#lab-study-return").click();await view("lab");assert.ok(await p.locator("#lab-final-review").isVisible());
  }
  await p.locator("#lab-exit").click();await p.locator("#lab-start").click();
  assert.equal(await p.locator('[data-lab-experiment="fio2"]').getAttribute("aria-pressed"),"true");
  assert.ok(await p.locator("#lab-final-review").isVisible());
  await p.locator("#lab-final-review .learning-next-actions button").last().click();await view("case");
  await p.locator('[data-case-id="orientation"] .wb6-basic-entry').click();
  await p.locator(".case-answer").first().click();await inView(p.locator(".case-feedback strong").first());assert.match(await p.locator(".case-feedback > strong").textContent(),/제출 완료/);
  await jump("quiz");await p.locator("#core-quiz-root .core-quiz-primary").first().click();await p.locator("#core-quiz-root .core-quiz-answer").first().click();await inView(p.locator("#core-quiz-root .core-quiz-feedback strong").first());
  await p.locator('#core-quiz-root [data-wb-lesson-target="concepts"]').click();await view("concepts");
  await p.locator('.core-concept[open] .core-return-button').first().click();await view("quiz");assert.ok(await p.locator("#core-quiz-root .core-quiz-feedback").isVisible());
  await p.locator('[data-wb3-level="detail"]').click();await p.locator("#advanced-quiz-root .core-quiz-primary").first().click();await p.locator(".wb5-advanced-answer").first().click();await inView(p.locator("#advanced-quiz-root .core-quiz-feedback strong").first());
  for(let i=1;i<6;i++){await p.locator(".wb5-advanced-next").click();await p.locator(".wb5-advanced-answer").first().click();}
  await p.locator(".wb5-advanced-next").click();
  assert.equal(await p.locator("#advanced-quiz-root .wb5-advanced-result").count(),6);
  await p.locator("#advanced-quiz-root .wb5-advanced-result summary").first().click();
  await p.locator("#advanced-quiz-root .wb5-advanced-result button").first().click();await view("concepts");
  await p.locator(".core-concept[open] .core-return-button:visible").first().click();await view("quiz");
  assert.ok(await p.locator("#advanced-quiz-root .core-quiz-score").isVisible());
  await jump("case");await p.locator(".case-back").first().click();await p.locator('[data-case-id="mas-neonate"] .wb6-advanced-entry').click();await p.locator(".wb6-case-answer").first().click();await inView(p.locator(".case-feedback strong").first());
  assert.equal(await p.locator("#settings").textContent(),device);assert.equal(await p.locator("#monitor").textContent(),monitor);
  if(width<=1100)await p.locator("#wb3-mobile-switch").click();
  await p.locator('#settings [data-setting-id="peep"] .setting-select').click();
  await p.locator("#editor-number").fill("8");assert.match(await p.locator("#editor-pending").textContent(),/8/);
  await p.locator("#editor-accept").click();assert.equal(await p.locator('#settings [data-setting-id="peep"] .setting-value').textContent(),"8.0");
  await p.locator('#settings [data-setting-id="peep"] .setting-select').click();await p.locator("#editor-number").fill("9");await p.locator("#editor-cancel").click();assert.equal(await p.locator('#settings [data-setting-id="peep"] .setting-value').textContent(),"8.0");
  await p.locator('#settings [data-setting-id="peep"] .device-help').click();assert.ok(await p.locator("#panel-help").isVisible());assert.equal(await p.locator("body").getAttribute("data-lesson-view"),"help");assert.match(await p.locator("#wb3-learning-title").textContent(),/도움말/);
  assert.equal(await p.locator("#monitor").textContent(),monitor);
  await jump("lab");assert.ok(await p.locator("#lab-final-review").isVisible());
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3));assert.deepEqual(errors,[]);
  await p.close();
 }
 console.log("V3.4.1 active UI: three complete LAB paths, feedback viewport, routing, basic/advanced CORE/CASE and independent device PASS");
}finally{await browser.close();}
