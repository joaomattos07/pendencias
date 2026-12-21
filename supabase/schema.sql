create table public.pendencias (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  quem text not null,
  o_que text not null,
  desde date not null default current_date,
  prazo date,
  resolvida_em timestamptz,
  criado_em timestamptz not null default now()
);

create index on public.pendencias (user_id, resolvida_em);

alter table public.pendencias enable row level security;

create policy "pendencias do dono"
on public.pendencias
for all
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.pendencias to authenticated;