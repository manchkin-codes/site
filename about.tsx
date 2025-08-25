import { motion } from 'framer-motion';
import { Code, Palette, TrendingUp, Users } from 'lucide-react';

const About = () => {
  const skills = [
    { icon: Code, name: 'Full-Stack Development', description: 'React, Laravel, Node.js' },
    { icon: Palette, name: 'Design & Branding', description: 'UI/UX, Logo Design' },
    { icon: TrendingUp, name: 'Digital Marketing', description: 'SEO, Ads, Analytics' },
    { icon: Users, name: 'Team Leadership', description: 'Project Management' },
  ];

  const timeline = [
    { year: '2023', title: 'Started Freelancing', description: 'Began web development journey in Eldoret' },
    { year: '2024', title: 'First Major Projects', description: 'Built Veloprome and Beeyond Nature' },
    { year: '2024', title: 'M&J Digital Founded', description: 'Officially launched the agency' },
    { year: '2025', title: 'Expanding Services', description: 'Adding e-commerce and branding solutions' },
  ];

  return (
    <section id="about" className="section-padding bg-agency-gray-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <span className="text-sm font-semibold text-agency-gray-600 uppercase tracking-wide">
                About the Founder
              </span>
              <h2 className="text-4xl md:text-5xl font-black mt-2 mb-6">
                Meet Joe
              </h2>
              <p className="text-lg text-agency-gray-600 leading-relaxed mb-6">
                A passionate full-stack developer and digital strategist with 1.5 years 
                of experience helping brands transform their digital presence. Based in Eldoret, Kenya, 
                I've had the privilege of working with clients across Africa and beyond.
              </p>
              <p className="text-lg text-agency-gray-600 leading-relaxed">
                My mission is simple: to bridge the gap between innovative technology and 
                business growth, creating digital solutions that not only look stunning but 
                drive real, measurable results.
              </p>
            </div>

            {/* Contact Info */}
            <div className="bg-white p-6 rounded-lg shadow-soft">
              <h3 className="font-semibold mb-4">Let's Connect</h3>
              <div className="space-y-2">
                <p className="text-agency-gray-600">
                  📧 iamwangi247@gmail.com
                </p>
                <p className="text-agency-gray-600">
                  📱 +254 715404194
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Profile Image */}
            <div className="relative mb-8">
              <div className="w-80 h-80 mx-auto rounded-2xl overflow-hidden shadow-medium">
                 <img 
                  src="/images/joe-profile.jpg" 
                  alt="Joe - Founder of M&J Digital" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-black rounded-full flex items-center justify-center text-white font-bold text-xs">
                1.5 Years
              </div>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white p-4 rounded-lg shadow-soft hover:shadow-medium transition-shadow duration-300"
                >
                  <skill.icon className="w-8 h-8 mb-3 text-black" />
                  <h4 className="font-semibold text-sm mb-1">{skill.name}</h4>
                  <p className="text-xs text-agency-gray-600">{skill.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-3xl font-black text-center mb-12">Journey Timeline</h3>
          <div className="grid md:grid-cols-4 gap-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                viewport={{ once: true }}
                className="text-center relative"
              >
                <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm mx-auto mb-4">
                  {item.year}
                </div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-agency-gray-600">{item.description}</p>
                
                {index < timeline.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-agency-gray-200 transform translate-x-8" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;