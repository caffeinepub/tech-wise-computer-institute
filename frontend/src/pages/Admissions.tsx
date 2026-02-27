import { FileText, Upload, CreditCard, GraduationCap, CheckCircle, Gift, Calendar, Phone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';

const steps = [
  {
    step: 1,
    icon: <FileText size={28} className="text-primary" />,
    title: 'Fill Admission Form',
    desc: 'Visit our institute or download the admission form. Fill in your personal details, course selection, and educational background.',
  },
  {
    step: 2,
    icon: <Upload size={28} className="text-primary" />,
    title: 'Submit Documents',
    desc: 'Submit required documents: Aadhar Card, 2 passport photos, previous marksheet/certificate, and the completed admission form.',
  },
  {
    step: 3,
    icon: <CreditCard size={28} className="text-primary" />,
    title: 'Pay Course Fees',
    desc: 'Pay the course fees at the institute counter. We accept cash and online payments. Ask about our installment options.',
  },
  {
    step: 4,
    icon: <GraduationCap size={28} className="text-primary" />,
    title: 'Start Learning',
    desc: 'Receive your student ID, course materials, and schedule. Begin your journey to a successful tech career!',
  },
];

const documents = [
  'Aadhar Card (Original + Photocopy)',
  '2 Recent Passport Size Photos',
  'Previous Marksheet / Certificate',
  'Completed Admission Form',
];

export default function Admissions() {
  return (
    <div>
      {/* Admission Open Banner */}
      <section className="hero-gradient py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full border-4 border-white"></div>
          <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full border-4 border-white"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border-4 border-white"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-5 py-2.5 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse-slow"></span>
            <span className="text-white font-bold text-sm tracking-wide">Admissions Open Now!</span>
          </div>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
            Admission Open
            <span className="block text-brand-light">2026 Session</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Secure your seat in our upcoming batch. Limited seats available — don't miss this opportunity to transform your career!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+916200084758">
              <Button size="lg" className="bg-white text-brand-deep hover:bg-brand-pale font-bold rounded-full px-8">
                <Phone size={18} className="mr-2" />
                Call to Enroll
              </Button>
            </a>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 font-bold rounded-full px-8 bg-transparent">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Discount Offer */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="relative bg-gradient-to-br from-brand-pale via-white to-brand-pale border-2 border-primary/30 rounded-3xl p-8 md:p-10 text-center overflow-hidden shadow-card-hover">
              {/* Decorative */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Gift size={32} className="text-primary" />
                </div>
                <Badge className="bg-primary text-primary-foreground mb-4 text-sm px-4 py-1">
                  🎉 Special Offer
                </Badge>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
                  Flat <span className="text-primary">20% Discount</span>
                </h2>
                <p className="text-xl font-semibold text-foreground mb-2">on All Courses — 2026 Session</p>
                <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                  Enroll now and save 20% on your course fees. This limited-time offer is available for all new admissions in the 2026 session. Don't miss out!
                </p>
                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  {['DCA', 'ADCA', 'Tally Prime', 'Advance Excel', 'Data Entry', 'Typing', 'AI Tools'].map((c) => (
                    <span key={c} className="bg-white border border-brand-light text-primary text-sm font-medium rounded-full px-3 py-1 shadow-xs">
                      {c}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Calendar size={16} className="text-primary" />
                  <span>Offer valid for 2026 session admissions only</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-16 section-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3 text-primary font-semibold">Simple Process</Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
              How to Get Admitted
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our admission process is simple and straightforward. Follow these 4 easy steps to start your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.step} className="relative">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-brand-light z-0 -translate-y-1/2" style={{ width: 'calc(100% - 3.5rem)', left: '3.5rem' }}></div>
                )}
                <Card className="card-hover border-brand-light shadow-card text-center relative z-10">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg mx-auto mb-4 shadow-card">
                      {step.step}
                    </div>
                    <div className="w-14 h-14 rounded-2xl bg-brand-pale flex items-center justify-center mx-auto mb-4">
                      {step.icon}
                    </div>
                    <h3 className="font-heading font-bold text-base text-foreground mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Required */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-brand-pale border border-brand-light rounded-2xl p-8">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-6 text-center">
                Documents Required
              </h2>
              <ul className="space-y-3">
                {documents.map((doc) => (
                  <li key={doc} className="flex items-center gap-3 bg-white rounded-xl p-3 border border-brand-light shadow-xs">
                    <CheckCircle size={20} className="text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium text-sm">{doc}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 text-center">
                <p className="text-muted-foreground text-sm mb-4">
                  Have questions about the admission process?
                </p>
                <a href="tel:+916200084758">
                  <Button className="bg-primary text-primary-foreground hover:bg-brand-mid rounded-full px-8 font-semibold">
                    <Phone size={16} className="mr-2" />
                    Call: +91 6200084758
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
