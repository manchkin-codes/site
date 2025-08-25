import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import { useToast } from '@/components/hooks/use-toast';

const FooterSubscribe = () => {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribing(true);
    
    setTimeout(() => {
      setSubscribed(true);
      toast({
        title: "Thank you for subscribing with us!",
        description: "You'll receive our latest updates and insights.",
      });
      setEmail('');
      setIsSubscribing(false);
    }, 1000);
  };

  if (subscribed) {
    return (
      <div className="text-center py-2">
        <p className="text-white font-medium">Thank you for subscribing with us!</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubscribe} className="flex space-x-4">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
        className="px-4 py-2 bg-agency-gray-800 border border-agency-gray-600 rounded-lg text-white placeholder-agency-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
      />
      <button 
        type="submit"
        disabled={isSubscribing}
        className="px-6 py-2 bg-white text-black rounded-lg font-medium hover:bg-agency-gray-100 transition-colors disabled:opacity-50"
      >
        {isSubscribing ? 'Subscribing...' : 'Subscribe'}
      </button>
    </form>
  );
};

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    services: [
      'Web Development',
      'Brand Design',
      'SEO Optimization',
      'Performance Ads',
      'Full-Stack Solutions'
    ],
    company: [
      'About Us',
      'Our Process',
      'Portfolio',
      'Blog',
      'Contact'
    ],
    resources: [
      'Case Studies',
      'Free Tools',
      'Design Assets',
      'Development Tips',
      'Marketing Guides'
    ]
  };

  return (
    <footer className="bg-agency-gray-900 text-white">
      {/* Main Footer */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <h2 className="text-3xl font-black mb-4">
              M&J <span className="text-agency-gray-400">Digital</span>
            </h2>
            <p className="text-agency-gray-300 mb-6 text-lg leading-relaxed max-w-md">
              Empowering brands in Africa and beyond through cutting-edge design, 
              development, and performance marketing.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-agency-gray-400" />
                <span className="text-agency-gray-300">iamwangi247@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-agency-gray-400" />
                <span className="text-agency-gray-300">+254 715404194</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-agency-gray-400" />
                <span className="text-agency-gray-300">Eldoret, Kenya</span>
              </div>
            </div>

            {/* Tagline */}
            <div className="mt-8 p-4 border border-agency-gray-700 rounded-lg">
              <p className="text-sm text-agency-gray-400 italic">
                "Innovate Boldly. Build Smart. Scale Fast."
              </p>
            </div>
          </motion.div>

          {/* Services Links */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold mb-6">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#services"
                    className="text-agency-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-agency-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-agency-gray-700"
        >
          <div className="lg:flex lg:items-center lg:justify-between">
            <div className="mb-6 lg:mb-0">
              <h3 className="text-xl font-bold mb-2">Stay Updated</h3>
              <p className="text-agency-gray-400">
                Get the latest insights on design, development, and digital marketing.
              </p>
            </div>
            <FooterSubscribe />
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-agency-gray-700">
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
            <div className="text-agency-gray-400 text-sm mb-4 md:mb-0 text-center md:text-left">
              © 2025 M&J Digital Agency. All rights reserved.
            </div>
            
            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="flex items-center justify-center space-x-2 text-agency-gray-400 hover:text-white transition-colors duration-200 group w-full md:w-auto"
            >
              <span className="text-sm">Back to top</span>
              <ArrowUp className="w-4 h-4 transform group-hover:-translate-y-1 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;