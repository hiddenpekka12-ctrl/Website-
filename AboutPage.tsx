import { Link } from 'react-router-dom';
import { GraduationCap, Award, Heart, ArrowRight } from 'lucide-react';

const credentials = [
  { icon: GraduationCap, label: 'BHMS', description: 'Bachelor of Homeopathic Medicine & Surgery' },
  { icon: GraduationCap, label: 'MSc Psychology', description: 'Master of Science in Psychology' },
  { icon: Award, label: '8+ Years', description: 'Clinical experience in holistic healing' },
  { icon: Heart, label: '500+ Patients', description: 'Lives transformed through integrated care' },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      <section className="section-padding bg-cream-100">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-xl aspect-[3/4]">
                <img
                  src="https://images.pexels.com/photos/5214950/pexels-photo-5214950.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Dr. Abinaya Gunasekaran"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-4 bg-sage-600 text-white rounded-2xl p-5 shadow-lg max-w-[200px]">
                <p className="font-serif text-lg italic leading-snug">"Where Mind Meets Medicine"</p>
              </div>
            </div>

            <div>
              <span className="section-tag">About the Doctor</span>
              <h1 className="font-serif text-3xl sm:text-4xl text-sage-900 mb-2">
                Dr. Abinaya Gunasekaran
              </h1>
              <p className="text-sage-600 font-sans text-sm font-medium mb-6">BHMS · MSc Psychology</p>

              <div className="prose prose-sm text-gray-600 leading-relaxed space-y-4 mb-8">
                <p>
                  A unique blend of medical science and human understanding, Dr. Abinaya Gunasekaran holds both a Bachelor of Homeopathic Medicine & Surgery (BHMS) and a Master of Science in Psychology. This rare dual qualification allows her to treat patients as whole human beings — addressing physical ailments, emotional distress, and mental health simultaneously.
                </p>
                <p>
                  Dr. Abinaya firmly believes that the body speaks what the mind cannot express. Through careful case analysis, she identifies the root causes of dis-ease — whether they are physical, emotional, or rooted in life circumstances — and crafts a healing path that is uniquely yours.
                </p>
                <p>
                  With over 8 years of clinical experience, she has helped hundreds of patients overcome chronic conditions, emotional trauma, anxiety, and lifestyle-related disorders — all through the gentle, natural power of homeopathy combined with evidence-based psychological support.
                </p>
                <p>
                  Her approach is patient-first, judgment-free, and deeply compassionate. Whether you are dealing with a chronic illness, struggling with your mental health, or simply seeking a more balanced way of living, Dr. Abinaya walks beside you every step of the way.
                </p>
              </div>

              <blockquote className="border-l-4 border-sage-400 pl-4 mb-8">
                <p className="font-serif text-lg italic text-sage-800">
                  "True healing begins when the mind and body are treated as one."
                </p>
              </blockquote>

              <Link to="/book" className="btn-primary">
                Book a Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="section-tag">Credentials & Expertise</span>
            <h2 className="font-serif text-3xl text-sage-900">Education & Experience</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {credentials.map(cred => (
              <div key={cred.label} className="card text-center flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-sage-100 flex items-center justify-center">
                  <cred.icon className="w-5 h-5 text-sage-600" />
                </div>
                <h3 className="font-serif text-xl text-sage-900">{cred.label}</h3>
                <p className="text-gray-500 text-sm">{cred.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-sage-900">
        <div className="container-max text-center">
          <h2 className="font-serif text-3xl sm:text-4xl text-white mb-5">
            Ready to Begin Your Healing Journey?
          </h2>
          <p className="text-sage-300 mb-8 max-w-xl mx-auto">
            Book your online consultation with Dr. Abinaya today and take the first step toward lasting wellness.
          </p>
          <Link to="/book" className="btn-primary">
            Book Your Consultation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
