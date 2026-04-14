import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle, Lock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { computeWellnessScore } from '../types';
import StepIndicator from '../components/consultation/StepIndicator';

const STEPS = ['Your Details', 'Health Check', 'Book Slot', 'Confirm'];

const CONSULTATION_TYPES = [
  { id: 'homeopathy', label: 'Homeopathic Treatment', price: 500 },
  { id: 'psychology', label: 'Psychological Counselling', price: 600 },
  { id: 'both', label: 'Combined Session (Recommended)', price: 900 },
];

const TIME_SLOTS = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

function SliderInput({ label, name, value, onChange, min = 1, max = 10 }: {
  label: string; name: string; value: number; onChange: (name: string, val: number) => void; min?: number; max?: number;
}) {
  const percent = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="label !mb-0">{label}</label>
        <span className="text-sm font-bold text-sage-700">{value}/10</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={e => onChange(name, parseInt(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, #4a6340 0%, #4a6340 ${percent}%, #e4ede0 ${percent}%, #e4ede0 100%)`,
        }}
      />
      <div className="flex justify-between text-xs text-gray-400 mt-0.5">
        <span>Poor</span><span>Excellent</span>
      </div>
    </div>
  );
}

export default function BookConsultationPage() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successAppointmentId, setSuccessAppointmentId] = useState('');

  const [personal, setPersonal] = useState({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
  });

  const [health, setHealth] = useState({
    sleep_quality: 5,
    appetite: 5,
    energy_level: 5,
    stress_level: 5,
    anxiety_level: 5,
    mood_state: 5,
    exercise_frequency: 5,
    diet_quality: 5,
    symptoms: '',
  });

  const [appointment, setAppointment] = useState({
    date: '',
    time: '09:00',
    consultation_type: 'homeopathy',
  });

  const [payment, setPayment] = useState({
    method: 'card',
    cardNumber: '',
    expiry: '',
    cvv: '',
    upi: '',
  });

  useEffect(() => {
    if (profile) {
      setPersonal(prev => ({
        ...prev,
        fullName: profile.full_name || '',
        phone: profile.phone || '',
        age: profile.age?.toString() || '',
        gender: profile.gender || '',
      }));
    }
    if (user) {
      setPersonal(prev => ({ ...prev, email: user.email || '' }));
    }
  }, [profile, user]);

  function handleHealthSlider(name: string, val: number) {
    setHealth(prev => ({ ...prev, [name]: val }));
  }

  const selectedType = CONSULTATION_TYPES.find(t => t.id === appointment.consultation_type);

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  async function handleConfirm() {
    if (!user) {
      navigate('/login');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const { data: formData, error: formErr } = await supabase
        .from('consultation_forms')
        .insert({
          user_id: user.id,
          sleep_quality: health.sleep_quality,
          appetite: health.appetite,
          energy_level: health.energy_level,
          stress_level: health.stress_level,
          anxiety_level: health.anxiety_level,
          mood_state: health.mood_state,
          exercise_frequency: health.exercise_frequency,
          diet_quality: health.diet_quality,
          symptoms: health.symptoms || null,
        })
        .select()
        .single();

      if (formErr) throw formErr;

      const scores = computeWellnessScore(health);
      await supabase.from('wellness_scores').insert({
        user_id: user.id,
        form_id: formData.form_id,
        ...scores,
      });

      const { data: apptData, error: apptErr } = await supabase
        .from('appointments')
        .insert({
          user_id: user.id,
          appointment_date: appointment.date,
          appointment_time: appointment.time + ':00',
          consultation_type: selectedType?.label || appointment.consultation_type,
          status: 'Pending',
        })
        .select()
        .single();

      if (apptErr) throw apptErr;

      await supabase.from('payments').insert({
        user_id: user.id,
        appointment_id: apptData.appointment_id,
        amount: selectedType?.price || 500,
        payment_status: 'Completed',
        payment_method: payment.method === 'card' ? 'Card' : 'UPI',
      });

      await supabase
        .from('appointments')
        .update({ status: 'Confirmed' })
        .eq('appointment_id', apptData.appointment_id);

      setSuccessAppointmentId(apptData.appointment_id);
    } catch (e) {
      setError('Something went wrong. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  if (successAppointmentId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50 px-4 pt-20">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="font-serif text-3xl text-sage-900 mb-3">Booking Confirmed!</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-4">
            Your appointment with Dr. Abinaya Gunasekaran has been confirmed. You will receive details shortly.
          </p>
          <div className="bg-white rounded-2xl border border-cream-200 p-5 text-left mb-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Date</span>
              <span className="font-medium text-sage-900">{new Date(appointment.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Time</span>
              <span className="font-medium text-sage-900">{appointment.time}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Type</span>
              <span className="font-medium text-sage-900">{selectedType?.label}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Status</span>
              <span className="font-medium text-green-600">Confirmed</span>
            </div>
          </div>
          <Link to="/dashboard" className="btn-primary w-full justify-center">
            View Your Dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50 pt-20 pb-16 px-4">
      <div className="container-max max-w-2xl mx-auto">
        <div className="text-center mb-8 pt-8">
          <span className="section-tag">Online Consultation</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-sage-900 mb-2">Book Your Session</h1>
          <p className="text-gray-500 text-sm">Complete the form below to schedule your consultation with Dr. Abinaya.</p>
        </div>

        <StepIndicator steps={STEPS} currentStep={step} />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm mb-5 text-center">
            {error}
          </div>
        )}

        <div className="bg-white rounded-3xl border border-cream-200 shadow-sm p-6 sm:p-8">
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="font-serif text-xl text-sage-900 mb-5">Your Personal Details</h2>
              {!user && (
                <div className="bg-sage-50 border border-sage-200 rounded-xl p-4 text-sm text-sage-800 mb-4">
                  Already have an account?{' '}
                  <Link to="/login" className="font-medium text-sage-700 underline">Sign in</Link>{' '}
                  to pre-fill your details.
                </div>
              )}
              <div>
                <label className="label">Full Name *</label>
                <input type="text" value={personal.fullName} onChange={e => setPersonal(p => ({ ...p, fullName: e.target.value }))} required placeholder="Your full name" className="input-field" />
              </div>
              <div>
                <label className="label">Email Address *</label>
                <input type="email" value={personal.email} onChange={e => setPersonal(p => ({ ...p, email: e.target.value }))} required placeholder="you@example.com" className="input-field" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Age</label>
                  <input type="number" value={personal.age} onChange={e => setPersonal(p => ({ ...p, age: e.target.value }))} min="1" max="120" placeholder="Age" className="input-field" />
                </div>
                <div>
                  <label className="label">Gender</label>
                  <select value={personal.gender} onChange={e => setPersonal(p => ({ ...p, gender: e.target.value }))} className="input-field">
                    <option value="">Select</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Phone Number</label>
                <input type="tel" value={personal.phone} onChange={e => setPersonal(p => ({ ...p, phone: e.target.value }))} placeholder="+91 XXXXX XXXXX" className="input-field" />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-xl text-sage-900 mb-1">Wellness Check-In</h2>
                <p className="text-gray-400 text-xs mb-5">Rate each aspect of your health on a scale of 1–10. This helps Dr. Abinaya prepare your personalised plan.</p>
              </div>
              <SliderInput label="Sleep Quality" name="sleep_quality" value={health.sleep_quality} onChange={handleHealthSlider} />
              <SliderInput label="Appetite" name="appetite" value={health.appetite} onChange={handleHealthSlider} />
              <SliderInput label="Energy Level" name="energy_level" value={health.energy_level} onChange={handleHealthSlider} />
              <SliderInput label="Stress Level (1 = Very Stressed)" name="stress_level" value={health.stress_level} onChange={handleHealthSlider} />
              <SliderInput label="Anxiety Level (1 = Severe Anxiety)" name="anxiety_level" value={health.anxiety_level} onChange={handleHealthSlider} />
              <SliderInput label="Mood State" name="mood_state" value={health.mood_state} onChange={handleHealthSlider} />
              <SliderInput label="Exercise Frequency" name="exercise_frequency" value={health.exercise_frequency} onChange={handleHealthSlider} />
              <SliderInput label="Diet Quality" name="diet_quality" value={health.diet_quality} onChange={handleHealthSlider} />
              <div>
                <label className="label">Describe Your Main Symptoms or Concerns</label>
                <textarea
                  value={health.symptoms}
                  onChange={e => setHealth(p => ({ ...p, symptoms: e.target.value }))}
                  rows={4}
                  placeholder="Please describe what brings you here today — physical symptoms, emotional concerns, or anything else you'd like Dr. Abinaya to know..."
                  className="input-field resize-none"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="font-serif text-xl text-sage-900 mb-5">Choose Your Appointment</h2>
              <div>
                <label className="label">Consultation Type *</label>
                <div className="space-y-3 mt-1">
                  {CONSULTATION_TYPES.map(type => (
                    <label
                      key={type.id}
                      className={`flex items-center justify-between gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                        appointment.consultation_type === type.id
                          ? 'border-sage-500 bg-sage-50'
                          : 'border-cream-200 hover:border-sage-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="consultation_type"
                          value={type.id}
                          checked={appointment.consultation_type === type.id}
                          onChange={e => setAppointment(p => ({ ...p, consultation_type: e.target.value }))}
                          className="w-4 h-4 text-sage-600"
                        />
                        <span className="text-sm font-medium text-sage-900">{type.label}</span>
                      </div>
                      <span className="text-sm font-bold text-sage-700">₹{type.price}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Preferred Date *</label>
                <input type="date" value={appointment.date} min={minDateStr} onChange={e => setAppointment(p => ({ ...p, date: e.target.value }))} className="input-field" required />
              </div>
              <div>
                <label className="label">Preferred Time *</label>
                <div className="grid grid-cols-4 gap-2 mt-1">
                  {TIME_SLOTS.map(slot => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setAppointment(p => ({ ...p, time: slot }))}
                      className={`py-2 rounded-xl text-xs font-medium border-2 transition-all duration-200 ${
                        appointment.time === slot
                          ? 'border-sage-500 bg-sage-600 text-white'
                          : 'border-cream-200 text-gray-600 hover:border-sage-300'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="font-serif text-xl text-sage-900 mb-1">Confirm & Pay</h2>
              <div className="bg-cream-50 rounded-2xl border border-cream-200 p-5 space-y-3">
                <h3 className="text-sm font-semibold text-sage-800 mb-3">Booking Summary</h3>
                {[
                  { label: 'Name', value: personal.fullName },
                  { label: 'Date', value: appointment.date ? new Date(appointment.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '' },
                  { label: 'Time', value: appointment.time },
                  { label: 'Type', value: selectedType?.label },
                ].map(row => (
                  <div key={row.label} className="flex justify-between text-sm">
                    <span className="text-gray-400">{row.label}</span>
                    <span className="font-medium text-sage-900">{row.value}</span>
                  </div>
                ))}
                <div className="border-t border-cream-300 pt-3 flex justify-between">
                  <span className="text-sm font-bold text-sage-900">Total</span>
                  <span className="text-lg font-bold text-sage-700">₹{selectedType?.price}</span>
                </div>
              </div>

              <div>
                <label className="label">Payment Method</label>
                <div className="grid grid-cols-2 gap-3 mt-1">
                  {[
                    { id: 'card', label: 'Card' },
                    { id: 'upi', label: 'UPI' },
                  ].map(m => (
                    <label
                      key={m.id}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                        payment.method === m.id ? 'border-sage-500 bg-sage-50' : 'border-cream-200'
                      }`}
                    >
                      <input
                        type="radio"
                        name="method"
                        value={m.id}
                        checked={payment.method === m.id}
                        onChange={e => setPayment(p => ({ ...p, method: e.target.value }))}
                        className="w-4 h-4 text-sage-600"
                      />
                      <span className="text-sm font-medium">{m.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {payment.method === 'card' && (
                <div className="space-y-3">
                  <div>
                    <label className="label">Card Number (Test Mode)</label>
                    <input type="text" value={payment.cardNumber} onChange={e => setPayment(p => ({ ...p, cardNumber: e.target.value }))} placeholder="4242 4242 4242 4242" maxLength={19} className="input-field" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label">Expiry</label>
                      <input type="text" value={payment.expiry} onChange={e => setPayment(p => ({ ...p, expiry: e.target.value }))} placeholder="MM/YY" maxLength={5} className="input-field" />
                    </div>
                    <div>
                      <label className="label">CVV</label>
                      <input type="text" value={payment.cvv} onChange={e => setPayment(p => ({ ...p, cvv: e.target.value }))} placeholder="123" maxLength={3} className="input-field" />
                    </div>
                  </div>
                </div>
              )}

              {payment.method === 'upi' && (
                <div>
                  <label className="label">UPI ID</label>
                  <input type="text" value={payment.upi} onChange={e => setPayment(p => ({ ...p, upi: e.target.value }))} placeholder="yourname@upi" className="input-field" />
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-gray-400 bg-cream-50 rounded-xl p-3">
                <Lock className="w-3.5 h-3.5" />
                This is a simulated payment in test mode. No real charges will be made.
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8 pt-6 border-t border-cream-100">
            {step > 0 ? (
              <button onClick={() => setStep(s => s - 1)} className="btn-secondary py-2.5 px-5 text-sm">
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            ) : (
              <div />
            )}

            {step < STEPS.length - 1 ? (
              <button
                onClick={() => {
                  if (step === 0 && !personal.fullName) { setError('Please enter your full name.'); return; }
                  if (step === 2 && !appointment.date) { setError('Please select a date.'); return; }
                  setError('');
                  if (!user && step === 2) { navigate('/register'); return; }
                  setStep(s => s + 1);
                }}
                className="btn-primary py-2.5 px-6 text-sm"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleConfirm}
                disabled={loading}
                className="btn-primary py-2.5 px-6 text-sm disabled:opacity-60"
              >
                {loading ? 'Processing...' : 'Confirm & Book'}
                {!loading && <CheckCircle className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
