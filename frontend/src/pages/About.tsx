import { Shield, Target, Eye, Award, Users, BookOpen, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';

const values = [
  { icon: <CheckCircle2 size={20} className="text-primary" />, text: 'Quality Education' },
  { icon: <CheckCircle2 size={20} className="text-primary" />, text: 'Practical Learning' },
  { icon: <CheckCircle2 size={20} className="text-primary" />, text: 'Affordable Fees' },
  { icon: <CheckCircle2 size={20} className="text-primary" />, text: 'Expert Faculty' },
  { icon: <CheckCircle2 size={20} className="text-primary" />, text: 'Modern Infrastructure' },
  { icon: <CheckCircle2 size={20} className="text-primary" />, text: 'Career Support' },
];

export default function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-white/20 text-white border-white/30 mb-4">About Us</Badge>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            About Tech Wise Computer Institute
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            A premier ISO Government Registered computer training institute dedicated to empowering students with digital skills.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4 text-primary font-semibold">Our Story</Badge>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                Shaping Digital Futures Since Day One
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Tech Wise Computer Institute is a leading computer training center located in the heart of Sherghati, Bihar. Established with a vision to bridge the digital divide, we have been providing quality computer education to students from all walks of life.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                As an ISO Government Registered institute, we maintain the highest standards of education and training. Our curriculum is designed to meet industry requirements, ensuring our graduates are job-ready from day one.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                With state-of-the-art computer labs, experienced faculty, and a student-centric approach, we have successfully trained over 500 students who are now thriving in their careers across various sectors.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {values.map((v, i) => (
                  <div key={i} className="flex items-center gap-2">
                    {v.icon}
                    <span className="text-sm font-medium text-foreground">{v.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-card-hover">
                <img
                  src="/assets/generated/gallery-classroom-1.dim_800x600.png"
                  alt="Tech Wise Computer Lab"
                  className="w-full h-80 object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground rounded-2xl p-4 shadow-hero">
                <div className="text-2xl font-heading font-bold">500+</div>
                <div className="text-xs font-medium opacity-90">Students Trained</div>
              </div>
              <div className="absolute -top-4 -right-4 bg-white border border-brand-light rounded-2xl p-4 shadow-card">
                <div className="text-2xl font-heading font-bold text-primary">10+</div>
                <div className="text-xs font-medium text-muted-foreground">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 section-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3 text-primary font-semibold">Our Purpose</Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
              Mission & Vision
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-brand-light shadow-card card-hover">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-brand-pale flex items-center justify-center mb-5">
                  <Target size={28} className="text-primary" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To provide accessible, affordable, and high-quality computer education that empowers individuals with practical digital skills, enabling them to succeed in today's technology-driven world.
                </p>
                <ul className="space-y-2">
                  {['Deliver practical, hands-on training', 'Make technology education accessible to all', 'Prepare students for real-world challenges'].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-brand-light shadow-card card-hover">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-brand-pale flex items-center justify-center mb-5">
                  <Eye size={28} className="text-primary" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To be the most trusted and preferred computer training institute in Bihar, recognized for excellence in education, innovation in teaching methods, and the success of our graduates.
                </p>
                <ul className="space-y-2">
                  {['Be the #1 institute in the region', 'Foster innovation and digital literacy', 'Create employment-ready professionals'].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ISO Credibility */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-brand-pale to-white border-2 border-brand-light rounded-3xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-primary/20 shadow-card-hover">
                    <img
                      src="/assets/generated/iso-badge.dim_256x256.png"
                      alt="ISO Government Registered Badge"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <Badge className="bg-primary text-primary-foreground mb-4">ISO Government Registered</Badge>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                    Officially Recognized & Certified
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Tech Wise Computer Institute is proudly ISO Government Registered, which means our courses, curriculum, and certifications meet the highest national standards. Our registration ensures that every certificate we issue is recognized and valued by employers across India.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { icon: <Shield size={20} className="text-primary" />, text: 'Government Recognized' },
                      { icon: <Award size={20} className="text-primary" />, text: 'ISO Certified' },
                      { icon: <BookOpen size={20} className="text-primary" />, text: 'Accredited Courses' },
                    ].map((item) => (
                      <div key={item.text} className="flex items-center gap-2 bg-white rounded-xl p-3 border border-brand-light shadow-xs">
                        {item.icon}
                        <span className="text-sm font-medium text-foreground">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/80 mb-6">Join Tech Wise and build a successful career in technology.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/admissions">
              <Button size="lg" className="bg-white text-brand-deep hover:bg-brand-pale font-bold rounded-full px-8">
                Enroll Now
              </Button>
            </Link>
            <Link to="/courses">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 font-bold rounded-full px-8 bg-transparent">
                View Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
