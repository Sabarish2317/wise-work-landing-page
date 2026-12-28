import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { GoogleGenAI } from '@google/genai';
import { createClient } from '@supabase/supabase-js';
import nextEnv from '@next/env';
const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());
const hash = s => createHash('sha256').update(s).digest('hex');
const [command = 'inventory', argument, actor] = process.argv.slice(2);
const required = name => { const v = process.env[name]; if (!v) throw new Error(`Missing ${name}`); return v; };
const model = () => required('GEMINI_EMBEDDING_MODEL');
const db = () => createClient(required('SUPABASE_URL'), required('SUPABASE_SERVICE_ROLE_KEY'), { auth: { persistSession: false } });
const check = result => { if (result.error) throw new Error(result.error.message); return result.data; };
const path = 'docs/WISEWORK_KNOWLEDGE_BASE.md';
function parse(text) {
 const parts = [...text.matchAll(/^### \[([A-Z]+-\d+)\] (.+)\s*$/gm)];
 const chunks = [];
 for (let i = 0; i < parts.length; i++) {
  const m = parts[i]; let body = text.slice(m.index, parts[i+1]?.index ?? text.length).split(/^## Source deck:/m)[0];
  const noteIndex = body.search(/^\*\*Speaker notes/m);
  const notes = noteIndex < 0 ? '' : body.slice(noteIndex).trim();
  if (noteIndex >= 0) body = body.slice(0, noteIndex);
  // Visual observations and notes require separate review and never inherit slide approval.
  const visualIndex = body.search(/^\*\*Visual observation/m);
  const visual = visualIndex < 0 ? '' : body.slice(visualIndex).trim();
  if (visualIndex >= 0) body = body.slice(0, visualIndex);
  for (const [suffix, content] of [['', body.trim()], ['-VISUAL', visual], ['-NOTES', notes]]) if (content) chunks.push({ source_id: m[1] + suffix, title: m[2].trim(), content, content_hash: hash(content), disclosure: suffix ? 'review_required' : (/Disclosure: public_candidate/.test(body) ? 'public_candidate' : 'review_required') });
 }
 return { chunks, slides: parts.map(m => m[1]) };
}
if (command === 'inventory' || command === 'ingest') {
 const text = await readFile(path, 'utf8'); const { chunks, slides } = parse(text);
 const expected = { SERVICES:21, SECURITY:25, ULTIMA:34, MIGRATE:25, ISTRUCT:23, MAESTRO:35 };
 for (const [prefix, count] of Object.entries(expected)) for (let i=1;i<=count;i++) if (!slides.includes(`${prefix}-${String(i).padStart(2,'0')}`)) throw new Error(`Missing ${prefix}-${i}`);
 if (new Set(slides).size !== 163 || slides.length !== 163) throw new Error('Duplicate or unexpected slide IDs');
 console.log(JSON.stringify({ slides: slides.length, notes: chunks.filter(c => c.source_id.endsWith('-NOTES')).length, chunks: chunks.length, checksum: hash(text) }));
 if (command === 'inventory') { await writeFile(argument || 'knowledge-inventory.json', JSON.stringify(chunks, null, 2)); console.log('Private review inventory written; no network calls.'); }
 else {
  const client=db(), checksum=hash(text), bucket=process.env.SUPABASE_KB_BUCKET || 'wisework-chatbot-knowledge';
  const storagePath=`knowledge/${checksum}/WISEWORK_KNOWLEDGE_BASE.md`;
  check(await client.storage.from(bucket).upload(storagePath, Buffer.from(text), { contentType:'text/markdown', upsert:true }));
  const version=check(await client.from('ww_kb_versions').upsert({checksum,storage_path:storagePath,embedding_model:model(),embedding_dim:768}, {onConflict:'checksum',ignoreDuplicates:true}).select());
  const id=version[0]?.id || check(await client.from('ww_kb_versions').select('id').eq('checksum',checksum).single()).id;
  for (const chunk of chunks) check(await client.from('ww_kb_chunks').upsert({...chunk,version_id:id}, {onConflict:'version_id,source_id,content_hash',ignoreDuplicates:true}));
  console.log(`Draft version: ${id}. No chunks approved or published.`);
 }
} else if (command === 'approve') {
 if (!argument || !actor) throw new Error('Usage: approve <manifest.json> <reviewer>');
 const manifest=JSON.parse(await readFile(argument,'utf8')); if (!manifest.versionId || !Array.isArray(manifest.chunks) || !manifest.chunks.length) throw new Error('Manifest requires versionId and chunks [{source_id,content_hash}]');
 const client=db(), ai=new GoogleGenAI({apiKey:required('GEMINI_API_KEY')});
 const version=check(await client.from('ww_kb_versions').select('*').eq('id',manifest.versionId).single());
 if (version.embedding_model!==model() || version.embedding_dim!==768 || version.status==='active') throw new Error('Model mismatch or version is active');
 for (const item of manifest.chunks) {
  const chunk=check(await client.from('ww_kb_chunks').select('*').eq('version_id',version.id).eq('source_id',item.source_id).eq('content_hash',item.content_hash).single());
  const response=await ai.models.embedContent({model:model(),contents:chunk.content,config:{outputDimensionality:768,taskType:'RETRIEVAL_DOCUMENT'}});
  const values=response.embeddings?.[0]?.values; if (!values || values.length!==768) throw new Error('Invalid embedding dimension');
  check(await client.from('ww_kb_chunks').update({embedding:values,status:'approved',approved_by:actor,approved_at:new Date().toISOString()}).eq('id',chunk.id));
 }
 console.log(`Approved ${manifest.chunks.length} explicitly reviewed chunks; version is not published.`);
} else if (command === 'publish' || command === 'rollback') {
 if (!argument) throw new Error('Supply a version UUID');
 check(await db().rpc('ww_activate_kb',{target:argument})); console.log(`Activated ${argument}`);
} else throw new Error('Commands: inventory, ingest, approve, publish, rollback');

