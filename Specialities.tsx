import { Leaf, Brain } from 'lucide-react';

const homeopathyItems = [
  'Chronic diseases (thyroid, PCOS, diabetes support)',
  'Skin problems & dermatological conditions',
  'Allergies & respiratory issues',
  'Digestive disorders & gut health',
  'Hair fall & hormonal imbalance',
];

const psychologyItems = [
  'Anxiety & stress management',
  'Depression & mood disorders',
  'Relationship & emotional issues',
  'Trauma & inner healing',
  'Lifestyle & behavioural counselling',
];

function SpecialityCard({
  icon: Icon,
  title,
  subtitle,
  items,
  accent,
}: {
  icon: typeof Leaf;
  title: string;
  subtitle: string;
  items: string[];
  accent: 'sage' | 'earth';
}) {
  const bg = accent === 'sage' ? 'bg-sage-50 border-sage-200' : 'bg-earth-50 border-earth-200';
  const iconBg = accent === 'sage' ? 'bg-sage-600' : 'bg-earth-600';
  const dot = accent === 'sage' ? 'bg-sage-400' : 'bg-earth-400';
  const heading = accent === 'sage' ? 'text-sage-900' : 'text-earth-900';

  return (
    <div className={`rounded-3xl border ${bg} p-8 flex flex-col gap-5`}>
      <div className={`w-12 h-12 rounded-2xl ${iconBg} flex items-center justify-center`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">{subtitle}</p>
        <h3 className={`font-serif text-2xl ${heading}`}>{title}</h3>
      </div>
      <ul className="space-y-2.5">
        {items.map(item => (
          <li key={item} className="flex items-center gap-2.5 text-sm text-gray-600">
            <span className={`w-1.5 h-1.5 rounded-full ${dot} flex-shrink-0`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Specialities() {
  return (
    <section className="section-padding bg-cream-100">
      <div className="container-max">
        <div className="text-center mb-12">
          <span className="section-tag">Our Specialities</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-sage-900 mb-4">
            Comprehensive Care for Every Aspect of You
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            From chronic physical conditions to deep emotional healing — our dual expertise in homeopathy and psychology means you receive truly complete care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SpecialityCard
            icon={Leaf}
            title="Homeopathic Treatment"
            subtitle="Natural Medicine"
            items={homeopathyItems}
            accent="sage"
          />
          <SpecialityCard
            icon={Brain}
            title="Psychological Consultation"
            subtitle="Mind Wellness"
            items={psychologyItems}
            accent="earth"
          />
        </div>
      </div>
    </section>
  );
}
