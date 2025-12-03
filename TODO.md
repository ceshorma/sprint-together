# TODO - SprintTogether

## 🎯 Prioridad Crítica (MVP Funcional)

### 🔐 Backend - Supabase Setup
- [ ] **Configurar Supabase Auth**
    - [ ] Crear proyecto en Supabase
    - [ ] Configurar Email/Password authentication
    - [ ] Configurar Google OAuth (opcional para MVP)
    - [ ] Crear variables de entorno (.env.local)
    - [ ] Instalar `@supabase/supabase-js` y `@supabase/auth-helpers-nextjs`
- [ ] **Crear Schema de Base de Datos**
    - [ ] Tabla `profiles` (extends auth.users)
    - [ ] Tabla `teams` (id, name, slug, created_at, owner_id)
    - [ ] Tabla `team_members` (team_id, user_id, role, joined_at)
    - [ ] Tabla `sprints` (id, team_id, duration, status, started_at, ended_at)
    - [ ] Tabla `sprint_participants` (sprint_id, user_id, task, result, points)
    - [ ] Tabla `weekly_stats` (user_id, team_id, week_start, total_points, sprints_count)
- [ ] **Row Level Security (RLS)**
    - [ ] Policies para `teams`: solo miembros ven su equipo
    - [ ] Policies para `sprints`: solo miembros del equipo
    - [ ] Policies para `weekly_stats`: solo miembros del equipo
- [ ] **Supabase Realtime**
    - [ ] Habilitar Realtime en tablas necesarias
    - [ ] Configurar Presence channel para Sprint Room
    - [ ] Configurar Broadcast channel para timer sync

### 🎨 UI & Auth Pages
- [ ] **Login Page** (`/login`)
    - [ ] Email/Password form
    - [ ] Google OAuth button
    - [ ] Link a /register
- [ ] **Register Page** (`/register`)
    - [ ] Email/Password/Display Name form
    - [ ] Auto-redirect después de signup
- [ ] **Onboarding Flow**
    - [ ] Crear equipo o unirse con invite link
    - [ ] Wizard de 2-3 pasos después de signup
- [ ] **Middleware de Protección**
    - [ ] Redirigir a /login si no autenticado
    - [ ] Rutas públicas: /, /login, /register, /pricing
    - [ ] Rutas protegidas: /dashboard, /sprint, /team, etc.

### 💾 Conectar UI con Backend
- [ ] **Dashboard con Datos Reales**
    - [ ] Query de stats del equipo desde Supabase
    - [ ] Reemplazar datos dummy en StatsCards
    - [ ] Activity Chart con datos reales
- [ ] **Sprint Room Funcional**
    - [ ] Crear/unirse a sprint en DB
    - [ ] Guardar tarea en check-in
    - [ ] Guardar resultado en check-out
    - [ ] Presence: mostrar usuarios online reales
    - [ ] Broadcast: sincronizar timer entre usuarios
- [ ] **Leaderboard con Datos Reales**
    - [ ] Query de weekly_stats del equipo
    - [ ] Ranking ordenado por puntos
    - [ ] Indicadores de tendencia (up/down)
- [ ] **Team Management Funcional**
    - [ ] Generar invite link único
    - [ ] Página /invite/[code] para unirse
    - [ ] Remove member (solo admins)
    - [ ] Change role (solo admins)

### 📊 Sistema de Puntos
- [ ] **Trigger/Function para Calcular Puntos**
    - [ ] +10 pts por unirse a sprint
    - [ ] +20 pts por completar tarea
    - [ ] +10 pts por progreso parcial
    - [ ] +5 pts por participar aunque bloqueado
- [ ] **Reset Semanal**
    - [ ] Supabase Edge Function con cron job
    - [ ] Resetea weekly_stats cada lunes 00:00 UTC
- [ ] **Streak Counter**
    - [ ] Calcular días consecutivos con sprints
    - [ ] Bonus +50 pts por 3-day streak

---

## 🎨 UX & Polish (Post-MVP Core)

### UI Improvements
- [x] **Welcome Modal**: Onboarding visual explicando el valor
- [x] **Demo Banner**: Indicar que es demo mode
- [x] **Value Proposition**: Copy mejorado en Dashboard, Sprint, Leaderboard
- [x] **Check-in/out Modals**: Diseño mejorado con puntos visibles
- [ ] **Reducir Timer Demo**: 2-5 min en vez de 25 para demo rápida
- [ ] **Persistir WelcomeModal**: localStorage para no mostrar siempre
- [ ] **Empty States**: Cuando no hay sprints, participantes, datos
- [ ] **Loading States**: Skeletons mientras carga data
- [ ] **Toast Notifications**: react-hot-toast para feedback
- [ ] **Error Boundaries**: Capturar errores y mostrar UI amigable

### Features Adicionales
- [ ] **Notificaciones Browser**: Sprint por empezar, sprint terminado
- [ ] **Responsive Mobile**: Optimizar para móviles
- [ ] **Dark Mode**: Toggle en Settings + persistencia
- [ ] **Configuración de Sonidos**: Enable/disable campana
- [ ] **Upload Avatar**: Supabase Storage para fotos de perfil
- [ ] **Sprint History**: Página con historial personal
- [ ] **Activity Chart**: Gráfico visual con recharts

### Global State
- [ ] **Zustand Store**
    - [ ] User session state
    - [ ] Active sprint state
    - [ ] Current task details
    - [ ] Team info
- [ ] **Timer Logic**: Web Workers para accuracy en background

---

## 🚀 Pre-Launch

### Landing Page
- [ ] **Página Principal** (`/`)
    - [ ] Hero section con propuesta de valor
    - [ ] Features section
    - [ ] How it works (3 pasos)
    - [ ] Pricing
    - [ ] FAQ
    - [ ] CTA + Waitlist

