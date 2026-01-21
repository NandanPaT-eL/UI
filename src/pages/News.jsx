import { useState } from 'react';

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const newsCategories = [
    { id: 'all', name: 'All News' },
    { id: 'robotics', name: 'Robotic Surgery' },
    { id: 'ai', name: 'AI & Diagnostics' },
    { id: 'research', name: 'Medical Research' },
    { id: 'telemedicine', name: 'Telehealth' },
    { id: 'technology', name: 'Healthcare Tech' }
  ];

  const newsArticles = [
    {
      id: 1,
      title: "Revolution in Robotic Cardiac Surgery: New Breakthrough Procedure",
      category: "robotics",
      date: "2024-03-15",
      readTime: "5 min read",
      image: "/src/assets/1.jpg",
      excerpt: "MedTechCare surgeons successfully perform world's first fully robotic triple bypass surgery with 60% faster recovery time.",
      featured: true,
      tags: ["Cardiac Surgery", "Innovation", "Robotics"]
    },
    {
      id: 2,
      title: "AI System Achieves 99% Accuracy in Early Cancer Detection",
      category: "ai",
      date: "2024-03-10",
      readTime: "4 min read",
      image: "/src/assets/2.jpg",
      excerpt: "Our new AI diagnostic platform identifies early-stage cancer with unprecedented accuracy, revolutionizing preventive care.",
      featured: true,
      tags: ["AI Diagnostics", "Cancer", "Prevention"]
    },
    {
      id: 3,
      title: "Telemedicine Platform Now Handles 80% of Routine Consultations",
      category: "telemedicine",
      date: "2024-03-05",
      readTime: "3 min read",
      image: "/src/assets/3.jpg",
      excerpt: "Virtual healthcare adoption reaches new heights with improved patient satisfaction and accessibility metrics.",
      featured: false,
      tags: ["Telehealth", "Digital Health", "Accessibility"]
    },
    {
      id: 4,
      title: "New Robotic Rehabilitation System Speeds Stroke Recovery",
      category: "robotics",
      date: "2024-02-28",
      readTime: "6 min read",
      image: "/src/assets/1.jpg",
      excerpt: "Innovative robotic therapy system shows 45% improvement in motor function recovery for stroke patients.",
      featured: false,
      tags: ["Rehabilitation", "Neurology", "Robotics"]
    },
    {
      id: 5,
      title: "Precision Medicine: Genetic Analysis Now Guides 70% of Treatments",
      category: "research",
      date: "2024-02-20",
      readTime: "5 min read",
      image: "/src/assets/2.jpg",
      excerpt: "Personalized treatment plans based on genetic profiling show significantly improved outcomes across specialties.",
      featured: false,
      tags: ["Genomics", "Personalized Medicine", "Research"]
    },
    {
      id: 6,
      title: "IoT Wearables Enable Real-Time Chronic Disease Monitoring",
      category: "technology",
      date: "2024-02-15",
      readTime: "4 min read",
      image: "/src/assets/3.jpg",
      excerpt: "Connected health devices provide continuous monitoring and early warning for chronic conditions.",
      featured: false,
      tags: ["IoT", "Monitoring", "Chronic Care"]
    },
    {
      id: 7,
      title: "Robotic-Assisted Spine Surgery Reduces Complications by 75%",
      category: "robotics",
      date: "2024-02-10",
      readTime: "5 min read",
      image: "/src/assets/1.jpg",
      excerpt: "Advanced robotic guidance systems transform complex spinal procedures with enhanced precision.",
      featured: false,
      tags: ["Neurosurgery", "Robotics", "Spine"]
    },
    {
      id: 8,
      title: "AI Predicts Patient Outcomes with 95% Accuracy",
      category: "ai",
      date: "2024-02-05",
      readTime: "4 min read",
      image: "/src/assets/2.jpg",
      excerpt: "Machine learning algorithms now accurately predict treatment outcomes and recovery trajectories.",
      featured: false,
      tags: ["Predictive Analytics", "AI", "Outcomes"]
    }
  ];

  const filteredArticles = selectedCategory === 'all' 
    ? newsArticles 
    : newsArticles.filter(article => article.category === selectedCategory);

  const featuredArticles = newsArticles.filter(article => article.featured);
  const latestArticles = newsArticles.slice(0, 3);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const NewsCard = ({ article, size = 'regular' }) => {
    const isLarge = size === 'large';
    
    return (
      <div className={`bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 border border-blue-100/50 ${
        isLarge ? 'md:col-span-2' : ''
      }`}>
        <div className={`relative ${isLarge ? 'h-80' : 'h-64'} overflow-hidden`}>
          <img 
            src={article.image} 
            alt={article.title} 
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#00072d]/90 via-transparent to-transparent"></div>
          
          <div className="absolute top-6 left-6">
            <span className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-bold rounded-full shadow-lg">
              {newsCategories.find(cat => cat.id === article.category)?.name}
            </span>
          </div>
          
          <div className="absolute top-6 right-6">
            <span className="px-4 py-2 bg-white/95 text-gray-800 text-sm font-semibold rounded-xl shadow-lg">
              {formatDate(article.date)}
            </span>
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-center text-gray-600 mb-4">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {article.readTime}
          </div>
          
          <h3 className={`font-bold text-[#00072d] mb-4 ${isLarge ? 'text-3xl' : 'text-2xl'}`}>
            {article.title}
          </h3>
          
          <p className="text-gray-700 mb-6 text-lg">
            {article.excerpt}
          </p>
          
          <div className="flex flex-wrap gap-3 mb-6">
            {article.tags.map((tag, index) => (
              <span key={index} className="px-4 py-2 bg-blue-50 text-blue-800 text-sm font-medium rounded-full">
                {tag}
              </span>
            ))}
          </div>
          
          <button className="text-blue-600 font-bold flex items-center hover:text-blue-700 transition-colors group">
            Read Full Article
            <svg className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="pt-8 pb-20">
      <section className="bg-gradient-to-r from-[#00072d] via-blue-900 to-blue-800 text-white py-20 rounded-b-3xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-8">
              Healthcare News & Updates
            </h1>
            <p className="text-2xl text-blue-100 max-w-3xl mx-auto">
              Stay informed about the latest advancements in robotic surgery, AI diagnostics, and medical technology.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#00072d] mb-12 text-center">
            Featured <span className="text-blue-600">Articles</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
            {featuredArticles.map((article) => (
              <NewsCard key={article.id} article={article} size="large" />
            ))}
          </div>

          <div className="mb-16">
            <h3 className="text-2xl font-bold text-[#00072d] mb-8">Browse by Category</h3>
            <div className="flex flex-wrap gap-4">
              {newsCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-7 py-3 rounded-xl font-bold transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-[#00072d] to-blue-900 text-white'
                      : 'bg-white text-[#00072d] border-2 border-gray-300 hover:bg-blue-50'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
                <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#00072d] mb-4">No articles found</h3>
              <p className="text-gray-600 text-lg">Try selecting a different category</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
            <div className="lg:col-span-2">
              <h2 className="text-4xl font-bold text-[#00072d] mb-12">Latest Medical Breakthroughs</h2>
              
              <div className="space-y-10">
                {latestArticles.map((article) => (
                  <div key={article.id} className="flex flex-col sm:flex-row gap-8 group">
                    <div className="sm:w-56 flex-shrink-0">
                      <div className="relative h-48 rounded-2xl overflow-hidden">
                        <img 
                          src={article.image} 
                          alt={article.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#00072d]/40 to-transparent"></div>
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center text-gray-600 mb-4">
                        <span className="px-4 py-2 bg-blue-50 text-blue-800 text-sm font-bold rounded-full mr-4">
                          {newsCategories.find(cat => cat.id === article.category)?.name}
                        </span>
                        <span className="font-medium">{formatDate(article.date)}</span>
                        <span className="mx-3">•</span>
                        <span>{article.readTime}</span>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-[#00072d] mb-4 group-hover:text-blue-600 transition-colors">
                        {article.title}
                      </h3>
                      
                      <p className="text-gray-700 text-lg mb-6">
                        {article.excerpt}
                      </p>
                      
                      <button className="text-blue-600 font-bold flex items-center hover:text-blue-700 transition-colors group">
                        Continue Reading
                        <svg className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-10">
              <div className="bg-gradient-to-br from-[#00072d] to-blue-900 rounded-3xl p-10 text-white shadow-2xl">
                <h3 className="text-2xl font-bold mb-6">Subscribe to Updates</h3>
                <p className="text-blue-100 text-lg mb-8">
                  Get the latest healthcare news and research directly in your inbox.
                </p>
                
                <div className="space-y-5">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-6 py-4 rounded-xl bg-white/10 border border-white/30 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg"
                  />
                  <button className="w-full py-5 bg-white text-[#00072d] font-bold rounded-xl hover:bg-blue-50 transition-colors text-lg">
                    Subscribe
                  </button>
                </div>
                
                <p className="text-blue-200 mt-6">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100/50">
                <h3 className="text-xl font-bold text-[#00072d] mb-6">Popular Topics</h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Robotic Surgery",
                    "AI Diagnostics",
                    "Telemedicine",
                    "Medical Research",
                    "Patient Care",
                    "Technology",
                    "Innovation",
                    "Healthcare Policy"
                  ].map((tag, index) => (
                    <button
                      key={index}
                      className="px-4 py-2 bg-blue-50 text-blue-800 font-medium rounded-full hover:bg-blue-100 transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100/50">
                <h3 className="text-xl font-bold text-[#00072d] mb-6">Upcoming Events</h3>
                <div className="space-y-6">
                  {[
                    { date: "Mar 25, 2024", title: "Robotic Surgery Symposium", type: "Conference" },
                    { date: "Apr 12, 2024", title: "AI in Healthcare Workshop", type: "Workshop" },
                    { date: "May 5, 2024", title: "Telemedicine Innovations", type: "Webinar" }
                  ].map((event, index) => (
                    <div key={index} className="flex items-start pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                      <div className="bg-gradient-to-b from-blue-50 to-white rounded-xl p-4 text-center mr-5 flex-shrink-0">
                        <div className="text-blue-600 font-bold text-sm">MAR</div>
                        <div className="text-[#00072d] font-bold text-2xl">25</div>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#00072d] text-lg">{event.title}</h4>
                        <p className="text-gray-600 mt-2">{event.type} • Virtual Event</p>
                        <button className="text-blue-600 font-bold mt-3 hover:text-blue-700">
                          Register Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[#00072d] to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">Research Impact & Statistics</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {[
              { value: "50+", label: "Research Papers Published" },
              { value: "95%", label: "Patient Satisfaction Rate" },
              { value: "2,000+", label: "Robotic Procedures Completed" },
              { value: "98.5%", label: "Diagnostic Accuracy Rate" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-blue-300 mb-4">{stat.value}</div>
                <div className="text-blue-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button className="px-10 py-5 bg-white text-[#00072d] font-bold rounded-xl hover:bg-blue-50 transition-colors text-lg shadow-xl">
              View Research Publications
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;