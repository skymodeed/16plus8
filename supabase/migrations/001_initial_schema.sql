-- Initial database schema for 16+8 fasting app

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) UNIQUE,
  nickname VARCHAR(50),
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  -- Fasting preferences
  fasting_type VARCHAR(20) DEFAULT '16:8',
  eating_window_start TIME DEFAULT '08:00',
  eating_window_duration INTEGER DEFAULT 8,

  -- Reminder settings
  reminder_enabled BOOLEAN DEFAULT true,
  reminder_before_start INTEGER DEFAULT 15,
  reminder_before_end INTEGER DEFAULT 15,

  timezone VARCHAR(50) DEFAULT 'Asia/Shanghai',
  language VARCHAR(10) DEFAULT 'zh-CN'
);

-- Fasting records table
CREATE TABLE IF NOT EXISTS fasting_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,

  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ,
  planned_duration INTEGER NOT NULL,
  actual_duration INTEGER,

  status VARCHAR(20) DEFAULT 'ongoing',

  note TEXT,
  mood INTEGER CHECK (mood >= 1 AND mood <= 5),

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Check-in records table
CREATE TABLE IF NOT EXISTS check_in_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  check_in_date DATE NOT NULL,
  streak_count INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(user_id, check_in_date)
);

-- Reminder settings table
CREATE TABLE IF NOT EXISTS reminder_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,

  reminder_type VARCHAR(30) NOT NULL,

  enabled BOOLEAN DEFAULT true,
  notify_time TIME,
  notify_offset INTEGER,

  repeat_days INTEGER[] DEFAULT '{0,1,2,3,4,5,6}',

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(user_id, reminder_type)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_fasting_records_user_id ON fasting_records(user_id);
CREATE INDEX IF NOT EXISTS idx_fasting_records_date ON fasting_records(start_time);
CREATE INDEX IF NOT EXISTS idx_fasting_records_status ON fasting_records(status);
CREATE INDEX IF NOT EXISTS idx_check_in_user_date ON check_in_records(user_id, check_in_date);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE fasting_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE check_in_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE reminder_settings ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can only access own data" ON users
  FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can only access own fasting records" ON fasting_records
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can only access own check-ins" ON check_in_records
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can only access own reminder settings" ON reminder_settings
  FOR ALL USING (auth.uid() = user_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_fasting_records_updated_at BEFORE UPDATE ON fasting_records
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reminder_settings_updated_at BEFORE UPDATE ON reminder_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