### SEO & Analytics
- [ ] **Meta Tags**: title, description, og:image
- [ ] **Analytics**: Vercel Analytics o Plausible
- [ ] **Tracking Events**: sprint_started, task_completed, team_created

### DevOps
- [ ] **Variables de Entorno**
    - [ ] Crear .env.example
    - [ ] Documentar todas las keys necesarias
- [ ] **README.md**: Setup instructions, arquitectura, comandos
- [ ] **Timezone Handling**: Consistencia para reset semanal

---

## 🧪 Testing & Launch

- [ ] **Beta Testing**: Reclutar 3-5 equipos reales
- [ ] **Feedback Loop**: Canal de Discord/Slack para feedback
- [ ] **Iterar sobre bugs**: Fix críticos antes de launch público
- [ ] **Testimonials**: Pedir testimonios a beta testers

---

## 🔗 Integraciones Futuras (Post-Launch)

- [ ] **Slack**: Notificaciones cuando sprint empieza/termina
- [ ] **Google Calendar**: Sync sprints programados
- [ ] **Linear/Jira**: Importar tasks
- [ ] **Zapier/Make**: Webhooks para automatizaciones
- [ ] **API Pública**: Para integraciones custom

---

## ✅ Completado

### Sprint Room
- [x] **3-2-1 Countdown**: Implementado
- [x] **Positive Affirmation**: Mensajes motivacionales random
- [x] **Task Check-in Modal**: Modal pidiendo tarea al iniciar
- [x] **Task Check-out Modal**: Modal con resultado (completado/progreso/bloqueado)
- [x] **Confetti Animation**: react-confetti al completar
- [x] **Sound Effects**: Campana al terminar timer

### Pages Created
- [x] **Team Page**: UI para gestión de miembros
- [x] **Settings Page**: Perfil y preferencias
- [x] **Dashboard**: Con value proposition mejorada
- [x] **Leaderboard**: Con sistema de puntos explicado
- [x] **Sprint Room**: Con participantes y timer

### Value Clarity
- [x] **Sidebar**: Tagline "Team accountability, not surveillance"
- [x] **ParticipantList**: Contexto de "body doubling effect"
- [x] **StatsCards**: Explicación de cada métrica
- [x] **Onboarding Modal**: WelcomeModal de 2 pasos
---

## 🏢 Sprint Room: Espacio de Co-Working Virtual

> Transformar el Sprint Room de un simple timer a un espacio de trabajo compartido real.
> Ordenado por: 🟢 Fácil → 🟡 Medio → 🔴 Difícil | Impacto: ⭐ a ⭐⭐⭐

### Tier 1: Quick Wins (1-2 horas c/u) 🟢
Alta visibilidad, bajo esfuerzo técnico.

- [ ] **Sonidos Ambientales** ⭐⭐⭐
    - Selector: Rain, Café, Fireplace, Forest, Lo-fi
    - Audio loops + volumen ajustable
    - *Técnico: Solo audio HTML5 + state local*

- [ ] **Quick Reactions** ⭐⭐⭐
    - Botones flotantes: 👏 🔥 💪 ☕ 🎉
    - Animación "floating emoji" visible para todos
    - *Técnico: Framer Motion + Supabase Broadcast*

- [x] **Status Personalizado** ⭐⭐ ✅
    - Estados: "Focused 🎧", "Available 💬", "BRB ☕", "Need help 🤔"
    - Componente: `StatusSelector.tsx`
    - Integrado en `ParticipantList.tsx`

- [ ] **Timezone Display** ⭐
    - Hora local de cada participante
    - *Técnico: Solo Intl.DateTimeFormat*

### Tier 2: Medium Effort (3-5 horas c/u) 🟡

- [x] **Now Playing - Música** ⭐⭐⭐ ✅
    - Widget "Now Playing" con UI tipo Spotify
    - Playlist presets: Deep Focus, Lo-fi Beats, Classical
    - Componente: `NowPlaying.tsx`
    - *Pendiente: Integración real con Spotify API*

- [x] **Mini Chat In-Sprint** ⭐⭐⭐ ✅
    - Chat efímero durante sprints (140 char limit)
    - Quick reactions: 👏 🔥 💪 ☕ 🎉
    - Componente flotante: `SprintChat.tsx`
    - *Pendiente: Conectar con Supabase Broadcast para real-time*

- [ ] **Virtual Backgrounds** ⭐⭐
    - Fondos animados: Café, Library, Rainy Window
    - *Técnico: CSS/Lottie animations*

- [ ] **Focus Mode Browser** ⭐⭐
    - Bloquea notificaciones + fullscreen
    - *Técnico: Notifications API + Fullscreen API*

- [ ] **Quick Links Compartidos** ⭐⭐
    - Panel de links del equipo (Figma, Notion, GitHub)
    - *Técnico: Tabla `team_links` en Supabase*

### Tier 3: Higher Effort (1-2 días c/u) 🔴

- [ ] **Pomodoro Sync con Breaks** ⭐⭐⭐
    - Breaks sincronizados (5 min corto, 15 min largo)
    - Actividades sugeridas en break

- [ ] **Slack Integration Widget** ⭐⭐⭐
    - Mostrar últimos mensajes de #focus
    - *Técnico: Slack OAuth*

- [ ] **Achievements & Badges** ⭐⭐
    - "First Sprint Together 🤝", "5-Day Streak 🔥"
    - Celebración al desbloquear

- [ ] **Team Celebration Sync** ⭐⭐
    - Confeti especial cuando TODOS completan

### Tier 4: Future Vision 🔮

- [ ] Shared Music Queue (Spotify Party style)
- [ ] Video Presence opcional (tipo Gather.town)
- [ ] AI Focus Coach (sugerencias personalizadas)