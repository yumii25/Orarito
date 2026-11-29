-- Orarito · Supabase schema (Postgres) with row-level security.
-- Bilingual fields are *_en / *_ar. Every editable item has status Draft / In review / Published.
create type item_status as enum ('draft', 'review', 'published');
create type image_source as enum ('Temporary', 'Owned', 'Licensed');
create type evidence_level as enum ('established', 'moderate', 'studied');

-- Roles: admin / editor (founder, reviewers). Public users have no role row.
create table staff (user_id uuid primary key references auth.users, role text not null check (role in ('admin','editor')));
create function is_staff() returns boolean language sql stable as $$ select exists(select 1 from staff where user_id = auth.uid()) $$;

create table countries (code text primary key, currency text not null, name_en text, name_ar text, live boolean default false);
insert into countries values ('KW','KWD','Kuwait','الكويت', true), ('SA','SAR','Saudi Arabia','السعودية', false);

create table images (id uuid primary key default gen_random_uuid(), path text not null, alt_en text, alt_ar text,
  source image_source not null default 'Temporary', licence_note text, dentist_checked boolean default false, created_at timestamptz default now());

create table steps (slug text primary key, ord int, context_en text, context_ar text, title_en text, title_ar text, why_en text, why_ar text,
  dentist_note_en text, dentist_note_ar text, video_url text, captions_url text, poster_image uuid references images, next_slug text,
  status item_status default 'draft', updated_at timestamptz default now());
create table step_variants (id uuid primary key default gen_random_uuid(), step_slug text references steps on delete cascade, key text,
  label_en text, label_ar text, instructions_en text[], instructions_ar text[], guide_category text);

create table articles (slug text primary key, question_en text, question_ar text, short_en text, short_ar text,
  practice_en text[], practice_ar text[], not_settled_en text[], not_settled_ar text[], see_dentist_en text, see_dentist_ar text,
  level evidence_level, related_step text references steps, minutes int, hero_image uuid references images,
  reviewed_by text, last_reviewed date, status item_status default 'draft');
create table article_claims (id uuid primary key default gen_random_uuid(), article_slug text references articles on delete cascade,
  claim_en text, claim_ar text, level evidence_level, source text);

create table brands (id uuid primary key default gen_random_uuid(), name text unique not null, status item_status default 'draft');
create table categories (slug text primary key, name_en text, name_ar text, does_en text, does_ar text, who_en text, who_ar text,
  cannot_replace_en text, cannot_replace_ar text, step_slug text, status item_status default 'draft');
create table products (id text primary key, category text references categories, brand_id uuid references brands, name text,
  head_family text, specs jsonb default '[]', commission boolean default false, image uuid references images, status item_status default 'draft');
create table compatible_heads (handle_family text, head_product text references products, primary key (handle_family, head_product));
create table stores (id uuid primary key default gen_random_uuid(), name text, country text references countries, kind text,
  affiliate_programme text, affiliate_confirmed boolean default false);
create table availability (id uuid primary key default gen_random_uuid(), product_id text references products on delete cascade,
  store_id uuid references stores, price numeric(10,3), currency text, url text, stock text,
  last_verified_at date not null, status item_status default 'draft');
create view stale_availability as select * from availability where last_verified_at < current_date - 60;  -- admin queue

create table ingredients (slug text primary key, name_en text, name_ar text, does_en text, does_ar text, level evidence_level,
  good_for_en text, good_for_ar text, not_ideal_en text, not_ideal_ar text, not_substitute_en text, not_substitute_ar text,
  sources text[], status item_status default 'draft');

create table quiz (id int primary key default 1, questions jsonb, logic jsonb, status item_status default 'draft');
create table challenge_days (n int primary key check (n between 1 and 21), track text default 'standard', title_en text, title_ar text, step_slug text, status item_status default 'draft');
create table site_copy (key text primary key, en text, ar text);

-- User data (magic-link users, 18+ only). Health answers require explicit consent and are minimised.
create table profiles (user_id uuid primary key references auth.users, first_name text, country text references countries,
  is_adult boolean not null check (is_adult), health_consent_at timestamptz, marketing_consent_at timestamptz, created_at timestamptz default now());
create table routines (user_id uuid primary key references auth.users, answers jsonb, steps text[], updated_at timestamptz default now());
create table shelf_items (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users, product_id text references products,
  manual_name text, reminder boolean default false, created_at timestamptz default now());
create table challenges (user_id uuid primary key references auth.users, track text, started_at date, day1 jsonb, day21 jsonb, publish_consent boolean default false);
create table checkins (user_id uuid references auth.users, day int, did boolean, bleeding boolean, created_at timestamptz default now(), primary key (user_id, day));
create table subscribers (email text primary key, list text check (list in ('newsletter','founding','lama','reminders')),
  confirmed_at timestamptz, locale text, created_at timestamptz default now());

-- Analytics (consent-gated, no PII). source separates prompted (utm from our emails) vs unprompted returns.
create table events (id bigserial primary key, name text not null, props jsonb, user_id uuid, anon_id text, source text, at timestamptz default now());

-- RLS: content readable when published; staff edit everything; users only their own rows.
do $$ declare t text; begin
  foreach t in array array['steps','articles','categories','products','availability','ingredients','challenge_days','brands'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy pub_read on %I for select using (status = ''published'' or is_staff())', t);
    execute format('create policy staff_write on %I for all using (is_staff()) with check (is_staff())', t);
  end loop;
  foreach t in array array['profiles','routines','challenges','checkins'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy own on %I for all using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;
alter table shelf_items enable row level security;
create policy own on shelf_items for all using (user_id = auth.uid()) with check (user_id = auth.uid());
alter table events enable row level security;
create policy insert_only on events for insert with check (true);
create policy staff_read on events for select using (is_staff());

-- Weekly dashboard + prompted vs unprompted returns (brief §4).
create view weekly_events as select date_trunc('week', at) wk, name, count(*) n from events group by 1,2;
create view returns_split as select date_trunc('week', at) wk,
  count(*) filter (where name = 'unprompted_return') unprompted,
  count(*) filter (where name = 'referral_landing' or source is not null) prompted
  from events group by 1;

-- Whisper It (29 Nov 2026, her yes to Supabase): anonymous questions. Visitors may only INSERT; only the owner reads them (Supabase dashboard / admin later).
create table if not exists public.whisper_questions (
  id uuid primary key default gen_random_uuid(),
  question text not null check (char_length(question) between 3 and 2000),
  locale text not null default 'en',
  created_at timestamptz not null default now()
);
alter table public.whisper_questions enable row level security;
drop policy if exists "anyone can whisper" on public.whisper_questions;
create policy "anyone can whisper" on public.whisper_questions for insert to anon with check (true);
