import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useSubmitContactForm } from '@/hooks/useQueries';

const courses = [
  'DCA', 'ADCA', 'Tally Prime with GST', 'Advance Excel',
  'Data Entry', 'Hindi & English Typing', 'AI Tools Course', 'Other / General Inquiry'
];

const contactInfo = [
  {
    icon: <MapPin size={22} className="text-primary" />,
    title: 'Address',
    content: 'Urdu Mohalla, Sherghati, Bihar',
    link: null,
  },
  {
    icon: <Phone size={22} className="text-primary" />,
    title: 'Phone',
    content: '+91 6200084758',
    link: 'tel:+916200084758',
  },
  {
    icon: <Mail size={22} className="text-primary" />,
    title: 'Email',
    content: 'info@techwiseinstitute.in',
    link: 'mailto:info@techwiseinstitute.in',
  },
  {
    icon: <Clock size={22} className="text-primary" />,
    title: 'Working Hours',
    content: 'Mon–Sat: 9:00 AM – 6:00 PM',
    link: null,
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = useSubmitContactForm();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCourseChange = (value: string) => {
    setForm((prev) => ({ ...prev, course: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.course) return;

    try {
      await submitMutation.mutateAsync(form);
      setSubmitted(true);
      setForm({ name: '', phone: '', email: '', course: '', message: '' });
    } catch (err) {
      // error handled by mutation state
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-white/20 text-white border-white/30 mb-4">Get in Touch</Badge>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Have questions about admissions or courses? We're here to help. Reach out to us anytime.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactInfo.map((info) => (
              <Card key={info.title} className="border-brand-light shadow-card card-hover text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-2xl bg-brand-pale flex items-center justify-center mx-auto mb-3">
                    {info.icon}
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">{info.title}</h3>
                  {info.link ? (
                    <a href={info.link} className="text-primary hover:text-brand-mid text-sm font-medium transition-colors">
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-muted-foreground text-sm">{info.content}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="py-12 section-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Map */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Find Us on Map</h2>
              <div className="rounded-2xl overflow-hidden shadow-card-hover border border-brand-light h-80 lg:h-full min-h-[320px]">
                <iframe
                  title="Tech Wise Computer Institute Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14432.123456789!2d84.7900!3d24.5600!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398d5b0000000001%3A0x0!2sSherghati%2C+Bihar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '320px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Send Us a Message</h2>
              <Card className="border-brand-light shadow-card">
                <CardContent className="p-6">
                  {submitted ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle size={32} className="text-green-600" />
                      </div>
                      <h3 className="font-heading text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                      <p className="text-muted-foreground mb-4">
                        Thank you for reaching out. We'll get back to you within 24 hours.
                      </p>
                      <Button
                        variant="outline"
                        className="border-primary text-primary hover:bg-brand-pale rounded-full"
                        onClick={() => setSubmitted(false)}
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label htmlFor="name" className="text-sm font-medium">
                            Full Name <span className="text-destructive">*</span>
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            required
                            className="border-brand-light focus:border-primary"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="phone" className="text-sm font-medium">
                            Phone Number <span className="text-destructive">*</span>
                          </Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+91 XXXXXXXXXX"
                            required
                            className="border-brand-light focus:border-primary"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="border-brand-light focus:border-primary"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-sm font-medium">
                          Course Interested In <span className="text-destructive">*</span>
                        </Label>
                        <Select value={form.course} onValueChange={handleCourseChange} required>
                          <SelectTrigger className="border-brand-light focus:border-primary">
                            <SelectValue placeholder="Select a course" />
                          </SelectTrigger>
                          <SelectContent>
                            {courses.map((c) => (
                              <SelectItem key={c} value={c}>{c}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="message" className="text-sm font-medium">Message</Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Tell us about your goals or any questions you have..."
                          rows={4}
                          className="border-brand-light focus:border-primary resize-none"
                        />
                      </div>

                      {submitMutation.isError && (
                        <p className="text-destructive text-sm">
                          Something went wrong. Please try again or call us directly.
                        </p>
                      )}

                      <Button
                        type="submit"
                        disabled={submitMutation.isPending || !form.name || !form.phone || !form.course}
                        className="w-full bg-primary text-primary-foreground hover:bg-brand-mid rounded-xl font-semibold"
                      >
                        {submitMutation.isPending ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                            Sending...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Send size={16} />
                            Send Message
                          </span>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center bg-brand-pale border border-brand-light rounded-2xl p-6">
            <p className="text-foreground font-medium mb-3">
              Prefer to chat? Message us directly on WhatsApp!
            </p>
            <a
              href="https://wa.me/916200084758"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-white px-6 py-3 rounded-full transition-all duration-200 hover:opacity-90 hover:scale-105 shadow-card"
              style={{ backgroundColor: '#25D366' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
