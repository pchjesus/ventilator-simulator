import assert from "node:assert/strict";
import {chromium} from "playwright";
import {mkdir} from "node:fs/promises";
await mkdir("artifacts/browser",{recursive:true});
const browser=await chromium.launch({headless:true});
try{
 for(const [width,height] of [[320,700],[360,780],[390,844],[700,880],[1024,768],[1100,800],[1101,768],[1280,720],[1366,768],[1440,900],[1920,1080]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:"reduce"});
  const errors=[];page.on("pageerror",error=>errors.push(error.message));
  await page.goto("http://127.0.0.1:8077/",{waitUntil:"networkidle"});
  await page.waitForFunction(()=>document.querySelectorAll("#settings .setting").length===7);
  assert.equal(await page.locator("#version").textContent(),"V3.4.2");
  assert.match(await page.title(),/Workbench V3[.]4[.]2/);
  if(width===1366){
   // Workbench V3 uses a real, initially collapsed tools disclosure at desktop and mobile sizes.
   await page.locator("#mobile-tools > summary").click();
   assert.equal(await page.locator("#mobile-tools").getAttribute("open"),"");
   await page.locator("#open-manual").click();
   const manual=await page.locator("#manual-dialog-body").textContent();
   assert.match(manual,/Workbench V3[.]4[.]2/);
   assert.match(manual,/v0[.]5[.]4/);
   assert.match(manual,/자동 저장되지/);
   await page.locator('#manual-dialog [data-close-dialog="manual-dialog"]').click();
   // Closing a modal also closes the tools menu via the existing outside-click handler.
   if(await page.locator("#mobile-tools").getAttribute("open")===null){
    await page.locator("#mobile-tools > summary").click();
   }
   await page.locator("#open-changelog").click();
   assert.equal(await page.locator("#changelog-dialog-body .release-entry h3").first().textContent(),"Workbench V3.4.2");
   await page.locator('#changelog-dialog [data-close-dialog="changelog-dialog"]').click();
  }
  const visible=async selector=>await page.locator(selector).evaluateAll(els=>els.filter(el=>getComputedStyle(el).display!=="none").length);
  assert.equal(await page.locator("#settings .setting").count(),7);
  assert.equal(await page.locator("#monitor .readout").count(),7);
  assert.equal(await page.locator(".learning-room-entry").getAttribute("href"),"./learn.html");
  assert.equal(await visible("#monitor .readout"),4);
  assert.equal(await visible("#settings .setting"),4);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),"no horizontal overflow "+width);
  const bounds=async()=>await page.evaluate(()=>{const a=document.querySelector("#device-panel").getBoundingClientRect(),b=document.querySelector("#learning-panel").getBoundingClientRect();return [a.width,b.width]});
  if(width>1100){
   assert.equal(await page.locator("#device-panel").isVisible(),true);
   assert.equal(await page.locator("#learning-panel").isVisible(),true);
   const before=await bounds();
   for(const name of ["concepts","quiz","lab","case","review","concepts"]){
    await page.locator('[data-learning-jump="'+name+'"]').click();
    assert.equal(await page.locator(".learning-quick-nav [aria-current=step]").getAttribute("data-learning-jump"),name,"selected "+name+" at "+width);
    assert.equal(await page.locator("#panel-case").isVisible(),name==="case","CASE visibility "+name);
    const after=await bounds();
    assert.ok(Math.abs(before[0]-after[0])<1&&Math.abs(before[1]-after[1])<1,"panel width drift at "+width+" "+name+": "+before+" → "+after);
   }
   await page.locator(".wb3-layout>summary").click();
   await page.locator('[data-wb3-layout="study"]').click();
   const chosen=await bounds();
   await page.locator('[data-learning-jump="case"]').click();
   const unchanged=await bounds();
   assert.ok(Math.abs(chosen[0]-unchanged[0])<1&&Math.abs(chosen[1]-unchanged[1])<1,"study width drifts at "+width);
   await page.locator(".wb3-layout>summary").click();
   await page.locator('[data-wb3-layout="balanced"]').click();
  }else{
   assert.equal(await page.locator("#device-panel").isVisible(),false);
   await page.locator("#wb3-mobile-switch").click();
   assert.equal(await page.locator("#device-panel").isVisible(),true);
   assert.equal(await page.locator("#learning-panel").isVisible(),false);
   await page.locator("#mobile-learning-back").click();
  }
  await page.locator('[data-wb3-level="detail"]').click();
  assert.equal(await visible("#settings .setting"),7);
  assert.equal(await visible("#monitor .readout"),7);
  await page.locator('[data-wb3-level="basic"]').click();
  if(width<=1100)await page.locator("#wb3-mobile-switch").click();
  await page.locator('#settings [data-setting-id="peep"] .setting-select').click();
  assert.equal(await page.locator("#setting-editor").evaluate(el=>el.open),true);
  await page.locator("#editor-cancel").click();
  assert.equal(await page.locator("#setting-editor").evaluate(el=>el.open),false);
  if(width<=1100)await page.locator("#wb3-mobile-switch").click();
  await page.locator('[data-learning-jump="case"]').click();
  assert.equal(await page.locator(".learning-quick-nav [aria-current=step]").getAttribute("data-learning-jump"),"case");
  assert.equal(await page.locator("#panel-case").isVisible(),true);
  assert.deepEqual(errors,[],"JavaScript errors "+width);
  if(width===1366||width===360)await page.screenshot({path:"artifacts/browser/workbench-v3-"+width+".png",fullPage:false});
  await page.close();
 }
 console.log("V3.1 responsive workbench + fixed ratio + CASE + settings PASS");
}finally{await browser.close();}
