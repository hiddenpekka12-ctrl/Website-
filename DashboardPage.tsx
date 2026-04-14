import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { CalendarDays, Activity, ClipboardList, ArrowRight, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Appointment, WellnessScore } from '../types';

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: typeof CheckCircle }> = {
  Confirmed: { label: 'Confirmed', color: 'text-green-600 bg-green-50 border-green-200', icon: CheckCircle },
  Pending: { label: 'Pending', color: 'text-amber-600 bg-amber-50 border-amber-200', icon: Clock },
  Completed: { label: 'Completed', color: 'text-sage-600 bg-sage-50 border-sage-200', icon: CheckCircle },
  Cancelled: { label: 'Cancelled', color: 'text-red-500 bg-red-50 border-red-200', icon: XCircle },
};

function WellnessBadge({ level }: { level: string }) {
  const config: Record<string, string> = {
    'Excellent': 'bg-green-100 text-green-700 border-green-200',
    'Moderate': 'bg-amber-100 text-amber-700 border-amber-200',
    'Needs Attention': 'bg-red-100 text-red-700 border-red-200',
  };
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${config[level] || 'bg-gray-100 text-gray-600'}`}>
      <AlertCircle className="w-3 h-3" />
      {level}
    </span>
  );
}

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [wellnessScores, setWellnessScores] = useState<WellnessScore[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    async function load() {
      const [apptRes, scoresRes] = await Promise.all([
        supabase.from('appointments').select('*').eq('user_id', user!.id).order('created_at', { ascending: false }),
        supabase.from('wellness_scores').select('*').eq('user_id', user!.id).order('created_at', { ascending: true }),
      ]);
      if (apptRes.data) setAppointments(apptRes.data);
      if (scoresRes.data) setWellnessScores(scoresRes.data);
      setLoadingData(false);
    }
    load();
  }, [user]);

  async function cancelAppointment(id: string) {
    setCancellingId(id);
    await supabase.from('appointments').update({ status: 'Cancelled' }).eq('appointment_id', id);
    setAppointments(prev => prev.map(a => a.appointment_id === id ? { ...a, status: 'Cancelled' } : a));
    setCancellingId(null);
  }

  const chartData = wellnessScores.map((s, i) => ({
    session: `Session ${i + 1}`,
    Physical: s.physical_score,
    Mental: s.mental_score,
    Lifestyle: s.lifestyle_score,
    Total: Math.round(s.total_score),
  }));

  const latestScore = wellnessScores[wellnessScores.length - 1];
  const upcoming = appointments.filter(a => a.status !== 'Cancelled' && a.status !== 'Completed' && new Date(a.appointment_date) >= new Date());

  if (loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50 pt-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-sage-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50 pt-20">
      <div className="container-max section-padding !py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl text-sage-900 mb-1">
            Welcome back, {profile?.full_name?.split(' ')[0] || 'there'}
          </h1>
          <p className="text-gray-400 text-sm">Here's an overview of your wellness journey.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: CalendarDays, label: 'Total Appointments', value: appointments.length, color: 'text-sage-600 bg-sage-50' },
            { icon: Activity, label: 'Wellness Sessions', value: wellnessScores.length, color: 'text-earth-600 bg-earth-50' },
            { icon: ClipboardList, label: 'Upcoming Visits', value: upcoming.length, color: 'text-blue-600 bg-blue-50' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-2xl border border-cream-200 p-5 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-sage-900">{stat.value}</p>
                <p className="text-xs text-gray-400">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {latestScore && (
          <div className="bg-white rounded-2xl border border-cream-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-xl text-sage-900">Your Wellness Overview</h2>
              <WellnessBadge level={latestScore.wellness_level} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Physical', value: latestScore.physical_score, max: 300 },
                { label: 'Mental', value: latestScore.mental_score, max: 300 },
                { label: 'Lifestyle', value: latestScore.lifestyle_score, max: 200 },
                { label: 'Total Score', value: Math.round(latestScore.total_score), max: 100 },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-bold text-sage-700">{s.value}</div>
                  <div className="text-xs text-gray-400 mt-1">{s.label}</div>
                  <div className="w-full bg-cream-200 rounded-full h-1 mt-2">
                    <div
                      className="bg-sage-500 h-1 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((s.value / s.max) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            {chartData.length > 1 && (
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="physical" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#5c7a4e" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#5c7a4e" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="mental" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a87355" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#a87355" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0ebe2" />
                    <XAxis dataKey="session" tick={{ fontSize: 11, fill: '#9ca3af' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e4ede0', fontSize: '12px' }} />
                    <Legend iconSize={8} wrapperStyle={{ fontSize: '11px' }} />
                    <Area type="monotone" dataKey="Physical" stroke="#5c7a4e" fill="url(#physical)" strokeWidth={2} />
                    <Area type="monotone" dataKey="Mental" stroke="#a87355" fill="url(#mental)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}

        <div className="bg-white rounded-2xl border border-cream-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif text-xl text-sage-900">Your Appointments</h2>
            <Link to="/book" className="btn-primary text-sm py-2 px-4">
              Book New
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {appointments.length === 0 ? (
            <div className="text-center py-10">
              <CalendarDays className="w-10 h-10 text-cream-400 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">No appointments yet.</p>
              <Link to="/book" className="btn-primary text-sm py-2 px-5 mt-4 inline-flex">
                Book Your First Consultation
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {appointments.map(appt => {
                const config = STATUS_CONFIG[appt.status] || STATUS_CONFIG['Pending'];
                const Icon = config.icon;
                return (
                  <div key={appt.appointment_id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-cream-200 bg-cream-50/50">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center flex-shrink-0">
                        <CalendarDays className="w-4 h-4 text-sage-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sage-900 text-sm">{appt.consultation_type}</p>
                        <p className="text-gray-400 text-xs">
                          {new Date(appt.appointment_date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                          {' '}&middot;{' '}
                          {appt.appointment_time?.slice(0, 5)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border ${config.color}`}>
                        <Icon className="w-3 h-3" />
                        {config.label}
                      </span>
                      {(appt.status === 'Pending' || appt.status === 'Confirmed') && (
                        <button
                          onClick={() => cancelAppointment(appt.appointment_id)}
                          disabled={cancellingId === appt.appointment_id}
                          className="text-xs text-red-500 hover:text-red-700 transition-colors disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
