import { Link } from '@tanstack/react-router';
import { CheckCircle, Users, DollarSign, Star, ChevronDown, ChevronUp, BookOpen, Award, Zap } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';

const highlights = [
  {
    icon: <CheckCircle size={32} className="text-primary" />,
    title: '100% Practical Training',
    desc: 'Hands-on learning with real computers and live projects for every student.',
  },
  {
    icon: <Users size={32} className="text-primary" />,
    title: 'Experienced Faculty',
    desc: 'Learn from certified professionals with years of industry experience.',
  },
  {
    icon: <DollarSign size={32} className="text-primary" />,
    title: 'Affordable Fees',
    desc: 'Quality education at budget-friendly prices with flexible payment options.',
  },
];

const testimonials = [
  {
    name: 'Rahul Kumar',
    course: 'DCA',
    rating: 5,
    quote: 'Tech Wise transformed my career! The practical training approach helped me land a job within 2 months of completing my DCA course. The faculty is incredibly supportive.',
    avatar: 'RK',
  },
  {
    name: 'Priya Sharma',
    course: 'Tally Prime with GST',
    rating: 5,
    quote: 'I joined for Tally Prime and the course exceeded my expectations. Now I work as an accountant at a reputed firm. The GST module was especially helpful.',
    avatar: 'PS',
  },
  {
    name: 'Amit Singh',
    course: 'Advance Excel',
    rating: 5,
    quote: 'The Advance Excel course was comprehensive and practical. I use these skills daily in my office work. Best investment I made for my career growth.',
    avatar: 'AS',
  },
  {
    name: 'Neha Gupta',
    course: 'ADCA',
    rating: 5,
    quote: 'Completed ADCA from Tech Wise and got placed in an IT company. The institute provides government-recognized certification which is valued by employers.',
    avatar: 'NG',
  },
];

const faqs = [
  {
    q: 'What is the admission process at Tech Wise Computer Institute?',
    a: 'The admission process is simple: Fill out the admission form, submit required documents (ID proof, photos, previous marksheet), pay the course fees, and start learning. Walk in to our institute at Urdu Mohalla, Sherghati or call us at 6200084758.',
  },
  {
    q: 'What are the fee structures for different courses?',
    a: 'We offer very affordable fees for all courses. Currently, we have a special 20% discount on all courses for the 2026 session. Contact us directly for the latest fee structure as it varies by course duration and type.',
  },
  {
    q: 'How long are the courses at Tech Wise?',
    a: 'Course durations vary: DCA is 1 year, ADCA is 2 years, Tally Prime with GST is 3-6 months, Advance Excel is 2-3 months, Data Entry is 1-2 months, Typing courses are 3-6 months, and AI Tools Course is 2-3 months.',
  },
  {
    q: 'Are the certificates government recognized?',
    a: 'Yes! Tech Wise Computer Institute is ISO Government Registered. All certificates issued by us are recognized and valued by employers across India. Our certification adds credibility to your resume.',
  },
  {
    q: 'Is practical training included in all courses?',
    a: 'Absolutely! We provide 100% practical training for all courses. Every student gets dedicated computer time to practice what they learn. Our labs are equipped with modern computers and the latest software.',
  },
  {
    q: 'Do you provide placement assistance after course completion?',
    a: 'Yes, we provide placement guidance and support to our students. We have connections with local businesses and companies who prefer hiring Tech Wise graduates. We also help with resume building and interview preparation.',
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < count ? 'text-gold fill-gold' : 'text-muted-foreground'}
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-banner.dim_1440x600.png"
            alt="Tech Wise Computer Institute"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient opacity-85"></div>
        </div>

        {/* Content */}
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-3xl">
            {/* Admission Banner */}
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-2 mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow"></span>
              <span className="text-white font-semibold text-sm tracking-wide">
                🎓 Admission Open 2026 — Enroll Now!
              </span>
            </div>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Tech Wise
              <span className="block text-brand-light">Computer Institute</span>
            </h1>

            <p className="text-white/85 text-lg md:text-xl mb-3 font-medium">
              ISO Government Registered Institute
            </p>

            <p className="text-white/75 text-base md:text-lg mb-8 max-w-xl leading-relaxed">
              Empowering students with cutting-edge computer skills through practical, industry-focused training. Build your future with us.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/admissions">
                <Button
                  size="lg"
                  className="bg-white text-brand-deep hover:bg-brand-pale font-bold rounded-full px-8 shadow-hero text-base"
                >
                  Enroll Now
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 font-bold rounded-full px-8 text-base bg-transparent"
                >
                  Contact Us
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mt-10">
              {[
                { value: '500+', label: 'Students Trained' },
                { value: '7+', label: 'Courses Offered' },
                { value: '10+', label: 'Years Experience' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-heading font-bold text-white">{stat.value}</div>
                  <div className="text-white/70 text-xs font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3 text-primary font-semibold">Why Choose Us</Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
              Why Students Choose Tech Wise
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We are committed to providing the best computer education with a focus on practical skills and career readiness.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((h) => (
              <Card key={h.title} className="card-hover border-brand-light shadow-card text-center p-2">
                <CardContent className="pt-8 pb-6 px-6">
                  <div className="w-16 h-16 rounded-2xl bg-brand-pale flex items-center justify-center mx-auto mb-4">
                    {h.icon}
                  </div>
                  <h3 className="font-heading font-bold text-lg text-foreground mb-2">{h.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{h.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="py-16 section-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <Badge variant="secondary" className="mb-3 text-primary font-semibold">Our Programs</Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
              Popular Courses
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Choose from our wide range of computer courses designed for beginners and professionals alike.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {['DCA', 'ADCA', 'Tally Prime with GST', 'Advance Excel', 'Data Entry', 'Hindi & English Typing', 'AI Tools Course'].map((course) => (
              <Link key={course} to="/courses">
                <span className="inline-flex items-center gap-2 bg-white border border-brand-light text-brand-mid hover:bg-brand-pale hover:border-primary transition-all duration-200 rounded-full px-4 py-2 text-sm font-medium cursor-pointer shadow-xs">
                  <BookOpen size={14} />
                  {course}
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link to="/courses">
              <Button className="bg-primary text-primary-foreground hover:bg-brand-mid rounded-full px-8 font-semibold">
                View All Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3 text-primary font-semibold">Student Stories</Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
              What Our Students Say
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Hear from our successful graduates who transformed their careers with Tech Wise.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <Card key={t.name} className="card-hover border-brand-light shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-pale border-2 border-brand-light flex items-center justify-center flex-shrink-0">
                      <span className="font-heading font-bold text-primary text-sm">{t.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="font-heading font-semibold text-foreground">{t.name}</h4>
                        <StarRating count={t.rating} />
                      </div>
                      <Badge variant="secondary" className="text-xs text-primary mb-3">{t.course}</Badge>
                      <p className="text-muted-foreground text-sm leading-relaxed">"{t.quote}"</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-4">
            <Award size={16} className="text-white" />
            <span className="text-white text-sm font-semibold">20% Discount on All Courses — 2026 Session</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            Start Your Tech Journey Today
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Join hundreds of successful students. Admission open for 2026 session with special discount.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/admissions">
              <Button size="lg" className="bg-white text-brand-deep hover:bg-brand-pale font-bold rounded-full px-8">
                Apply Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 font-bold rounded-full px-8 bg-transparent">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 section-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3 text-primary font-semibold">FAQ</Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Find answers to common questions about our courses, admissions, and more.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="bg-white border border-brand-light rounded-xl px-2 shadow-xs"
                >
                  <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:text-primary px-4 py-4 hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm leading-relaxed px-4 pb-4">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}
