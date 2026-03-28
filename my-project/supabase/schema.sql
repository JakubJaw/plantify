-- Uruchom to w Supabase SQL Editor po stworzeniu projektu
-- supabase.com → project → SQL Editor → New query

-- Rośliny użytkownika
create table if not exists user_plants (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  trefle_id integer not null,
  name text not null,
  image_url text,
  date_added timestamp with time zone default now(),
  watering_days integer default 7,
  last_watered timestamp with time zone,
  notes text
);

-- Indeks na user_id dla szybkich zapytań
create index if not exists user_plants_user_id_idx on user_plants(user_id);

-- Eventy w kalendarzu
create table if not exists care_events (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  plant_id uuid references user_plants(id) on delete cascade,
  plant_name text not null,
  event_type text not null check (event_type in ('water', 'fertilize', 'replant', 'other')),
  scheduled_date date not null,
  completed boolean default false,
  created_at timestamp with time zone default now()
);

create index if not exists care_events_user_id_idx on care_events(user_id);
create index if not exists care_events_scheduled_date_idx on care_events(scheduled_date);

-- Row Level Security - każdy widzi tylko swoje dane
alter table user_plants enable row level security;
alter table care_events enable row level security;

create policy "Users can manage their own plants"
  on user_plants for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can manage their own events"
  on care_events for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
