import { useState, useEffect } from 'react';
import { Users, CalendarDays, Activity, CheckCircle, Clock, XCircle, FileText, Save } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Appointment, Profile, WellnessScore } from '../types';

type Tab = 'overview' | 'appointments' | 'notes';

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

interface AppointmentWithProfile extends Appointment {
  profiles?: Profile;
}

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('overview');
  const [appointments, setAppointments] = useState<AppointmentWithProfile[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [wellnessScores, setWellnessScores] = useState<WellnessScore[]>([]);
  const [loading, setLoading] = useState(true);
  const [noteForm, setNoteForm] = useState({ appointment_id: '', user_id: '', diagnosis: '', prescription: '', psychological_notes: '' });
  const [noteSaved, setNoteSaved] = useState(false);
  const [savingNote, setSavingNote] = useState(false);

  useEffect(() => {
    async function load() {
      const [apptRes, profilesRes, scoresRes] = await Promise.all([
        supabase.from('appointments').select('*, profiles(full_name, email, phone, age, gender)').order('created_at', { ascending: false }),
        supabase.from('profiles').select('*').eq('role', 'patient').order('created_at', { ascending: false }),
        supabase.from('wellness_scores').select('*').order('created_at', { ascending: false }),
      ]);
      if (apptRes.data) setAppointments(apptRes.data as AppointmentWithProfile[]);
      if (profilesRes.data) setProfiles(profilesRes.data);
      if (scoresRes.data) setWellnessScores(scoresRes.data);
      setLoading(false);
    }
    load();
  }, []);

  async function updateStatus(id: string, status: string) {
    await supabase.from('appointments').update({ status }).eq('appointment_id', id);
    setAppointments(prev => prev.map(a => a.appointment_id === id ? { ...a, status: status as Appointment['status'] } : a));
  }

  async function saveNote() {
    if (!noteForm.appointment_id) return;
    setSavingNote(true);
    await supabase.from('session_notes').upsert({
      appointment_id: noteForm.appointment_id,
      user_id: noteForm.user_id,
      diagnosis: noteForm.diagnosis,
      prescription: noteForm.prescription,
      psychological_notes: noteForm.psychological_notes,
    }, { onConflict: 'appointment_id' });
    setSavingNote(false);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 3000);
  }

  const avgScore = wellnessScores.length > 0
    ? Math.round(wellnessScores.reduce((s, w) => s + w.total_score, 0) / wellnessScores.length)
    : 0;

  const pendingCount = appointments.filter(a => a.status === 'Pending').length;
  const confirmedCount = appointments.filter(a => a.status === 'Confirmed').length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50 pt-20">
        <div className="w-8 h-8 border-2 border-sage-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50 pt-20">
      <div className="container-max section-padding !py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl text-sage-900 mb-1">Admin Dashboard</h1>
          <p className="text-gray-400 text-sm">Manage appointments, patients, and session notes.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Users, label: 'Total Patients', value: profiles.length, color: 'bg-blue-50 text-blue-600' },
            { icon: CalendarDays, label: 'Total Appointments', value: appointments.length, color: 'bg-sage-50 text-sage-600' },
            { icon: Clock, label: 'Pending', value: pendingCount, color: 'bg-amber-50 text-amber-600' },
            { icon: Activity, label: 'Avg Wellness Score', value: `${avgScore}%`, color: 'bg-green-50 text-green-600' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-2xl border border-cream-200 p-5">
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                <stat.icon className="w-4 h-4" />
              </div>
              <p className="text-2xl font-bold text-sage-900">{stat.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mb-6 border-b border-cream-200">
          {([
            { key: 'overview', label: 'Appointments', icon: CalendarDays },
            { key: 'notes', label: 'Session Notes', icon: FileText },
          ] as const).map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-1.5 text-sm font-medium px-4 py-2.5 border-b-2 transition-colors ${
                tab === t.key ? 'border-sage-600 text-sage-700' : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              <t.icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="bg-white rounded-2xl border border-cream-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-cream-200 bg-cream-50">
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wide">Patient</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wide">Type</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wide">Date & Time</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wide">Status</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-400 uppercase tracking-wide">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-100">
                  {appointments.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-10 text-gray-400 text-sm">No appointments yet.</td>
                    </tr>
                  ) : appointments.map(appt => (
                    <tr key={appt.appointment_id} className="hover:bg-cream-50/50 transition-colors">
                      <td className="px-5 py-4">
                        <p className="font-medium text-sage-900">{appt.profiles?.full_name || '—'}</p>
                        <p className="text-xs text-gray-400">{(appt.profiles as unknown as { email?: string })?.email || ''}</p>
                      </td>
                      <td className="px-5 py-4 text-gray-600">{appt.consultation_type}</td>
                      <td className="px-5 py-4">
                        <p className="text-gray-700">{new Date(appt.appointment_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                        <p className="text-xs text-gray-400">{appt.appointment_time?.slice(0, 5)}</p>
                      </td>
                      <td className="px-5 py-4">
                        <select
                          value={appt.status}
                          onChange={e => updateStatus(appt.appointment_id, e.target.value)}
                          className="text-xs border border-cream-300 rounded-lg px-2 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-sage-400"
                        >
                          {STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          onClick={() => {
                            setNoteForm({
                              appointment_id: appt.appointment_id,
                              user_id: appt.user_id,
                              diagnosis: '',
                              prescription: '',
                              psychological_notes: '',
                            });
                            setTab('notes');
                          }}
                          className="text-xs text-sage-600 hover:text-sage-800 font-medium flex items-center gap-1"
                        >
                          <FileText className="w-3 h-3" />
                          Add Note
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'notes' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-cream-200 p-6">
              <h2 className="font-serif text-xl text-sage-900 mb-5">Add Session Note</h2>

              <div className="space-y-4">
                <div>
                  <label className="label">Select Appointment</label>
                  <select
                    value={noteForm.appointment_id}
                    onChange={e => {
                      const appt = appointments.find(a => a.appointment_id === e.target.value);
                      setNoteForm(p => ({ ...p, appointment_id: e.target.value, user_id: appt?.user_id || '' }));
                    }}
                    className="input-field"
                  >
                    <option value="">Select an appointment...</option>
                    {appointments.map(a => (
                      <option key={a.appointment_id} value={a.appointment_id}>
                        {a.profiles?.full_name || 'Patient'} — {new Date(a.appointment_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} ({a.consultation_type})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="label">Diagnosis</label>
                  <textarea
                    value={noteForm.diagnosis}
                    onChange={e => setNoteForm(p => ({ ...p, diagnosis: e.target.value }))}
                    rows={3}
                    placeholder="Primary diagnosis and observations..."
                    className="input-field resize-none"
                  />
                </div>

                <div>
                  <label className="label">Prescription</label>
                  <textarea
                    value={noteForm.prescription}
                    onChange={e => setNoteForm(p => ({ ...p, prescription: e.target.value }))}
                    rows={3}
                    placeholder="Homeopathic remedies and dosage..."
                    className="input-field resize-none"
                  />
                </div>

                <div>
                  <label className="label">Psychological Notes</label>
                  <textarea
                    value={noteForm.psychological_notes}
                    onChange={e => setNoteForm(p => ({ ...p, psychological_notes: e.target.value }))}
                    rows={3}
                    placeholder="Emotional state, psychological observations, counselling notes..."
                    className="input-field resize-none"
                  />
                </div>

                <button
                  onClick={saveNote}
                  disabled={savingNote || !noteForm.appointment_id}
                  className="btn-primary w-full py-3 disabled:opacity-60"
                >
                  {savingNote ? 'Saving...' : noteSaved ? (
                    <><CheckCircle className="w-4 h-4" /> Saved!</>
                  ) : (
                    <><Save className="w-4 h-4" /> Save Note</>
                  )}
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-cream-200 p-6">
              <h2 className="font-serif text-xl text-sage-900 mb-5">Patient Overview</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {profiles.length === 0 ? (
                  <p className="text-gray-400 text-sm text-center py-8">No patients registered yet.</p>
                ) : profiles.map(p => (
                  <div key={p.user_id} className="flex items-start gap-3 p-3 rounded-xl bg-cream-50 border border-cream-200">
                    <div className="w-9 h-9 rounded-full bg-sage-200 flex items-center justify-center flex-shrink-0 text-sage-700 font-bold text-sm">
                      {p.full_name[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-sage-900 text-sm">{p.full_name}</p>
                      <p className="text-xs text-gray-400">
                        {p.age ? `Age ${p.age}` : ''}{p.age && p.gender ? ' · ' : ''}{p.gender || ''}
                        {p.phone ? ` · ${p.phone}` : ''}
                      </p>
                    </div>
                    <div className="ml-auto text-xs text-gray-400">
                      {appointments.filter(a => a.user_id === p.user_id).length} appts
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 text-xs text-gray-400 text-center">
          Confirmed appointments: {confirmedCount} · XCircle: <XCircle className="w-3 h-3 inline" /> for cancelled
        </div>
      </div>
    </div>
  );
}
