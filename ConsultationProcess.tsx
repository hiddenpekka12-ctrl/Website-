import { CalendarDays, ClipboardList, Video, FileText, Package } from 'lucide-react';

const steps = [
  {
    icon: CalendarDays,
    step: '01',
    title: 'Book Your Appointment',
    description: 'Choose a convenient date and time. Select whether you need homeopathic treatment, psychological counselling, or both.',
  },
  {
    icon: ClipboardList,
    step: '02',
    title: 'Share Your Health Details',
    description: 'Complete a brief wellness questionnaire so Dr. Abinaya can prepare thoroughly before your session.',
  },
  {
    icon: Video,
    step: '03',
    title: 'Attend Online Consultation',
    description: 'Join your session via video, audio, or chat — whichever is most comfortable for you.',
  },
  {
    icon: FileText,
    step: '04',
    title: 'Receive Your Treatment Plan',
    description: 'Get a detailed, personalised treatment plan including your homeopathic remedy and psychological guidance.',
  },
  {
    icon: Package,
    step: '05',
    title: 'Medicine Delivered to You',
    description: 'Where applicable, your prescribed homeopathic medicines are delivered directly to your doorstep.',
  },
];

export default function ConsultationProcess() {
  return (
    <section className="section-padding bg-cream-100">
      <div className="container-max">
        <div className="text-center mb-12">
          <span className="section-tag">How It Works</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-sage-900 mb-4">
            Your Healing Journey in 5 Simple Steps
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            Getting started is easy. From booking to receiving your personalised care — everything is designed to be effortless and supportive.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((step, i) => (
            <div key={step.step} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-full h-px bg-gradient-to-r from-sage-300 to-transparent z-0" />
              )}
              <div className="relative z-10 bg-white rounded-2xl border border-cream-200 p-6 flex flex-col items-center text-center gap-3 h-full hover:shadow-md transition-shadow duration-300">
                <div className="w-12 h-12 rounded-full bg-sage-600 flex items-center justify-center">
                  <step.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-bold text-sage-400 font-sans tracking-widest">{step.step}</span>
                <h3 className="font-serif text-sage-900 text-base">{step.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
