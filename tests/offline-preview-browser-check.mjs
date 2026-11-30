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
 await p.waitForFunction(()=>document.getElementById("learning-progress-status")?.textContent?.includes("CORE:"));
 assert.equal(await p.locator("#monitor .readout").count(),7,"offline monitoring");
 assert.equal(await p.locator("#settings .setting").count(),7,"offline settings");
 assert.equal(await p.locator("#lab-start").count(),1,"offline LAB");
 assert.equal(await p.locator("#case-content").count(),1,"offline CASE");
 await p.locator('[data-study-target="simulator"]').click();
 assert.equal(await p.locator("body").getAttribute("data-study-area"),"simulator");
 await p.locator('[data-study-target="clinical"]').click();
 assert.equal(await p.locator("#panel-case").isVisible(),true,"offline CASE visible");
 await p.locator('[data-study-target="learning"]').click();
 await p.locator("#open-reading").click();
 assert.equal(await p.locator("#reading-dialog").evaluate(x=>x.open),true,"offline accessible read-only dialog");
 await p.locator("#reading-close").click();
 assert.deepEqual(errors,[],"offline JavaScript runtime errors");
 await p.locator(".learning-room-entry").click();
 await p.waitForURL(/Boyacto_Independent_Learning\.html/);
 assert.equal(await p.locator("[data-action=start]").count()>0,true,"original Boyacto course");
 await p.locator("a.legacy-link").first().click();
 await p.waitForURL(/Ventilator_Interactive_Review\.html/);
 await p.waitForFunction(()=>document.getElementById("learning-progress-status")?.textContent?.includes("CORE:"));
 console.log("Offline one-click review: studio + Boyacto navigation and controls PASS");
}finally{await browser.close();}
