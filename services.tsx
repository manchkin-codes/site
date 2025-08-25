import { motion } from 'framer-motion';
import { Palette, Code, Search, TrendingUp, Smartphone, Globe } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Palette,
      title: 'Branding & Logo Design',
      description: 'Complete brand identity packages that capture your essence and resonate with your target audience.',
      features: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Brand Strategy'],
      color: 'from-gray-900 to-gray-700'
    },
    {
      icon: Code,
      title: 'Website Development',
      description: 'Custom websites and web applications built with modern technologies for optimal performance.',
      features: ['Custom Development', 'E-commerce', 'CMS Integration', 'API Development'],
      color: 'from-gray-800 to-gray-600'
    },
    {
      icon: Smartphone,
      title: 'Funnel Development',
      description: 'High-converting sales funnels and landing pages designed to maximize your conversion rates.',
      features: ['Landing Pages', 'Sales Funnels', 'A/B Testing', 'Conversion Optimization'],
      color: 'from-gray-700 to-gray-500'
    },
    {
      icon: Search,
      title: 'SEO Optimization',
      description: 'Comprehensive SEO strategies to improve your search rankings and organic visibility.',
      features: ['Technical SEO', 'Content Strategy', 'Local SEO', 'Analytics & Reporting'],
      color: 'from-gray-600 to-gray-400'
    },
    {
      icon: TrendingUp,
      title: 'Performance Ads',
      description: 'Data-driven advertising campaigns across Google, Facebook, and other platforms.',
      features: ['Google Ads', 'Facebook Ads', 'Campaign Management', 'ROI Optimization'],
      color: 'from-gray-500 to-gray-300'
    },
    {
      icon: Globe,
      title: 'Full-Stack Solutions',
      description: 'End-to-end digital solutions combining frontend, backend, and database technologies.',
      features: ['React/Laravel', 'Database Design', 'API Integration', 'Cloud Deployment'],
      color: 'from-gray-400 to-gray-200'
    }
  ];

  return (
    <section id="services" className="section-padding">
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
            Our Services
          </span>
          <h2 className="text-4xl md:text-6xl font-black mt-2 mb-6">
            What We <span className="gradient-text">Deliver</span>
          </h2>
          <p className="text-xl text-agency-gray-600 max-w-3xl mx-auto">
            From concept to completion, we provide comprehensive digital solutions 
            that drive growth and deliver exceptional user experiences.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-medium transition-all duration-300 transform hover:-translate-y-2 h-full">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-4 group-hover:text-black transition-colors">
                  {service.title}
                </h3>
                <p className="text-agency-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-agency-gray-700">
                      <div className="w-1.5 h-1.5 bg-black rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover Effect */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-full h-1 bg-gradient-to-r from-black to-agency-gray-400 rounded-full" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 bg-agency-gray-50 rounded-3xl p-8 md:p-12"
        >
          <h3 className="text-3xl font-black text-center mb-12">Our Process</h3>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'Understanding your goals and requirements' },
              { step: '02', title: 'Strategy', description: 'Developing a comprehensive plan' },
              { step: '03', title: 'Execution', description: 'Building and implementing solutions' },
              { step: '04', title: 'Optimization', description: 'Monitoring and improving performance' }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl font-black text-agency-gray-300 mb-4">
                  {step.step}
                </div>
                <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                <p className="text-agency-gray-600 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;