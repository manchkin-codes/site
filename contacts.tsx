import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/UI/button';
import { Input } from '@/components/UI/input';
import { Textarea } from '@/components/UI/textarea';
import { useToast } from '@/components/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    budget: '',
    timeline: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const { toast } = useToast();

  // Current exchange rate KES to USD (approximately 1 USD = 130 KES)
  const kesToUsdRate = 0.0077;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Create email content
    const emailContent = `
New contact form submission:

Name: ${formData.name}
Email: ${formData.email}
Company: ${formData.company || 'Not provided'}
Budget: ${formData.budget || 'Not specified'}
Timeline: ${formData.timeline || 'Not specified'}

Message:
${formData.message}
    `;

    // Create mailto link
    const mailtoLink = `mailto:iamwangi247@gmail.com?subject=New Contact Form Submission from ${formData.name}&body=${encodeURIComponent(emailContent)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    setTimeout(() => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({
        name: '',
        email: '',
        company: '',
        message: '',
        budget: '',
        timeline: ''
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribing(true);
    
    // Simulate API call
    setTimeout(() => {
      setSubscribed(true);
      toast({
        title: "Thank you for subscribing with us!",
        description: "You'll receive our latest updates and insights.",
      });
      setSubscribeEmail('');
      setIsSubscribing(false);
    }, 1000);
  };

  const convertKesToUsd = (kesAmount: string) => {
    const amount = parseFloat(kesAmount.replace(/[^\d]/g, ''));
    if (isNaN(amount)) return '';
    return `~$${(amount * kesToUsdRate).toLocaleString()}`;
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'Phone',
      description: '+254 715404194',
      action: 'Call now',
      link: 'tel:+254715404194'
    },
    {
      icon: Mail,
      title: 'Email',
      description: 'iamwangi247@gmail.com',
      action: 'Send email',
      link: 'mailto:iamwangi247@gmail.com'
    },
    {
      icon: MapPin,
      title: 'Location',
      description: 'Eldoret, Kenya',
      action: 'View location',
      link: '#'
    },
    {
      icon: Calendar,
      title: 'Book a Call',
      description: 'Schedule a free consultation',
      action: 'Book now',
      link: 'https://calendly.com/iamwangi247/30min'
    }
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-agency-gray-600 uppercase tracking-wide">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-6xl font-black mt-2 mb-6">
            Let's Build Something <span className="gradient-text">Amazing</span>
          </h2>
          <p className="text-xl text-agency-gray-600 max-w-3xl mx-auto">
            Ready to transform your digital presence? Let's discuss your project 
            and explore how we can help you achieve your goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-medium">
              <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-agency-gray-700 mb-2">
                      Name *
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-agency-gray-700 mb-2">
                      Email *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-agency-gray-700 mb-2">
                    Company
                  </label>
                  <Input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full"
                    placeholder="Your company name"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-agency-gray-700 mb-2">
                      Budget Range (KES)
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-agency-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    >
                      <option value="">Select budget</option>
                      <option value="10k-50k">KES 10,000 - 50,000 {convertKesToUsd('10000')} - {convertKesToUsd('50000')}</option>
                      <option value="50k-100k">KES 50,000 - 100,000 {convertKesToUsd('50000')} - {convertKesToUsd('100000')}</option>
                      <option value="100k-plus">KES 100,000+ {convertKesToUsd('100000')}+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-agency-gray-700 mb-2">
                      Timeline
                    </label>
                    <select
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-agency-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    >
                      <option value="">Select timeline</option>
                      <option value="asap">ASAP</option>
                      <option value="1-3-months">1-3 months</option>
                      <option value="3-6-months">3-6 months</option>
                      <option value="6-plus-months">6+ months</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-agency-gray-700 mb-2">
                    Project Description *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full"
                    placeholder="Tell us about your project, goals, and requirements..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="agency-button-primary w-full md:w-auto"
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 w-4 h-4" />
                      </>
                    )}
                  </Button>
                  <Button 
                    type="button"
                    variant="outline" 
                    className="border-black text-black hover:bg-black hover:text-white w-full md:w-auto"
                    onClick={() => window.open('https://calendly.com/iamwangi247/30min', '_blank')}
                  >
                    Book a Call
                    <Calendar className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Newsletter Subscription */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-soft mb-6"
            >
              <h4 className="font-semibold text-lg mb-3">Subscribe to our Newsletter</h4>
              <p className="text-agency-gray-600 mb-4 text-sm">
                Get the latest insights and updates delivered to your inbox.
              </p>
              {subscribed ? (
                <div className="text-center py-4">
                  <p className="text-green-600 font-medium">Thank you for subscribing with us!</p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <Input
                    type="email"
                    value={subscribeEmail}
                    onChange={(e) => setSubscribeEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="flex-1"
                  />
                  <Button 
                    type="submit" 
                    disabled={isSubscribing}
                    className="agency-button-primary px-4"
                  >
                    {isSubscribing ? '...' : 'Subscribe'}
                  </Button>
                </form>
              )}
            </motion.div>

            {/* Contact Methods */}
            <div className="grid grid-cols-1 gap-6">
              {contactMethods.filter(method => method.title !== 'Location' || method.action !== 'Get directions').map((method, index) => (
                <motion.a
                  key={index}
                  href={method.link}
                  target={method.title === 'Book a Call' ? '_blank' : undefined}
                  rel={method.title === 'Book a Call' ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 transform hover:-translate-y-1 group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <method.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg mb-1">{method.title}</h4>
                      <p className="text-agency-gray-600 mb-2">{method.description}</p>
                      <span className="text-sm text-black font-medium group-hover:underline">
                        {method.action} →
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-agency-gray-900 text-white p-8 rounded-2xl"
            >
              <h4 className="text-xl font-bold mb-6">Why Choose M&J Digital?</h4>
              <div className="space-y-4">
                {[
                  '⚡ 24-hour response time',
                  '🎯 100% client satisfaction',
                  '🚀 Fast project delivery',
                  '💬 Direct founder access',
                  '🔄 Unlimited revisions',
                  '📱 Ongoing support'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;