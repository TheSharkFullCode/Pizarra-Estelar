-- Pizarra Estelar v3: toda la partida del alumno (estrellas, XP, racha y repasos) en una sola fila por usuario.
-- La tabla antigua pizarra_progreso no se toca. Se puede ejecutar más de una vez.

create table if not exists public.pizarra_partida (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  datos jsonb not null check (jsonb_typeof(datos) = 'object' and octet_length(datos::text) < 500000),
  actualizado timestamptz not null default now()
);

alter table public.pizarra_partida enable row level security;
revoke all on public.pizarra_partida from anon;
grant select, insert, update on public.pizarra_partida to authenticated;

drop policy if exists "pizarra_partida: ver lo mío" on public.pizarra_partida;
create policy "pizarra_partida: ver lo mío" on public.pizarra_partida
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "pizarra_partida: crear lo mío" on public.pizarra_partida;
create policy "pizarra_partida: crear lo mío" on public.pizarra_partida
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "pizarra_partida: cambiar lo mío" on public.pizarra_partida;
create policy "pizarra_partida: cambiar lo mío" on public.pizarra_partida
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
