import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=1600)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-sage-900/90 via-sage-800/70 to-transparent" />

      <div className="relative container-max section-padding !py-0 pt-28 pb-20 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium px-4 py-1.5 rounded-full mb-6 animate-fade-up">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Accepting Online Consultations
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight animate-fade-up">
            Healing the Mind.{' '}
            <span className="text-sage-200">Restoring the Body.</span>{' '}
            Naturally.
          </h1>

          <p className="text-white/80 text-lg leading-relaxed mb-8 font-sans animate-fade-up">
            With the gentle power of Homeopathy and the depth of Psychology, Dr. Abinaya Gunasekaran helps you rediscover balance, clarity, and lasting wellness.
          </p>

          <div className="flex flex-wrap gap-4 mb-12 animate-fade-up">
            <Link to="/book" className="btn-primary text-base py-3.5 px-7">
              Book Online Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/about" className="btn-outline-white text-base py-3.5 px-7">
              Start Your Healing Journey
            </Link>
          </div>

          <div className="flex flex-wrap gap-6 animate-fade-up">
            {[
              { icon: Star, label: 'Trusted Patients', value: '500+' },
              { icon: Users, label: 'Online Consultations', value: '1000+' },
              { icon: Award, label: 'Years Experience', value: '8+' },
            ].map(stat => (
              <div key={stat.label} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
                <stat.icon className="w-5 h-5 text-sage-300" />
                <div>
                  <p className="text-white font-bold text-lg leading-none">{stat.value}</p>
                  <p className="text-white/60 text-xs font-sans">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-cream-100 to-transparent" />
    </section>
  );
}
