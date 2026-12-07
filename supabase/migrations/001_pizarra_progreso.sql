-- Pizarra Estelar: progreso del alumno. Va en el mismo proyecto que Finanzas Pro, en su propia tabla.
-- Cada usuario solo ve, crea, cambia y borra sus propias filas (RLS). Se puede ejecutar más de una vez.

create table if not exists public.pizarra_progreso (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  ejercicio_id text not null check (char_length(ejercicio_id) between 1 and 64),
  estado text not null check (estado in ('completado', 'repaso')),
  nivel_repaso smallint not null default 0 check (nivel_repaso between 0 and 10),
  proximo_repaso timestamptz,
  actualizado timestamptz not null default now(),
  primary key (user_id, ejercicio_id)
);

alter table public.pizarra_progreso enable row level security;

grant select, insert, update, delete on public.pizarra_progreso to authenticated;
revoke all on public.pizarra_progreso from anon;

drop policy if exists "pizarra_progreso: ver lo mío" on public.pizarra_progreso;
create policy "pizarra_progreso: ver lo mío" on public.pizarra_progreso
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "pizarra_progreso: crear lo mío" on public.pizarra_progreso;
create policy "pizarra_progreso: crear lo mío" on public.pizarra_progreso
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "pizarra_progreso: cambiar lo mío" on public.pizarra_progreso;
create policy "pizarra_progreso: cambiar lo mío" on public.pizarra_progreso
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "pizarra_progreso: borrar lo mío" on public.pizarra_progreso;
create policy "pizarra_progreso: borrar lo mío" on public.pizarra_progreso
  for delete to authenticated using ((select auth.uid()) = user_id);
