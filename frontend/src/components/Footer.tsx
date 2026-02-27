import { Link } from '@tanstack/react-router';
import { MapPin, Phone, Mail, GraduationCap, Heart } from 'lucide-react';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Courses', path: '/courses' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

const courses = [
  'DCA', 'ADCA', 'Tally Prime with GST',
  'Advance Excel', 'Data Entry', 'Hindi & English Typing', 'AI Tools Course'
];

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'tech-wise-institute');

  return (
    <footer className="bg-brand-deep text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white/10 flex items-center justify-center flex-shrink-0">
                <img
                  src="/assets/generated/logo.dim_256x256.png"
                  alt="Tech Wise Logo"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div>
                <div className="font-heading font-bold text-base leading-tight">Tech Wise</div>
                <div className="text-brand-light text-xs leading-tight">Computer Institute</div>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              ISO Government Registered institute providing quality computer education with 100% practical training.
            </p>
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5 text-xs font-medium text-brand-light">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow"></span>
              ISO Government Registered
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-base mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/70 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-light group-hover:bg-white transition-colors"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-heading font-semibold text-base mb-4 text-white">Our Courses</h3>
            <ul className="space-y-2">
              {courses.map((course) => (
                <li key={course}>
                  <Link
                    to="/courses"
                    className="text-white/70 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-light group-hover:bg-white transition-colors"></span>
                    {course}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-base mb-4 text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-brand-light mt-0.5 flex-shrink-0" />
                <span className="text-white/70 text-sm">Urdu Mohalla, Sherghati, Bihar</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-brand-light flex-shrink-0" />
                <a
                  href="tel:+916200084758"
                  className="text-white/70 hover:text-white text-sm transition-colors"
                >
                  +91 6200084758
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-brand-light flex-shrink-0" />
                <span className="text-white/70 text-sm">info@techwiseinstitute.in</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/60">
          <p>© {year} Tech Wise Computer Institute. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={14} className="text-red-400 fill-red-400" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-light hover:text-white transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
