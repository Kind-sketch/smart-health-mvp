-- Create users table for user management
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin', 'health_worker')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create health_reports table
CREATE TABLE IF NOT EXISTS public.health_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  location TEXT NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  symptoms TEXT[] NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  age_group TEXT NOT NULL CHECK (age_group IN ('0-5', '6-17', '18-64', '65+')),
  gender TEXT CHECK (gender IN ('male', 'female', 'other')),
  additional_notes TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'resolved')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create water_sources table
CREATE TABLE IF NOT EXISTS public.water_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  source_type TEXT NOT NULL CHECK (source_type IN ('well', 'borehole', 'spring', 'river', 'lake', 'tap')),
  quality_status TEXT DEFAULT 'unknown' CHECK (quality_status IN ('safe', 'unsafe', 'contaminated', 'unknown')),
  last_tested TIMESTAMP WITH TIME ZONE,
  ph_level DECIMAL(3, 2),
  turbidity DECIMAL(5, 2),
  bacteria_count INTEGER,
  chemical_contaminants TEXT[],
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create water_quality_tests table
CREATE TABLE IF NOT EXISTS public.water_quality_tests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  water_source_id UUID NOT NULL REFERENCES public.water_sources(id) ON DELETE CASCADE,
  tested_by UUID REFERENCES public.users(id),
  test_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  ph_level DECIMAL(3, 2),
  turbidity DECIMAL(5, 2),
  bacteria_count INTEGER,
  chemical_contaminants TEXT[],
  overall_quality TEXT NOT NULL CHECK (overall_quality IN ('safe', 'unsafe', 'contaminated')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create alerts table for early warning system
CREATE TABLE IF NOT EXISTS public.alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  alert_type TEXT NOT NULL CHECK (alert_type IN ('health_outbreak', 'water_contamination', 'general')),
  severity TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  location TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  is_active BOOLEAN DEFAULT TRUE,
  created_by UUID REFERENCES public.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE
);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.health_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.water_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.water_quality_tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view their own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" ON public.users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- RLS Policies for health_reports table
CREATE POLICY "Users can view all health reports" ON public.health_reports
  FOR SELECT USING (true);

CREATE POLICY "Users can create their own health reports" ON public.health_reports
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own health reports" ON public.health_reports
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Admins can update any health report" ON public.health_reports
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND role IN ('admin', 'health_worker')
    )
  );

-- RLS Policies for water_sources table
CREATE POLICY "Anyone can view water sources" ON public.water_sources
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage water sources" ON public.water_sources
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND role IN ('admin', 'health_worker')
    )
  );

-- RLS Policies for water_quality_tests table
CREATE POLICY "Anyone can view water quality tests" ON public.water_quality_tests
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create water quality tests" ON public.water_quality_tests
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can update their own tests" ON public.water_quality_tests
  FOR UPDATE USING (auth.uid() = tested_by);

-- RLS Policies for alerts table
CREATE POLICY "Anyone can view active alerts" ON public.alerts
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage alerts" ON public.alerts
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND role IN ('admin', 'health_worker')
    )
  );

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_health_reports_location ON public.health_reports(location);
CREATE INDEX IF NOT EXISTS idx_health_reports_severity ON public.health_reports(severity);
CREATE INDEX IF NOT EXISTS idx_health_reports_created_at ON public.health_reports(created_at);
CREATE INDEX IF NOT EXISTS idx_water_sources_location ON public.water_sources(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_water_sources_quality ON public.water_sources(quality_status);
CREATE INDEX IF NOT EXISTS idx_alerts_active ON public.alerts(is_active);
CREATE INDEX IF NOT EXISTS idx_alerts_type ON public.alerts(alert_type);
