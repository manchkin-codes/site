import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Button } from "@/components/UI/button";

const Blog = () => {
  const [expandedPost, setExpandedPost] = useState<number | null>(null);
  const posts = [
    {
      id: 1,
      title: 'Local Business Branding: Making Your Mark in Kenya',
      excerpt: 'Discover how effective branding can help your local business stand out in the competitive Kenyan market.',
      fullContent: 'In today\'s competitive business landscape, local businesses in Kenya face unique challenges and opportunities. Effective branding goes beyond just a logo or color scheme – it\'s about creating a distinctive identity that resonates with your target audience and sets you apart from competitors.\n\nKey elements of successful local business branding include:\n\n1. Understanding Your Local Market: Research your community\'s needs, preferences, and cultural nuances. What works in Nairobi might not work in Mombasa or Eldoret.\n\n2. Authentic Storytelling: Share your business\'s origin story, values, and mission. Kenyan consumers appreciate authenticity and businesses that understand their local context.\n\n3. Visual Identity: Create a memorable logo, choose appropriate colors, and maintain consistency across all touchpoints.\n\n4. Local Partnerships: Collaborate with other local businesses and participate in community events to build brand awareness.\n\n5. Digital Presence: In an increasingly connected Kenya, having a strong online presence is crucial for reaching customers.',
      category: 'Branding',
      date: '2024-12-15',
      readTime: '5 min read',
      image: 'https://tse4.mm.bing.net/th/id/OIP.jxhqBWXpC65tKYSNYIMPbAHaD3?rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
      id: 2,
      title: 'The Power of Brand Identity in Digital Marketing',
      excerpt: 'How strong branding can transform your business and create lasting customer relationships.',
      fullContent: 'Brand identity is the foundation of successful digital marketing. It\'s not just about visual elements – it\'s about creating a cohesive experience that speaks to your audience\'s emotions and values.\n\nThe Power of Brand Identity includes:\n\n1. Recognition: A strong brand identity makes your business instantly recognizable across all digital platforms.\n\n2. Trust Building: Consistent branding builds credibility and trust with potential customers.\n\n3. Emotional Connection: Great brands connect with customers on an emotional level, creating loyalty that goes beyond price considerations.\n\n4. Differentiation: In crowded markets, strong brand identity helps you stand out from competitors.\n\n5. Premium Positioning: Well-branded businesses can often command higher prices for their products or services.\n\nDigital marketing amplifies these benefits by allowing you to reach your audience across multiple touchpoints – from social media to email marketing to your website.',
      category: 'Branding',
      date: '2024-12-10',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'Building E-commerce Solutions for African Markets',
      excerpt: 'A comprehensive guide to creating online stores that work for African businesses and customers.',
      fullContent: 'E-commerce is rapidly growing across Africa, with Kenya leading the way in digital innovation. Building successful online stores for African markets requires understanding local payment preferences, logistics challenges, and consumer behavior.\n\nKey considerations for African e-commerce:\n\n1. Payment Integration: Support for M-Pesa, mobile money, and other local payment methods is crucial.\n\n2. Mobile-First Design: With high mobile penetration, your e-commerce site must work seamlessly on mobile devices.\n\n3. Logistics Solutions: Partner with reliable delivery services and consider local pickup points.\n\n4. Local Language Support: Offer content in local languages where appropriate.\n\n5. Trust Indicators: Display security badges, customer reviews, and clear return policies to build trust.\n\n6. Performance Optimization: Ensure fast loading times even on slower internet connections.\n\nSuccessful e-commerce in Africa also means understanding cultural preferences and building relationships with customers through excellent customer service.',
      category: 'E-commerce',
      date: '2024-12-05',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop'
    }
  ];

  return (
    <section id="blog" className="section-padding bg-white">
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
            Latest Insights
          </span>
          <h2 className="text-4xl md:text-6xl font-black mt-2 mb-6">
            Blog & <span className="gradient-text">Resources</span>
          </h2>
          <p className="text-xl text-agency-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest trends in web development, digital marketing, 
            and business growth strategies.
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-500 transform hover:-translate-y-2">
                {/* Featured Image */}
                <div className="relative overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-black text-white text-xs rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-agency-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-3 group-hover:text-black transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <div className="text-agency-gray-600 mb-4 text-sm leading-relaxed">
                    {expandedPost === post.id ? (
                      <div className="space-y-3">
                        <p>{post.fullContent}</p>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedPost(null);
                          }}
                          className="text-black font-semibold text-sm hover:underline"
                        >
                          Show Less
                        </button>
                      </div>
                    ) : (
                      <>
                        <p className="line-clamp-3">{post.excerpt}</p>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedPost(post.id);
                          }}
                          className="flex items-center text-black font-semibold text-sm group-hover:gap-2 transition-all mt-2 w-full md:w-auto"
                        >
                          <span>Read More</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button 
            className="agency-button-primary"
            onClick={() => document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View All Posts
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;