export interface Profile {
  user_id: string;
  full_name: string;
  age?: number;
  gender?: string;
  phone?: string;
  role: 'patient' | 'admin';
  created_at: string;
}

export interface ConsultationForm {
  form_id: string;
  user_id: string;
  sleep_quality: number;
  appetite: number;
  energy_level: number;
  stress_level: number;
  anxiety_level: number;
  mood_state: number;
  exercise_frequency: number;
  diet_quality: number;
  symptoms?: string;
  created_at: string;
}

export interface WellnessScore {
  score_id: string;
  user_id: string;
  form_id: string;
  physical_score: number;
  mental_score: number;
  lifestyle_score: number;
  total_score: number;
  wellness_level: 'Excellent' | 'Moderate' | 'Needs Attention';
  created_at: string;
}

export interface Appointment {
  appointment_id: string;
  user_id: string;
  appointment_date: string;
  appointment_time: string;
  consultation_type: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  meeting_link?: string;
  notes?: string;
  created_at: string;
  profiles?: Profile;
}

export interface Payment {
  payment_id: string;
  user_id: string;
  appointment_id: string;
  amount: number;
  payment_status: string;
  payment_method: string;
  created_at: string;
}

export interface FAQ {
  faq_id: string;
  question: string;
  answer: string;
  display_order: number;
  created_at: string;
}

export interface SessionNote {
  note_id: string;
  user_id: string;
  appointment_id: string;
  diagnosis?: string;
  prescription?: string;
  psychological_notes?: string;
  created_at: string;
  profiles?: Profile;
  appointments?: Appointment;
}

export function computeWellnessScore(form: Omit<ConsultationForm, 'form_id' | 'user_id' | 'created_at' | 'symptoms'>) {
  const physical_score = (form.sleep_quality + form.appetite + form.energy_level) * 10;
  const mental_score = (form.stress_level + form.anxiety_level + form.mood_state) * 10;
  const lifestyle_score = (form.exercise_frequency + form.diet_quality) * 10;
  const total_score = (physical_score + mental_score + lifestyle_score) / 3;

  let wellness_level: 'Excellent' | 'Moderate' | 'Needs Attention';
  if (total_score >= 80) {
    wellness_level = 'Excellent';
  } else if (total_score >= 50) {
    wellness_level = 'Moderate';
  } else {
    wellness_level = 'Needs Attention';
  }

  return { physical_score, mental_score, lifestyle_score, total_score, wellness_level };
}
