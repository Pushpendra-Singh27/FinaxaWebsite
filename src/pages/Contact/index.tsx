import { motion, useScroll, useSpring } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, Send, ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Office',
    description: '123 Financial District, New York, NY 10005',
    link: 'https://maps.google.com',
    linkText: 'View on Map'
  },
  {
    icon: Mail,
    title: 'Email Us',
    description: 'info@celestiacapitals.com',
    link: 'mailto:info@celestiacapitals.com',
    linkText: 'Send an Email'
  },
  {
    icon: Phone,
    title: 'Call Us',
    description: '+1 (555) 123-4567',
    link: 'tel:+15551234567',
    linkText: 'Call Now'
  },
  {
    icon: Clock,
    title: 'Working Hours',
    description: 'Monday - Friday: 9:00 AM - 6:00 PM',
    link: '#',
    linkText: 'Book an Appointment'
  }
];

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  subject: z.string().min(5, { message: 'Subject must be at least 5 characters.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' })
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data: FormValues) => {
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Form submitted:', data);
    // Here you would typically send the data to your API
    reset();
  };

  return (
    <div className="relative">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-left"
        style={{ scaleX }}
      />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-28 bg-gradient-to-r from-primary/5 to-primary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <AnimatedSection>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                  Get in <span className="text-primary">Touch</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  Have questions? We're here to help. Reach out to our team for any inquiries or to schedule a consultation.
                </p>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <AnimatedSection 
                    key={index}
                    delay={index * 0.1}
                    className="p-6 bg-card rounded-xl border border-border/50 hover:shadow-md transition-shadow"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground mb-4">{item.description}</p>
                    <a 
                      href={item.link} 
                      className="inline-flex items-center text-primary hover:text-primary/80 font-medium text-sm group"
                    >
                      {item.linkText}
                      <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <AnimatedSection>
                <div className="bg-card p-8 rounded-xl shadow-sm border border-border/50">
                  <h2 className="text-2xl font-bold tracking-tight mb-8">
                    Send Us a Message
                  </h2>
                  
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2">
                          Full Name <span className="text-destructive">*</span>
                        </label>
                        <Input
                          id="name"
                          placeholder="John Doe"
                          {...register('name')}
                          className={errors.name ? 'border-destructive' : ''}
                        />
                        {errors.name && (
                          <p className="mt-1 text-sm text-destructive">
                            {errors.name.message}
                          </p>
                        )}
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">
                          Email <span className="text-destructive">*</span>
                        </label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          {...register('email')}
                          className={errors.email ? 'border-destructive' : ''}
                        />
                        {errors.email && (
                          <p className="mt-1 text-sm text-destructive">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        {...register('phone')}
                        className={errors.phone ? 'border-destructive' : ''}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-sm text-destructive">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium mb-2">
                        Subject <span className="text-destructive">*</span>
                      </label>
                      <Input
                        id="subject"
                        placeholder="How can we help you?"
                        {...register('subject')}
                        className={errors.subject ? 'border-destructive' : ''}
                      />
                      {errors.subject && (
                        <p className="mt-1 text-sm text-destructive">
                          {errors.subject.message}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Your Message <span className="text-destructive">*</span>
                      </label>
                      <Textarea
                        id="message"
                        rows={5}
                        placeholder="Tell us more about how we can help..."
                        {...register('message')}
                        className={errors.message ? 'border-destructive' : ''}
                      />
                      {errors.message && (
                        <p className="mt-1 text-sm text-destructive">
                          {errors.message.message}
                        </p>
                      )}
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full md:w-auto"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </AnimatedSection>
              
              {/* Map */}
              <AnimatedSection delay={0.1}>
                <div className="h-full bg-card rounded-xl overflow-hidden shadow-sm border border-border/50">
                  <div className="h-96 w-full bg-muted">
                    {/* Replace with your actual map component or iframe */}
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425872426491!3d40.74076987932881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sMadison%20Square%20Garden!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      title="Our Location"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-2">Our Office</h3>
                    <p className="text-muted-foreground mb-4">
                      123 Financial District<br />
                      New York, NY 10005
                    </p>
                    <p className="text-sm text-muted-foreground">
                      We're conveniently located in the heart of the financial district, easily accessible by public transportation.
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-sm font-medium text-primary">FAQs</span>
              <h2 className="text-3xl font-bold tracking-tight mt-2 mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground">
                Find answers to common questions about our services and how we can help you achieve your financial goals.
              </p>
            </AnimatedSection>

            <div className="max-w-3xl mx-auto space-y-6">
              {[
                {
                  question: 'What services do you offer?',
                  answer: 'We offer a comprehensive range of financial services including wealth management, investment planning, retirement planning, risk management, and more. Our team of experts will work with you to create a personalized financial strategy.'
                },
                {
                  question: 'How do I get started?',
                  answer: 'Getting started is easy! Simply schedule a free consultation through our website or by calling our office. During this initial meeting, we\'ll discuss your financial goals and how we can help you achieve them.'
                },
                {
                  question: 'What are your fees?',
                  answer: 'Our fee structure is transparent and based on the services you require. We offer both fee-only and commission-based options, and we\'ll discuss all costs upfront so there are no surprises.'
                },
                {
                  question: 'How often will we meet?',
                  answer: 'The frequency of our meetings depends on your needs and preferences. Most clients meet with their advisor quarterly, but we can adjust the schedule to best suit your situation.'
                }
              ].map((item, index) => (
                <AnimatedSection 
                  key={index}
                  delay={index * 0.1}
                  className="border-b border-border/50 pb-6"
                >
                  <h3 className="text-lg font-semibold mb-2">{item.question}</h3>
                  <p className="text-muted-foreground">{item.answer}</p>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
