-- Run this once in the Supabase SQL editor.
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 1 and 60),
  rating int not null check (rating between 1 and 5),
  body text not null check (char_length(btrim(body)) between 10 and 1000),
  client_id uuid not null,
  approved boolean not null default false
);

alter table public.reviews enable row level security;

-- Visitors may insert only unapproved rows, and may read only approved rows.
create policy "anyone can submit" on public.reviews for insert to anon
  with check (approved = false);
create policy "public reads approved" on public.reviews for select to anon
  using (approved = true);

-- Column-level grants keep client_id private and stop visitors from setting 'approved'.
revoke all on public.reviews from anon;
grant select (id, created_at, name, rating, body) on public.reviews to anon;
grant insert (name, rating, body, client_id) on public.reviews to anon;

-- Abuse limits: one review per browser per 24h, and a global flood cap.
create or replace function public.limit_review_rate() returns trigger as $$
begin
  if exists (select 1 from public.reviews where client_id = new.client_id and created_at > now() - interval '24 hours') then
    raise exception 'rate_limited_client';
  end if;
  if (select count(*) from public.reviews where created_at > now() - interval '1 hour') >= 20 then
    raise exception 'rate_limited_global';
  end if;
  return new;
end $$ language plpgsql security definer;

create trigger reviews_rate_limit before insert on public.reviews
  for each row execute function public.limit_review_rate();

-- Moderation: open Table Editor > reviews and tick "approved" to publish a review.
