import {chromium} from "playwright";
import {pathToFileURL} from "node:url";
import {resolve} from "node:path";
import assert from "node:assert/strict";

const browser=await chromium.launch({headless:true});
const url=pathToFileURL(resolve("artifacts/offline-review/Ventilator_Interactive_Review.html")).href;
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[];p.on("pageerror",err=>errors.push(err.message));
 await p.goto(url,{waitUntil:"load"});
 await p.waitForFunction(()=>document.getElementById("learning-progress-status")?.textContent?.includes("CORE:"),null,{timeout:5000}).catch(async err=>{
  const data=await p.evaluate(()=>({title:document.title,readyState:document.readyState,
    scripts:[...document.scripts].map(el=>el.src||"inline"),bodyClass:document.body?.className,
    status:document.getElementById("learning-progress-status")?.textContent,hasSettings:document.querySelectorAll("#settings .setting").length}));
  throw new Error("Offline boot failed: "+err.message+" / pageerrors="+JSON.stringify(errors)+" / state="+JSON.stringify(data));
 });
 assert.equal(await p.locator("#monitor .readout").count(),7,"offline monitoring");
 assert.equal(await p.locator("#settings .setting").count(),7,"offline settings");
 assert.equal(await p.locator("#lab-start").count(),1,"offline LAB");
 assert.equal(await p.locator("#case-content").count(),1,"offline CASE");
 assert.equal(await p.locator("body.wb4-interiors").count(),1,"new learning interiors initialize");
 assert.equal(await p.locator("#core-learning-content .core-concept").count(),6,"original concepts preserved");
 assert.equal(await p.locator("#core-labs .wb4-lab-track li").count(),4,"lab stages present");
 await p.locator('[data-learning-jump="quiz"]').click();
 await p.locator('[data-wb3-level="detail"]').click();
 await p.locator("#advanced-quiz-root .core-quiz-primary").click();
 await p.locator(".wb5-advanced-answer").first().click();
 assert.equal(await p.locator("#advanced-quiz-root .core-quiz-feedback").isVisible(),true);
 await p.locator('[data-wb3-level="basic"]').click();
 assert.equal(await p.locator("#advanced-quiz-root").isVisible(),false);
 await p.locator('[data-wb3-level="detail"]').click();
 assert.equal(await p.locator("#advanced-quiz-root .core-quiz-feedback").isVisible(),true);
 await p.locator('[data-wb3-level="basic"]').click();
 await p.locator('[data-learning-jump="case"]').click();
 assert.equal(await p.locator(".learning-quick-nav [aria-current=step]").getAttribute("data-learning-jump"),"case");
 assert.equal(await p.locator("#panel-case").isVisible(),true,"offline CASE visible");
 await p.locator('[data-wb3-level="detail"]').click();
 await p.locator('[data-case-id="rsv-infant"] .wb6-advanced-entry').click();
 assert.equal(await p.locator('[data-depth-panel="rsv-cbg"]').count(),0);
 await p.locator(".wb6-case-answer").first().click();await p.locator(".wb6-next").click();
 assert.equal(await p.locator('[data-depth-panel="rsv-cbg"]').isVisible(),true);
 await p.locator('[data-wb3-level="basic"]').click();
 await p.locator('[data-learning-jump="lab"]').click();
 await p.locator("#lab-start").click();
 assert.ok(await p.locator("#lab-predict-submit").isDisabled());
 await p.locator("#lab-predict-root input").first().check();
 await p.locator("#lab-predict-submit").click();
 assert.match(await p.locator("#lab-predict-root .lab-question-outcome").textContent(),/제출 완료/);
 const bounds=await p.locator("#lab-predict-root .lab-question-outcome").boundingBox();
 assert.ok(bounds&&bounds.y>=0&&bounds.y+bounds.height<=800,"offline visible feedback");
 await p.locator("#lab-to-observation").click();
 assert.equal(await p.locator("#lab-graph path[data-lab-series]").count(),2);
 await p.locator("#lab-to-interpret").click();
 await p.locator("#lab-interpret-root input").first().check();
 await p.locator("#lab-interpret-submit").click();
 await p.locator("#lab-to-review").click();
 await p.locator("#lab-final-review .learning-next-actions button").first().click();
 assert.equal(await p.locator("body").getAttribute("data-lesson-view"),"concepts");
 await p.locator("#lab-study-return").click();
 assert.ok(await p.locator("#lab-final-review").isVisible());
 await p.locator('[data-learning-jump="concepts"]').click();
 await p.locator("#mobile-tools>summary").click();
 await p.locator("#wb3-open-reading").click();
 assert.equal(await p.locator("#reading-dialog").evaluate(x=>x.open),true,"offline accessible read-only dialog");
 await p.locator("#reading-close").click();
 assert.deepEqual(errors,[],"offline JavaScript runtime errors");
 // V3 closes the compact tools menu after opening its readout dialog.
 // The Boyacto navigation remains inside that menu; open it again as a user would.
 await p.locator("#mobile-tools>summary").click();
 await p.locator(".learning-room-entry").click();
 await p.waitForURL(/Boyacto_Independent_Learning\.html/);
 await p.waitForFunction(()=>document.querySelector(".a-shell [data-action=learn]")!==null);
 assert.equal(await p.locator(".a-shell [data-action=learn]").count(),1,"Boyacto original first-use A screen");
 await p.locator(".a-shell [data-action=learn]").click();
 assert.ok(await p.locator('[data-action=learn], [data-region=monitor], .lesson-flow').count()>0,
   "original Boyacto learning controls remain reachable");
 assert.equal(await p.locator("a.legacy-link").first().getAttribute("href"),
   "./Ventilator_Interactive_Review.html","offline return link must lead back to bundled studio");
 assert.deepEqual(errors,[],"both pages must run without JavaScript exceptions");
 await p.locator("a.legacy-link").first().click();
 await p.waitForURL(/Ventilator_Interactive_Review\.html/);
 await p.waitForFunction(()=>document.getElementById("learning-progress-status")?.textContent?.includes("CORE:"));
 console.log("Offline one-click review: studio + Boyacto navigation and controls PASS");
}finally{await browser.close();}
