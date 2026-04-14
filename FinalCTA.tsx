import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{
        backgroundImage: 'url(https://images.pexels.com/photos/6787202/pexels-photo-6787202.jpeg?auto=compress&cs=tinysrgb&w=1600)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-sage-900/85" />
      <div className="relative container-max section-padding !py-0">
        <div className="max-w-3xl mx-auto text-center">
          <Sparkles className="w-8 h-8 text-sage-300 mx-auto mb-4" />
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white mb-5 leading-tight">
            Your Healing Journey Begins Here
          </h2>
          <p className="text-white/70 text-lg leading-relaxed mb-3">
            Don't ignore what your mind and body are trying to tell you.
          </p>
          <p className="text-white/70 text-lg leading-relaxed mb-10">
            A single consultation could be the turning point toward a balanced, healthier life.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/book" className="btn-primary text-base py-3.5 px-8">
              Book Your Consultation Today
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/about" className="btn-outline-white text-base py-3.5 px-8">
              Start Living a Balanced, Healthier Life
            </Link>
          </div>
          <p className="text-sage-400 text-sm mt-8 font-sans">
            Dr. Abinaya Gunasekaran · BHMS · MSc Psychology · Where Mind Meets Medicine
          </p>
        </div>
      </div>
    </section>
  );
}
