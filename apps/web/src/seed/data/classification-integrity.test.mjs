import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { unambiguousClassifications } from './classification-integrity.ts'
test('conflicting rows cannot race on a unique code or silently overwrite one another',()=>{
 const rows=[{mor_code:'1',name:'A'},{mor_code:'2',name:'B'},{mor_code:'1',name:'C'}];
 const result=unambiguousClassifications(rows);
 assert.deepEqual(result.records,[rows[1]]);assert.deepEqual(result.conflicts,[{code:'1',entries:[rows[0],rows[2]]}]);assert.equal(rows.length,3);
});
test('the bundled source discrepancy is visible and preserved for review',()=>{
 const rows=JSON.parse(readFileSync(new URL('./sectors.json',import.meta.url)));
 const result=unambiguousClassifications(rows);
 assert.equal(rows.length,519);assert.equal(result.records.length,517);assert.equal(result.conflicts.length,1);assert.equal(result.conflicts[0].code,'21112');assert.equal(result.conflicts[0].entries.length,2);
});
