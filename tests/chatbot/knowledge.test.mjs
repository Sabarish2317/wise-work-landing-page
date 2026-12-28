import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, unlinkSync } from 'node:fs';
test('knowledge inventory preserves all slides and separately identifies notes', () => {
 const path='knowledge-inventory-test.json';
 try {
  const output=execFileSync(process.execPath,['scripts/knowledge/manage.mjs','inventory',path],{encoding:'utf8'});
  const summary=JSON.parse(output.split('\n')[0]);
  const chunks=JSON.parse(readFileSync(path,'utf8'));
  assert.equal(summary.slides,163); assert.equal(summary.notes,88);
  assert.equal(chunks.filter(c=>c.source_id.endsWith('-NOTES')).length,88);
  assert.ok(chunks.every(c=>c.content_hash.length===64));
  assert.ok(chunks.filter(c=>c.source_id.endsWith('-NOTES')).every(c=>c.disclosure==='review_required'));
 } finally { try { unlinkSync(path); } catch {} }
});
