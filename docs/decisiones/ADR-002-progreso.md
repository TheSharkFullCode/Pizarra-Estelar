# ADR-002: Dónde se guarda el progreso
Estado: Aceptada (temporal)
Fecha: 2026-12-07
## Contexto
El destino es Supabase (`user_progress` con RLS y login cerrado), pero todavía no existe el proyecto de Supabase.
## Opciones
1. Esperar a Supabase para guardar progreso.
2. Guardar ya en el navegador detrás de una única capa (`store/persistencia.ts`) y cambiar solo esa capa después.
## Decisión
Opción 2. El progreso lleva `version: 1` para poder migrarlo a Supabase sin perder nada.
## Consecuencias
Hasta T-09 el progreso es de un solo navegador.
