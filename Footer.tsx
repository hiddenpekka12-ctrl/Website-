import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-sage-900 text-white">
      <div className="container-max section-padding !py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-sage-600 flex items-center justify-center">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <div className="leading-tight">
                <p className="text-sm font-bold font-sans">Dr. Abinaya Gunasekaran</p>
                <p className="text-[10px] text-sage-300 font-sans tracking-wide">BHMS · MSc Psychology</p>
              </div>
            </div>
            <p className="text-sage-300 text-sm leading-relaxed">
              Where Mind Meets Medicine. Holistic healing through the gentle power of Homeopathy and the depth of Psychology.
            </p>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-widest text-sage-300 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Dr. Abinaya', path: '/about' },
                { label: 'Book Consultation', path: '/book' },
                { label: 'Sign In', path: '/login' },
              ].map(link => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-sage-300 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-sm uppercase tracking-widest text-sage-300 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-sage-300">
                <Mail className="w-4 h-4 text-sage-400 flex-shrink-0" />
                consultation@drabinaya.com
              </li>
              <li className="flex items-center gap-2 text-sm text-sage-300">
                <Phone className="w-4 h-4 text-sage-400 flex-shrink-0" />
                Online consultations available
              </li>
            </ul>
            <div className="mt-5">
              <Link to="/book" className="btn-primary text-sm py-2.5 px-5">
                Book Now
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-sage-700 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-sage-400">
            &copy; {new Date().getFullYear()} Dr. Abinaya Gunasekaran · BHMS · MSc Psychology
          </p>
          <p className="text-xs text-sage-400 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-400" /> for holistic wellness
          </p>
        </div>
      </div>
    </footer>
  );
}
