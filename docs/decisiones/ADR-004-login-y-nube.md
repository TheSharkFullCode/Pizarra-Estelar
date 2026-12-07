# ADR-004: Login y progreso en la nube
Estado: Aceptada
Fecha: 2026-12-07
## Contexto
Login cerrado (solo Oscar) y progreso visible en cualquier dispositivo. Oscar ya tiene un proyecto de Supabase (Finanzas Pro) y el plan gratis permite pocos proyectos.
## Opciones
1. Proyecto de Supabase nuevo: separación total; hay que crearlo y otro usuario.
2. Mismo proyecto que Finanzas Pro, con tabla propia `pizarra_progreso` y RLS: mismo usuario y nada que crear.
3. Backend Node propio con cookies httpOnly delante de Supabase: lo más seguro para la sesión, pero mucho más trabajo y un servidor que mantener.
## Decisión
Opción 2 (Oscar). La sesión se guarda en `sessionStorage` (se borra al cerrar la pestaña); el progreso también se guarda en el navegador como copia para trabajar sin conexión. Sin variables de entorno, la app funciona en modo local.
## Consecuencias
- Las dos apps comparten base de datos: si se borra el proyecto, se pierden las dos.
- El token de sesión es accesible desde JavaScript mientras la pestaña está abierta; mitigado porque la app no pinta HTML del alumno y no usa `innerHTML`. Si se quiere cookies httpOnly, se hará con el backend Node (T-14).
- El registro de usuarios nuevos debe estar desactivado en Supabase (Authentication → Sign In / Providers → "Allow new users to sign up" apagado); la app no tiene formulario de registro.
