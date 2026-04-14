import { Search, Heart, MapPin, Lightbulb, Stethoscope } from 'lucide-react';

const steps = [
  { icon: Search, title: 'Deep Case Analysis', description: 'Every detail of your history, from childhood to present, is carefully understood.' },
  { icon: Heart, title: 'Emotional & Mental Evaluation', description: 'Your emotional patterns, fears, and mental state are gently explored without judgement.' },
  { icon: MapPin, title: 'Lifestyle Understanding', description: 'Sleep, diet, relationships, work — every dimension of your life contributes to your health.' },
  { icon: Lightbulb, title: 'Root Cause Identification', description: 'We treat the cause, not just the symptom, for lasting rather than temporary relief.' },
  { icon: Stethoscope, title: 'Customized Remedy + Guidance', description: 'Your personalised homeopathic remedy and psychological guidance are delivered together.' },
];

export default function Approach() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="rounded-3xl overflow-hidden aspect-square shadow-xl">
              <img
                src="https://images.pexels.com/photos/4021779/pexels-photo-4021779.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Doctor in consultation"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute top-6 -right-4 bg-white rounded-2xl shadow-lg p-4 border border-cream-200">
              <p className="text-xs text-gray-400 font-sans mb-1">Our Promise</p>
              <p className="font-serif text-sage-800 text-sm">Long-lasting healing,</p>
              <p className="font-serif text-sage-800 text-sm">not temporary relief.</p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="section-tag">Our Approach</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-sage-900 mb-3">
              We Don't Just Prescribe Medicine — We Understand You
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              Every session includes a thorough process that ensures you feel truly heard and cared for, not rushed. This is what makes the difference between temporary relief and genuine healing.
            </p>

            <ol className="space-y-5">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-sage-100 border-2 border-sage-200 flex items-center justify-center">
                    <step.icon className="w-4 h-4 text-sage-600" />
                  </div>
                  <div className="pt-1">
                    <p className="font-semibold text-sage-900 font-sans text-sm mb-0.5">
                      <span className="text-sage-400 mr-1">{String(i + 1).padStart(2, '0')}.</span>
                      {step.title}
                    </p>
                    <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
