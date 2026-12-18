-- Apply only to a development/staging project after review. 768-dimensional Gemini embeddings.
create extension if not exists vector with schema extensions;
create table public.ww_kb_versions (id uuid primary key default gen_random_uuid(), checksum text not null unique, storage_path text not null, embedding_model text not null, embedding_dim int not null check (embedding_dim = 768), status text not null default 'draft' check (status in ('draft','active','archived')), created_at timestamptz not null default now(), activated_at timestamptz);
create unique index ww_one_active_version on public.ww_kb_versions ((status)) where status = 'active';
create table public.ww_kb_chunks (id uuid primary key default gen_random_uuid(), version_id uuid not null references public.ww_kb_versions on delete cascade, source_id text not null, title text not null, content text not null, content_hash text not null, disclosure text not null, status text not null default 'draft' check (status in ('draft','approved')), approved_by text, approved_at timestamptz, embedding extensions.vector(768), public_url text, unique(version_id, source_id, content_hash), check (status <> 'approved' or (approved_by is not null and approved_at is not null and embedding is not null)));
create table public.ww_chat_limits (bucket text primary key, timestamps timestamptz[] not null default '{}');
alter table public.ww_kb_versions enable row level security;
alter table public.ww_kb_chunks enable row level security;
alter table public.ww_chat_limits enable row level security;
revoke all on public.ww_kb_versions, public.ww_kb_chunks, public.ww_chat_limits from public, anon, authenticated;
create or replace function public.ww_match_kb(query_embedding extensions.vector(768), expected_model text, min_score float, result_limit int) returns table(source_id text, title text, content text, public_url text, similarity float) language sql security invoker set search_path = '' as $$
 select c.source_id, c.title, c.content, c.public_url, (1 - (c.embedding operator(extensions.<=>) query_embedding))::float from public.ww_kb_chunks c join public.ww_kb_versions v on v.id = c.version_id where v.status = 'active' and v.embedding_model = expected_model and v.embedding_dim = 768 and c.status = 'approved' and c.embedding is not null and 1 - (c.embedding operator(extensions.<=>) query_embedding) >= min_score order by c.embedding operator(extensions.<=>) query_embedding limit least(greatest(result_limit, 1), 10);
$$;
create or replace function public.ww_activate_kb(target uuid) returns void language plpgsql security invoker set search_path = '' as $$
begin
 perform pg_advisory_xact_lock(178278102);
 if not exists(select 1 from public.ww_kb_versions where id=target) or not exists(select 1 from public.ww_kb_chunks where version_id=target and status='approved') then raise exception 'Version missing or has no approved chunks'; end if;
 update public.ww_kb_versions set status='archived' where status='active';
 update public.ww_kb_versions set status='active', activated_at=now() where id=target;
end $$;
create or replace function public.ww_chat_allow(bucket_id text, max_requests int, window_seconds int) returns boolean language plpgsql security invoker set search_path = '' as $$
declare recent timestamptz[];
begin
 insert into public.ww_chat_limits(bucket,timestamps) values(bucket_id, '{}') on conflict(bucket) do nothing;
 select array(select t from unnest(l.timestamps) t where t > now() - make_interval(secs => window_seconds)) into recent from public.ww_chat_limits l where l.bucket=bucket_id for update;
 if cardinality(recent) >= max_requests then return false; end if;
 update public.ww_chat_limits set timestamps=recent || now() where bucket=bucket_id;
 return true;
end $$;
revoke all on function public.ww_match_kb(extensions.vector, text, float, int), public.ww_activate_kb(uuid), public.ww_chat_allow(text,int,int) from public, anon, authenticated;
grant execute on function public.ww_match_kb(extensions.vector, text, float, int), public.ww_activate_kb(uuid), public.ww_chat_allow(text,int,int) to service_role;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('wisework-chatbot-knowledge','wisework-chatbot-knowledge',false,10485760,array['text/markdown','text/plain']) on conflict (id) do nothing;

