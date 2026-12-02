import {chromium} from "playwright";
import assert from "node:assert/strict";
import {mkdir} from "node:fs/promises";
await mkdir("artifacts/browser",{recursive:true});
const browser=await chromium.launch({headless:true});
try{
 for(const [width,height] of [[320,700],[360,780],[390,844],[700,880],[1101,768],[1280,720],[1366,768],[1440,900]]){
  const p=await browser.newPage({viewport:{width,height},reducedMotion:"reduce"});
  const errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  await p.goto("http://127.0.0.1:8077/",{waitUntil:"networkidle"});
  await p.locator("body.wb4-interiors").waitFor();
  assert.equal(await p.locator('[data-learning-role="example"]').count(),6);
  assert.equal(await p.locator('[data-learning-role="caution"]').count(),6);
  assert.equal(await p.locator("#advanced-quiz-root").isVisible(),false);
  assert.equal(await p.locator("#core-learning-content .core-concept").count(),6,"six concepts "+width);
  assert.equal(await p.locator("#core-learning-content .wb4-pane-lead").count(),1);
  assert.equal(await p.locator("#core-labs .wb4-lab-track li").count(),4);
  assert.equal(await p.locator("#learning-review .learning-review-actions button").count(),3);
  assert.equal(await p.locator(".learning-room-entry").getAttribute("href"),"./learn.html");
  const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  assert.ok(overflow<=3,"horizontal overflow "+width+" "+overflow);
  if(width<=700){
   const first=p.locator(".core-concept").first(),second=p.locator(".core-concept").nth(1);
   const [a,b]=await Promise.all([first.boundingBox(),second.boundingBox()]);
   assert.ok(a&&b&&b.y>a.y+25,"mobile concepts one column "+width);
  }
  if(width===1366){
   const [a,b]=await Promise.all([p.locator(".core-concept").first().boundingBox(),p.locator(".core-concept").nth(1).boundingBox()]);
   assert.ok(a&&b&&Math.abs(a.y-b.y)<4&&b.x>a.x+100,"two columns in desktop learning pane");
   await p.screenshot({path:"artifacts/browser/learning-interiors-concepts-1366.png"});
  }
  const geometry=async()=>await p.evaluate(()=>[document.querySelector("#device-panel").getBoundingClientRect().width,document.querySelector("#learning-panel").getBoundingClientRect().width]);
  const baseline=width>1100?await geometry():null;
  const jump=async name=>{await p.locator('[data-learning-jump="'+name+'"]').click();
   assert.equal(await p.locator('.learning-quick-nav [aria-current="step"]').getAttribute("data-learning-jump"),name);
   if(baseline){const now=await geometry();assert.ok(now.every((v,i)=>Math.abs(v-baseline[i])<1),"layout stable at "+name+" "+width+" "+now);}};
  await jump("quiz");
  await p.locator("#core-quiz-root .wb4-pane-lead").waitFor();
  await p.locator("#core-quiz-root .core-quiz-primary").first().click();
  const expectView=async(name)=>{
   assert.equal(await p.locator("body").getAttribute("data-lesson-view"),name,"lesson view "+width);
   assert.equal(await p.locator('.learning-quick-nav [aria-current="step"]').getAttribute("data-learning-jump"),name,"active lesson "+width);
   assert.equal((await p.locator("#wb3-learning-title").textContent()).trim(),(await p.locator('.learning-quick-nav [data-learning-jump="'+name+'"]').textContent()).trim(),"lesson heading "+width);
  };
  await expectView("quiz");
  await p.waitForFunction(()=>document.querySelector(".core-quiz-answer[data-wb4-ready]")!==null);
  assert.ok(await p.locator(".core-quiz-answer[aria-label^='A.']").count()>0,"accessible quiz option label");
  await p.locator(".core-quiz-answer").first().click();
  await p.locator(".wb4-quiz-explanations").waitFor();
  assert.equal(await p.locator(".wb4-quiz-explanations").evaluate(e=>e.open),false,"basic keeps optional detailed rationale collapsed");
  await p.locator(".wb4-quiz-explanations>summary").click();
  assert.equal(await p.locator(".core-quiz-explanations").isVisible(),true,"detail opens");
  await p.locator(".core-quiz-next").click();
  await expectView("quiz");
  assert.equal(await p.locator(".core-quiz-progress").count(),1,"quiz next preserves flow");
  if(width===1366){
   for(let i=1;i<10;i++){
    await p.locator(".core-quiz-answer").first().click();
    await p.locator(".core-quiz-next").click();
    await expectView("quiz");
   }
   assert.equal(await p.locator(".core-quiz-score").isVisible(),true);
   await p.locator('[data-wb-lesson-target="lab"]').click();
   await expectView("lab");
   await jump("quiz");
   await p.locator('[data-wb-lesson-target="case"]').click();
   await expectView("case");
   await jump("quiz");
   await p.locator('[data-wb-lesson-target="quiz"]').click();
   await expectView("quiz");
   assert.equal(await p.locator(".core-quiz-answer").first().isEnabled(),true);
  }
  const oldQuestion=await p.locator("#core-quiz-root .core-quiz-question").textContent();
  await p.locator('[data-wb3-level="detail"]').click();
  assert.equal(await p.locator("#core-quiz-root").isVisible(),false);
  assert.equal(await p.locator("#advanced-quiz-root").isVisible(),true);
  await p.locator("#advanced-quiz-root .core-quiz-primary").click();
  const advancedQuestion=await p.locator("#advanced-quiz-root .core-quiz-question").textContent();
  await p.locator(".wb5-advanced-answer").first().click();
  await p.locator('[data-wb3-level="basic"]').click();
  assert.equal(await p.locator("#advanced-quiz-root").isVisible(),false);
  assert.equal(await p.locator("#core-quiz-root .core-quiz-question").textContent(),oldQuestion);
  await p.locator('[data-wb3-level="detail"]').click();
  assert.equal(await p.locator("#advanced-quiz-root .core-quiz-question").textContent(),advancedQuestion);
  assert.equal(await p.locator(".wb5-advanced-answer").first().isDisabled(),true);
  assert.equal(await p.locator("#advanced-quiz-root .core-quiz-feedback").isVisible(),true);
  assert.match(await p.locator("#learning-progress-status").textContent(),/심화 학습 중/);
  const flat=await p.locator(".wb5-advanced-next").evaluate(el=>({background:getComputedStyle(el).backgroundImage,shadow:getComputedStyle(el).boxShadow}));assert.equal(flat.background,"none");assert.equal(flat.shadow,"none");
  if(width===1366){await p.screenshot({path:"artifacts/browser/learning-interiors-advanced-1366.png"});for(let i=1;i<6;i++){await p.locator(".wb5-advanced-next").click();await p.locator(".wb5-advanced-answer").first().click();}await p.locator(".wb5-advanced-next").click();assert.equal(await p.locator("#advanced-quiz-root .core-quiz-score").isVisible(),true);}
  await jump("lab");
  await p.locator("#lab-start").click();
  assert.equal(await p.locator("#core-labs .wb4-lab-track li[aria-current=step]").count(),1);
  if(width===1366)await p.screenshot({path:"artifacts/browser/learning-interiors-lab-1366.png"});
  await jump("case");
  assert.equal(await p.locator("#case-content .case-card").count(),4,"CASE count unchanged");
  if(width===1366){
   const [c1,c2]=await Promise.all([p.locator("#case-content .case-card").first().boundingBox(),p.locator("#case-content .case-card").nth(1).boundingBox()]);
   assert.ok(c1&&c2&&Math.abs(c1.y-c2.y)<4&&c2.x>c1.x+100,"two-column CASE picker at 1366px");
  }
  await p.waitForFunction(()=>document.querySelectorAll("#case-content .case-card .wb4-case-goals").length===4);
  assert.equal(await p.locator("#case-content .wb4-case-goals[open]").count(),0,"CASE objectives compact even in detail mode");
  await p.locator("#case-content .wb4-case-goals>summary").first().click();
  assert.equal(await p.locator("#case-content .wb4-case-goals[open]").count(),1,"CASE objectives can be expanded");
  await p.locator("#case-content .wb4-case-goals>summary").first().click();
  assert.equal(await p.locator("#case-content .wb4-case-goals[open]").count(),0,"CASE objectives can be collapsed");
  if(width===1366)await p.screenshot({path:"artifacts/browser/learning-interiors-case-1366.png"});
  await p.locator("#case-content .case-card .wb6-basic-entry").first().click();
  assert.equal(await p.locator("#case-content .case-question").isVisible(),true);
  await p.locator("#case-content .case-answer").first().click();
  assert.equal(await p.locator("#case-content .case-feedback").isVisible(),true,"case answer feedback");
  await p.locator("#case-content .case-back").first().click();
  assert.equal(await p.locator("#case-content .case-card").count(),4,"return to cases");
  const mas=p.locator('[data-case-id="mas-neonate"]');
  await mas.locator(".wb6-advanced-entry").click();
  assert.equal(await p.locator("#case-content").getAttribute("data-case-depth"),"advanced");
  assert.equal(await p.locator('[data-depth-panel="mas-abga"]').count(),0);
  await p.locator(".wb6-case-answer").first().click();
  await p.locator(".wb6-next").click();
  assert.equal(await p.locator('[data-depth-panel="mas-abga"]').isVisible(),true);
  await p.locator(".wb6-case-answer").nth(2).click();
  await p.locator('[data-wb3-level="basic"]').click();
  assert.equal(await p.locator(".wb6-advanced-entry:visible").count(),0);
  await p.locator('[data-wb3-level="detail"]').click();
  await p.locator('[data-case-id="mas-neonate"] .wb6-advanced-entry').click();
  assert.equal(await p.locator(".wb6-case-answer").nth(2).isDisabled(),true);
  assert.equal(await p.locator(".case-feedback").isVisible(),true);
  await p.locator(".wb6-next").click();
  await p.locator(".wb6-case-answer").first().click();
  await p.locator(".wb6-next").click();
  assert.equal(await p.locator("#wb6-case-report").isVisible(),true);
  await p.locator("#wb6-case-report").fill("검사 시점과 현재 상태를 구분");
  if(width===1366)await p.screenshot({path:"artifacts/browser/learning-v34-case-result-1366.png"});
  await p.locator(".wb6-back").click();
  await p.locator('[data-case-id="mas-neonate"] .wb6-advanced-entry').click();
  assert.equal(await p.locator("#wb6-case-report").inputValue(),"검사 시점과 현재 상태를 구분");
  await p.locator(".wb6-back").click();
  await p.locator('[data-case-id="orientation"] .wb6-basic-entry').click();
  assert.equal(await p.locator(".case-answer").first().isDisabled(),true,"basic response retained");
  await p.locator(".case-back").first().click();
  await jump("review");
  assert.equal(await p.locator("#learning-review .learning-review-actions button").count(),3);
  if(width===1366)await p.screenshot({path:"artifacts/browser/learning-interiors-review-1366.png"});
  await p.locator('[data-learning-jump="concepts"]').click();
  assert.equal(await p.locator("#core-learning-content .core-concept").count(),6);
  assert.deepEqual(errors,[],"JS errors "+width);
  await p.close();
 }
 console.log("V3.2 learning interiors: responsive, quiz, LAB, CASE and review PASS");
}finally{await browser.close()}
