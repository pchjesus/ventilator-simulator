import test from "node:test";
import assert from "node:assert/strict";
import {RELEASE_CATEGORIES, RELEASE_NOTES,notesForCategory,WORKBENCH_VERSION} from "../src/release-notes.js";
import {VERSION as MODEL_VERSION} from "../src/sim-model.js";
test("patch-note categories are unique, all entries are categorized",()=>{
 const categories=new Set(RELEASE_CATEGORIES.map(x=>x.id));
 assert.equal(categories.size,5);
 assert.equal(WORKBENCH_VERSION,"3.4.2");
 assert.equal(MODEL_VERSION,"0.5.4");
 assert.notEqual(WORKBENCH_VERSION,MODEL_VERSION);
 assert.equal(RELEASE_NOTES[0].version,WORKBENCH_VERSION);
 assert.equal(RELEASE_NOTES[0].track,"workbench");
 assert.equal(RELEASE_NOTES[1].version,"3.4.1");
 assert.equal(RELEASE_NOTES[1].track,"workbench");
 assert.equal(RELEASE_NOTES[2].version,"0.5.4");
 assert.equal(RELEASE_NOTES[3].version,"0.5.3.3");
 assert.equal(RELEASE_NOTES[4].version,"0.5.3");
 assert.equal(RELEASE_NOTES[5].version,"0.5.2.3");
 for(const version of RELEASE_NOTES){
  assert.ok(version.date);
  assert.ok(version.changes.length);
  for(const change of version.changes){
   assert.ok(categories.has(change.category));
   assert.ok(change.text.length>=15);
  }
 }
});
test("category filters retain only matching changes and preserve original data",()=>{
 assert.strictEqual(notesForCategory("all"),RELEASE_NOTES);
 for(const category of RELEASE_CATEGORIES){
  const notes=notesForCategory(category.id);
  assert.ok(notes.length>0,category.id);
  assert.ok(notes.every(x=>x.changes.length&&x.changes.every(c=>c.category===category.id)));
 }
 assert.deepEqual(notesForCategory("unknown"),[]);
 assert.ok(RELEASE_NOTES[0].changes.length>=2);
 assert.ok(RELEASE_NOTES[2].changes.length>=5);
});
