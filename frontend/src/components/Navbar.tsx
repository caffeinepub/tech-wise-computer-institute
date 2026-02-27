import { useState } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { Menu, X, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Courses', path: '/courses' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-brand-deep shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden bg-white/10 flex items-center justify-center flex-shrink-0">
              <img
                src="/assets/generated/logo.dim_256x256.png"
                alt="Tech Wise Logo"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = '<div class="text-white font-bold text-lg">TW</div>';
                }}
              />
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-heading font-bold text-base md:text-lg leading-tight">
                Tech Wise
              </div>
              <div className="text-brand-light text-xs font-medium leading-tight">
                Computer Institute
              </div>
            </div>
            <div className="sm:hidden">
              <div className="text-white font-heading font-bold text-sm leading-tight">
                Tech Wise
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-white/20 text-white'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link to="/admissions" className="hidden md:block">
              <Button
                size="sm"
                className="bg-white text-brand-deep hover:bg-brand-pale font-semibold rounded-full px-5 shadow-sm"
              >
                Enroll Now
              </Button>
            </Link>
            <button
              className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-brand-deep border-t border-white/10">
          <nav className="container mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-white/20 text-white'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/admissions" onClick={() => setMobileOpen(false)}>
              <Button className="w-full mt-2 bg-white text-brand-deep hover:bg-brand-pale font-semibold rounded-full">
                Enroll Now
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
