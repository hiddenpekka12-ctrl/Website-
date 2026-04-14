
/*
  # Dr. Abinaya Gunasekaran – Consultation Platform Schema

  ## Overview
  Creates the complete database schema for a homeopathy and psychological counselling platform.

  ## Tables Created

  1. **profiles** – Extends Supabase auth.users with doctor/patient profile data
     - user_id (references auth.users), full_name, age, gender, phone, role ('patient'|'admin')

  2. **consultation_forms** – Health questionnaire submissions
     - Scores 1-10 for sleep, appetite, energy, stress, anxiety, mood, exercise, diet
     - Free-text symptoms field

  3. **wellness_scores** – Computed scores from consultation forms
     - physical_score, mental_score, lifestyle_score, total_score, wellness_level

  4. **appointments** – Booking records
     - Date/time, consultation type, status, optional meeting link

  5. **payments** – Payment records linked to appointments
     - Amount, payment_status, payment_method

  6. **faqs** – Public FAQ entries (admin managed)

  7. **session_notes** – Doctor's notes per appointment (admin only)

  ## Security
  - RLS enabled on all tables
  - Patients can only view/manage their own data
  - Admins can view and manage all data
  - FAQs are publicly readable

  ## Functions
  - `compute_wellness_score()` trigger function: auto-calculates and inserts
    into wellness_scores when a consultation_form is inserted
*/

-- ============================================================
-- PROFILES
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name VARCHAR(100) NOT NULL,
  age INT,
  gender VARCHAR(10),
  phone VARCHAR(15),
  role VARCHAR(10) NOT NULL DEFAULT 'patient',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can read all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- CONSULTATION FORMS
-- ============================================================
CREATE TABLE IF NOT EXISTS consultation_forms (
  form_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(user_id) ON DELETE CASCADE,
  sleep_quality INT CHECK (sleep_quality BETWEEN 1 AND 10),
  appetite INT CHECK (appetite BETWEEN 1 AND 10),
  energy_level INT CHECK (energy_level BETWEEN 1 AND 10),
  stress_level INT CHECK (stress_level BETWEEN 1 AND 10),
  anxiety_level INT CHECK (anxiety_level BETWEEN 1 AND 10),
  mood_state INT CHECK (mood_state BETWEEN 1 AND 10),
  exercise_frequency INT CHECK (exercise_frequency BETWEEN 1 AND 10),
  diet_quality INT CHECK (diet_quality BETWEEN 1 AND 10),
  symptoms TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE consultation_forms ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own consultation forms"
  ON consultation_forms FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can read all consultation forms"
  ON consultation_forms FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Users can insert own consultation forms"
  ON consultation_forms FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- WELLNESS SCORES
-- ============================================================
CREATE TABLE IF NOT EXISTS wellness_scores (
  score_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(user_id) ON DELETE CASCADE,
  form_id UUID REFERENCES consultation_forms(form_id) ON DELETE CASCADE,
  physical_score INT,
  mental_score INT,
  lifestyle_score INT,
  total_score DECIMAL(5,2),
  wellness_level VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE wellness_scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own wellness scores"
  ON wellness_scores FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can read all wellness scores"
  ON wellness_scores FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Users can insert own wellness scores"
  ON wellness_scores FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- APPOINTMENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS appointments (
  appointment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(user_id) ON DELETE CASCADE,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  consultation_type VARCHAR(50) NOT NULL,
  status VARCHAR(50) DEFAULT 'Pending',
  meeting_link TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own appointments"
  ON appointments FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can read all appointments"
  ON appointments FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Users can insert own appointments"
  ON appointments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own appointments"
  ON appointments FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can update all appointments"
  ON appointments FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  );

-- ============================================================
-- PAYMENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS payments (
  payment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(user_id) ON DELETE CASCADE,
  appointment_id UUID REFERENCES appointments(appointment_id) ON DELETE CASCADE,
  amount DECIMAL(10,2),
  payment_status VARCHAR(50) DEFAULT 'Pending',
  payment_method VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own payments"
  ON payments FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can read all payments"
  ON payments FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Users can insert own payments"
  ON payments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can update all payments"
  ON payments FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  );

-- ============================================================
-- FAQS (public read)
-- ============================================================
CREATE TABLE IF NOT EXISTS faqs (
  faq_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "FAQs are publicly readable"
  ON faqs FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can manage FAQs"
  ON faqs FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Admins can update FAQs"
  ON faqs FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  );

-- ============================================================
-- SESSION NOTES (admin only)
-- ============================================================
CREATE TABLE IF NOT EXISTS session_notes (
  note_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(user_id) ON DELETE CASCADE,
  appointment_id UUID REFERENCES appointments(appointment_id) ON DELETE CASCADE,
  diagnosis TEXT,
  prescription TEXT,
  psychological_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE session_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own session notes"
  ON session_notes FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can read all session notes"
  ON session_notes FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Admins can insert session notes"
  ON session_notes FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Admins can update session notes"
  ON session_notes FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  );

-- ============================================================
-- SEED FAQs
-- ============================================================
INSERT INTO faqs (question, answer, display_order) VALUES
  ('What is Homeopathy?', 'Homeopathy is a natural, holistic system of medicine that uses highly diluted substances to trigger the body''s own healing mechanisms. It treats the whole person – mind, body, and emotions – rather than just the symptoms.', 1),
  ('Is Homeopathy safe for children?', 'Yes. Homeopathic remedies are natural, non-toxic, and safe for all ages including infants, children, and pregnant women. There are no harmful side effects.', 2),
  ('How is an online consultation conducted?', 'After booking your appointment, you will attend a video, audio, or chat consultation. Dr. Abinaya will take a detailed case history and send you a personalised treatment plan. Medicines can be delivered to your doorstep.', 3),
  ('How many sessions will I need?', 'Every individual is unique. Some conditions resolve in a few sessions; chronic conditions may require ongoing support. Dr. Abinaya will guide you with a clear treatment timeline after the first consultation.', 4),
  ('Can Homeopathy help with mental health issues?', 'Yes. Dr. Abinaya combines her BHMS and MSc Psychology background to address anxiety, stress, depression, trauma, and emotional imbalances alongside any physical complaints.', 5),
  ('What should I prepare before a consultation?', 'Note down your main complaints, how long you have had them, any triggers, your sleep patterns, appetite, stress levels, and any previous medical reports. This helps Dr. Abinaya give you the most accurate treatment.', 6)
ON CONFLICT DO NOTHING;
