-- Migration 0012: biohack_protocols + biohack_entries + RLS
-- Tracks biohacking protocols and daily session entries

create table public.biohack_protocols (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  type text check (type in ('sauna', 'cold_plunge', 'fasting', 'breathwork', 'meditation', 'red_light', 'other')),
  description text,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table public.biohack_entries (
  id bigserial primary key,
  protocol_id bigint not null references public.biohack_protocols(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  entry_date date not null,
  duration_min integer,
  perceived_effect integer check (perceived_effect between 1 and 5),
  notes text,
  created_at timestamptz default now()
);

-- Indexes
create index idx_biohack_entries_user_date
  on public.biohack_entries (user_id, entry_date);

create index idx_biohack_entries_protocol
  on public.biohack_entries (protocol_id);

-- RLS: enable
alter table public.biohack_protocols enable row level security;
alter table public.biohack_entries enable row level security;

-- RLS: protocols
create policy "Users can manage own protocols"
  on public.biohack_protocols for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- RLS: entries
create policy "Users can manage own entries"
  on public.biohack_entries for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
