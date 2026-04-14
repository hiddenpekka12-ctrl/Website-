import { CheckCircle } from 'lucide-react';

const reasons = [
  {
    title: 'Holistic Healing Approach',
    description: 'Treating mind, body, and emotions together.',
  },
  {
    title: 'Personalized Treatment Plans',
    description: 'No "one medicine fits all." Your remedy is uniquely yours.',
  },
  {
    title: 'Safe & Gentle Medicines',
    description: 'Natural, non-toxic, side-effect free homeopathic remedies.',
  },
  {
    title: 'Psychological Support',
    description: 'Address stress, anxiety, trauma, and emotional imbalance.',
  },
  {
    title: 'Confidential & Comfortable Online Care',
    description: 'Consult from home with complete privacy and comfort.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="section-tag">Why Choose Us</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-sage-900 mb-4">
              A Different Kind of Healing
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              We believe true healing comes from understanding the complete picture — not just the symptoms. Our integrated approach blends ancient homeopathic wisdom with modern psychological insight.
            </p>

            <ul className="space-y-4">
              {reasons.map(reason => (
                <li key={reason.title} className="flex gap-3 items-start">
                  <CheckCircle className="w-5 h-5 text-sage-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sage-900 font-sans text-sm">{reason.title}</p>
                    <p className="text-gray-500 text-sm">{reason.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-xl">
              <img
                src="https://images.pexels.com/photos/5863389/pexels-photo-5863389.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Holistic healing consultation"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-sage-600 text-white rounded-2xl p-5 shadow-lg">
              <p className="font-serif text-lg italic">"True healing begins when</p>
              <p className="font-serif text-lg italic">the mind and body are</p>
              <p className="font-serif text-lg italic">treated as one."</p>
              <p className="text-sage-200 text-xs font-sans mt-2">— Dr. Abinaya Gunasekaran</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
