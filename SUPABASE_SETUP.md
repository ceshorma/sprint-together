# SprintTogether - Supabase Setup Guide

## 📋 Prerequisitos

1. Cuenta en [Supabase](https://supabase.com)
2. Node.js 18+ instalado

## 🚀 Setup Paso a Paso

### 1. Crear Proyecto en Supabase

1. Ve a [https://app.supabase.com](https://app.supabase.com)
2. Haz clic en "New Project"
3. Nombre: `sprint-together` (o el que prefieras)
4. Database Password: **Guarda esta contraseña en un lugar seguro**
5. Region: Elige la más cercana a tus usuarios
6. Plan: Free tier es suficiente para empezar

### 2. Obtener Credenciales

1. Ve a **Project Settings** → **API**
2. Copia los siguientes valores:
   - `Project URL` (ej: `https://xxxxx.supabase.co`)
   - `anon public` key
   - `service_role` key (solo si necesitas operaciones admin)

### 3. Configurar Variables de Entorno

1. Copia `.env.example` a `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Edita `.env.local` con tus credenciales:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-aqui
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

### 4. Ejecutar Migraciones de Base de Datos

**Opción A: SQL Editor (Recomendado para principiantes)**

1. Ve a **SQL Editor** en el dashboard de Supabase
2. Haz clic en "New query"
3. Copia y pega el contenido de `supabase/migrations/001_initial_schema.sql`
4. Haz clic en "Run" o presiona `Ctrl+Enter`
5. Verifica que no haya errores

**Opción B: Supabase CLI (Avanzado)**

```bash
# Instalar Supabase CLI
npm install -g supabase

# Login
supabase login

# Link proyecto
supabase link --project-ref tu-project-ref

# Ejecutar migraciones
supabase db push
```

### 5. Configurar Authentication

1. Ve a **Authentication** → **Providers**
2. **Email/Password**: Ya está habilitado por defecto
3. **Google OAuth** (Opcional para MVP):
   - Habilitar "Google"
   - Obtener Client ID y Secret de [Google Cloud Console](https://console.cloud.google.com)
   - Agregar redirect URL: `https://xxxxx.supabase.co/auth/v1/callback`

### 6. Habilitar Realtime

1. Ve a **Database** → **Replication**
2. Verifica que las siguientes tablas estén en la publicación `supabase_realtime`:
   - `sprints`
   - `sprint_participants`
   - `team_members`

Si no están, agrégalas:
```sql
ALTER PUBLICATION supabase_realtime ADD TABLE public.sprints;
ALTER PUBLICATION supabase_realtime ADD TABLE public.sprint_participants;
ALTER PUBLICATION supabase_realtime ADD TABLE public.team_members;
```

### 7. Verificar Setup

```bash
# Instalar dependencias si no lo hiciste
npm install

# Ejecutar en desarrollo
npm run dev
```

Visita `http://localhost:3000` - deberías ver la app corriendo.

## 🔍 Verificación de Tablas

Ve a **Table Editor** en Supabase y verifica que existan:

- ✅ `profiles`
- ✅ `teams`
- ✅ `team_members`
- ✅ `sprints`
- ✅ `sprint_participants`
- ✅ `weekly_stats`

## 📊 Datos de Prueba (Opcional)

Para probar la app con datos dummy, puedes ejecutar:

```sql
-- Crear un equipo de prueba
INSERT INTO public.teams (name, slug, owner_id)
VALUES ('Test Team', 'test-team', auth.uid());

-- Unirte al equipo
INSERT INTO public.team_members (team_id, user_id, role)
SELECT id, auth.uid(), 'admin'
FROM public.teams
WHERE slug = 'test-team';
```

## 🐛 Troubleshooting

### Error: "relation does not exist"
- Verifica que ejecutaste el script de migración completo
- Ve a Table Editor y confirma que las tablas existen

### Error: "JWT expired" o "Invalid token"
- Borra cookies del navegador
- Verifica que las credenciales en `.env.local` sean correctas

### RLS Policy Errors
- Ve a **Authentication** → **Policies**
- Verifica que las policies estén habilitadas para cada tabla

## 📚 Recursos

- [Supabase Docs](https://supabase.com/docs)
- [Auth Helpers for Next.js](https://supabase.com/docs/guides/auth/auth-helpers/nextjs)
- [Realtime Guide](https://supabase.com/docs/guides/realtime)

## 🆘 Soporte

Si tienes problemas, revisa:
1. Logs en Supabase Dashboard → **Logs**
2. Console del navegador (F12)
3. Terminal donde corre `npm run dev`
