-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- PROFILES TABLE (extends auth.users)
-- =============================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    display_name TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS for profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone"
    ON public.profiles FOR SELECT
    USING (true);

CREATE POLICY "Users can update their own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

-- =============================================
-- TEAMS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.teams (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    owner_id UUID REFERENCES auth.users(id) NOT NULL,
    invite_code TEXT UNIQUE DEFAULT encode(gen_random_bytes(8), 'hex'),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS for teams
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Team members can view their teams"
    ON public.teams FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.team_members
            WHERE team_members.team_id = teams.id
            AND team_members.user_id = auth.uid()
        )
    );

CREATE POLICY "Team owners can update their teams"
    ON public.teams FOR UPDATE
    USING (owner_id = auth.uid());

-- =============================================
-- TEAM_MEMBERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.team_members (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    team_id UUID REFERENCES public.teams(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role TEXT DEFAULT 'member' CHECK (role IN ('admin', 'member')),
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(team_id, user_id)
);

-- RLS for team_members
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Team members can view their team's members"
    ON public.team_members FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.team_members AS tm
            WHERE tm.team_id = team_members.team_id
            AND tm.user_id = auth.uid()
        )
    );

CREATE POLICY "Anyone can insert themselves as team member (via invite)"
    ON public.team_members FOR INSERT
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can delete team members"
    ON public.team_members FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM public.team_members AS tm
            WHERE tm.team_id = team_members.team_id
            AND tm.user_id = auth.uid()
            AND tm.role = 'admin'
        )
    );

-- =============================================
-- SPRINTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.sprints (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    team_id UUID REFERENCES public.teams(id) ON DELETE CASCADE NOT NULL,
    created_by UUID REFERENCES auth.users(id) NOT NULL,
    duration_minutes INTEGER NOT NULL DEFAULT 25 CHECK (duration_minutes IN (25, 50, 90)),
    status TEXT DEFAULT 'waiting' CHECK (status IN ('waiting', 'active', 'completed')),
    started_at TIMESTAMP WITH TIME ZONE,
    ended_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS for sprints
ALTER TABLE public.sprints ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Team members can view their team's sprints"
    ON public.sprints FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.team_members
            WHERE team_members.team_id = sprints.team_id
            AND team_members.user_id = auth.uid()
        )
    );

CREATE POLICY "Team members can create sprints"
    ON public.sprints FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.team_members
            WHERE team_members.team_id = team_id
            AND team_members.user_id = auth.uid()
        )
        AND created_by = auth.uid()
    );

CREATE POLICY "Sprint creator can update their sprint"
    ON public.sprints FOR UPDATE
    USING (created_by = auth.uid());

-- =============================================
-- SPRINT_PARTICIPANTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.sprint_participants (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    sprint_id UUID REFERENCES public.sprints(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    task TEXT NOT NULL,
    result TEXT CHECK (result IN ('completed', 'progress', 'blocked')),
    points INTEGER DEFAULT 0,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE,
    UNIQUE(sprint_id, user_id)
);

-- RLS for sprint_participants
ALTER TABLE public.sprint_participants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Team members can view sprint participants"
    ON public.sprint_participants FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.sprints
            JOIN public.team_members ON team_members.team_id = sprints.team_id
            WHERE sprints.id = sprint_participants.sprint_id
            AND team_members.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert themselves as participant"
    ON public.sprint_participants FOR INSERT
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update their own participation"
    ON public.sprint_participants FOR UPDATE
    USING (user_id = auth.uid());

-- =============================================
-- WEEKLY_STATS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.weekly_stats (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    team_id UUID REFERENCES public.teams(id) ON DELETE CASCADE NOT NULL,
    week_start DATE NOT NULL,
    total_points INTEGER DEFAULT 0,
    sprints_count INTEGER DEFAULT 0,
    tasks_completed INTEGER DEFAULT 0,
    current_streak INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, team_id, week_start)
);

-- RLS for weekly_stats
ALTER TABLE public.weekly_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Team members can view their team's stats"
    ON public.weekly_stats FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.team_members
            WHERE team_members.team_id = weekly_stats.team_id
            AND team_members.user_id = auth.uid()
        )
    );

-- =============================================
-- FUNCTIONS & TRIGGERS
-- =============================================

-- Function to create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, display_name, avatar_url)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)),
        NEW.raw_user_meta_data->>'avatar_url'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to calculate points when participant updates result
CREATE OR REPLACE FUNCTION public.calculate_sprint_points()
RETURNS TRIGGER AS $$
BEGIN
    -- Assign points based on result
    IF NEW.result = 'completed' THEN
        NEW.points := 20;
    ELSIF NEW.result = 'progress' THEN
        NEW.points := 10;
    ELSIF NEW.result = 'blocked' THEN
        NEW.points := 5;
    ELSE
        NEW.points := 10; -- Default for just participating
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to calculate points
DROP TRIGGER IF EXISTS calculate_points_trigger ON public.sprint_participants;
CREATE TRIGGER calculate_points_trigger
    BEFORE UPDATE OF result ON public.sprint_participants
    FOR EACH ROW EXECUTE FUNCTION public.calculate_sprint_points();

-- Function to update weekly stats
CREATE OR REPLACE FUNCTION public.update_weekly_stats()
RETURNS TRIGGER AS $$
DECLARE
    v_team_id UUID;
    v_week_start DATE;
BEGIN
    -- Get team_id from sprint
    SELECT team_id INTO v_team_id
    FROM public.sprints
    WHERE id = NEW.sprint_id;
    
    -- Get week start (Monday)
    v_week_start := DATE_TRUNC('week', NOW())::DATE;
    
    -- Upsert weekly stats
    INSERT INTO public.weekly_stats (user_id, team_id, week_start, total_points, sprints_count, tasks_completed)
    VALUES (
        NEW.user_id,
        v_team_id,
        v_week_start,
        COALESCE(NEW.points, 0),
        1,
        CASE WHEN NEW.result = 'completed' THEN 1 ELSE 0 END
    )
    ON CONFLICT (user_id, team_id, week_start)
    DO UPDATE SET
        total_points = weekly_stats.total_points + COALESCE(NEW.points, 0),
        sprints_count = weekly_stats.sprints_count + 1,
        tasks_completed = weekly_stats.tasks_completed + CASE WHEN NEW.result = 'completed' THEN 1 ELSE 0 END,
        updated_at = NOW();
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update weekly stats
DROP TRIGGER IF EXISTS update_stats_trigger ON public.sprint_participants;
CREATE TRIGGER update_stats_trigger
    AFTER INSERT OR UPDATE ON public.sprint_participants
    FOR EACH ROW EXECUTE FUNCTION public.update_weekly_stats();

-- =============================================
-- ENABLE REALTIME
-- =============================================
-- Enable realtime for tables that need it
ALTER PUBLICATION supabase_realtime ADD TABLE public.sprints;
ALTER PUBLICATION supabase_realtime ADD TABLE public.sprint_participants;
ALTER PUBLICATION supabase_realtime ADD TABLE public.team_members;
