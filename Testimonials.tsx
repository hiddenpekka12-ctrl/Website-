import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    quote: 'Felt heard for the first time. Not just treated — understood.',
    author: 'Priya S.',
    location: 'Chennai',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    condition: 'Anxiety & Chronic Fatigue',
  },
  {
    quote: 'Natural healing without side effects changed my life.',
    author: 'Rajan M.',
    location: 'Bangalore',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
    condition: 'PCOS & Hormonal Issues',
  },
  {
    quote: 'My anxiety improved along with my physical health.',
    author: 'Meera K.',
    location: 'Mumbai',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=200',
    condition: 'Depression & Skin Problems',
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-sage-900">
      <div className="container-max">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-sage-300 bg-sage-800 border border-sage-700 px-3 py-1 rounded-full mb-4">
            Patient Experiences
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white mb-4">
            Stories of Healing
          </h2>
          <p className="text-sage-300 max-w-xl mx-auto leading-relaxed">
            Every patient's journey is unique. These are just a few voices from those who have walked the path of holistic healing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div
              key={t.author}
              className="bg-sage-800/50 border border-sage-700 rounded-2xl p-7 flex flex-col gap-5 hover:bg-sage-800/80 transition-all duration-300"
            >
              <Quote className="w-6 h-6 text-sage-400" />
              <p className="font-serif text-white text-lg leading-relaxed italic">
                "{t.quote}"
              </p>
              <div className="flex gap-0.5 mt-auto">
                {Array(5).fill(0).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.author}
                  className="w-10 h-10 rounded-full object-cover border-2 border-sage-600"
                />
                <div>
                  <p className="font-semibold text-white text-sm">{t.author}</p>
                  <p className="text-sage-400 text-xs">{t.location} · {t.condition}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
