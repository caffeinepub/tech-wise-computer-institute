import {
  Monitor, Calculator, BarChart2, Database, Keyboard, Bot, BookOpen, Clock, Award
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';

const courses = [
  {
    icon: <Monitor size={32} className="text-primary" />,
    name: 'DCA',
    fullName: 'Diploma in Computer Applications',
    duration: '1 Year',
    level: 'Beginner',
    desc: 'A comprehensive 1-year diploma covering fundamental computer skills, MS Office, internet usage, and basic programming. Perfect for beginners entering the digital world.',
    topics: ['MS Office Suite', 'Internet & Email', 'Basic Programming', 'Computer Fundamentals'],
  },
  {
    icon: <BookOpen size={32} className="text-primary" />,
    name: 'ADCA',
    fullName: 'Advanced Diploma in Computer Applications',
    duration: '2 Years',
    level: 'Intermediate',
    desc: 'An advanced 2-year program building on DCA with deeper knowledge of programming, database management, web design, and professional software applications.',
    topics: ['Advanced Programming', 'Database Management', 'Web Design', 'Networking Basics'],
  },
  {
    icon: <Calculator size={32} className="text-primary" />,
    name: 'Tally Prime with GST',
    fullName: 'Tally Prime with GST Accounting',
    duration: '3-6 Months',
    level: 'Beginner',
    desc: 'Master Tally Prime software for business accounting with complete GST compliance. Essential for accountants, business owners, and finance professionals.',
    topics: ['Tally Prime Software', 'GST Filing', 'Accounting Principles', 'Financial Reports'],
  },
  {
    icon: <BarChart2 size={32} className="text-primary" />,
    name: 'Advance Excel',
    fullName: 'Advanced Microsoft Excel',
    duration: '2-3 Months',
    level: 'Intermediate',
    desc: 'Go beyond basics with advanced Excel features including pivot tables, VLOOKUP, macros, data analysis, and dashboard creation for professional use.',
    topics: ['Pivot Tables', 'Advanced Formulas', 'Macros & VBA', 'Data Visualization'],
  },
  {
    icon: <Database size={32} className="text-primary" />,
    name: 'Data Entry',
    fullName: 'Professional Data Entry',
    duration: '1-2 Months',
    level: 'Beginner',
    desc: 'Develop fast and accurate data entry skills with training in typing speed, data management software, and professional data handling techniques.',
    topics: ['Typing Speed', 'Data Management', 'MS Excel Basics', 'Accuracy Training'],
  },
  {
    icon: <Keyboard size={32} className="text-primary" />,
    name: 'Hindi & English Typing',
    fullName: 'Hindi & English Typing Course',
    duration: '3-6 Months',
    level: 'Beginner',
    desc: 'Learn professional typing in both Hindi and English with proper technique, speed building exercises, and accuracy improvement for government and private sector jobs.',
    topics: ['Hindi Typing', 'English Typing', 'Speed Building', 'Accuracy Practice'],
  },
  {
    icon: <Bot size={32} className="text-primary" />,
    name: 'AI Tools Course',
    fullName: 'Artificial Intelligence Tools',
    duration: '2-3 Months',
    level: 'Beginner',
    desc: 'Explore the world of AI with hands-on training in popular AI tools like ChatGPT, Gemini, image generation, and productivity AI tools for modern workplaces.',
    topics: ['ChatGPT & Prompting', 'AI Image Tools', 'Productivity AI', 'AI for Business'],
  },
];

const levelColors: Record<string, string> = {
  Beginner: 'bg-green-50 text-green-700 border-green-200',
  Intermediate: 'bg-blue-50 text-blue-700 border-blue-200',
  Advanced: 'bg-purple-50 text-purple-700 border-purple-200',
};

export default function Courses() {
  return (
    <div>
      {/* Header */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-white/20 text-white border-white/30 mb-4">Our Programs</Badge>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Courses Offered
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Choose from our wide range of industry-relevant computer courses designed for all skill levels.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16 section-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.name} className="card-hover border-brand-light shadow-card flex flex-col">
                <CardContent className="p-6 flex flex-col flex-1">
                  {/* Icon & Level */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-brand-pale flex items-center justify-center">
                      {course.icon}
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${levelColors[course.level]}`}>
                      {course.level}
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className="font-heading text-xl font-bold text-foreground mb-1">{course.name}</h3>
                  <p className="text-primary text-sm font-medium mb-3">{course.fullName}</p>

                  {/* Duration */}
                  <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-3">
                    <Clock size={14} />
                    <span>Duration: {course.duration}</span>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{course.desc}</p>

                  {/* Topics */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-foreground mb-2 uppercase tracking-wide">Key Topics</p>
                    <div className="flex flex-wrap gap-1.5">
                      {course.topics.map((topic) => (
                        <span key={topic} className="text-xs bg-brand-pale text-primary border border-brand-light rounded-full px-2.5 py-1">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <Link to="/admissions">
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-brand-mid rounded-xl font-semibold">
                      Enroll in {course.name}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center bg-brand-pale border border-brand-light rounded-3xl p-8">
            <Award size={40} className="text-primary mx-auto mb-4" />
            <h2 className="font-heading text-2xl font-bold text-foreground mb-3">
              Not Sure Which Course to Choose?
            </h2>
            <p className="text-muted-foreground mb-6">
              Our counselors are here to help you pick the right course based on your goals and background. Contact us for a free consultation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <Button className="bg-primary text-primary-foreground hover:bg-brand-mid rounded-full px-8 font-semibold">
                  Get Free Counseling
                </Button>
              </Link>
              <a href="tel:+916200084758">
                <Button variant="outline" className="border-primary text-primary hover:bg-brand-pale rounded-full px-8 font-semibold">
                  Call: 6200084758
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
