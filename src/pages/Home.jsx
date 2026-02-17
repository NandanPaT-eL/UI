import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';

// Import images
const RobotSurgeryImg = '/images/1.jpg';
const AIDiagnosticsImg = '/images/2.jpg';
const TelemedicineImg = '/images/3.jpg';

const Home = () => {
  // Services data for preview
  const services = [
    {
      id: 1,
      image: RobotSurgeryImg,
      title: "Robotic Surgery",
      category: "Surgical Excellence",
      description: "Minimally invasive procedures with robotic precision for faster recovery and minimal scarring.",
      features: ["Enhanced Precision", "Reduced Pain", "Quicker Recovery", "3D Visualization"],
      duration: "2-4 hours",
      successRate: "99.8% success rate",
      insurance: true,
      availability: "Within 2 weeks",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        </svg>
      )
    },
    {
      id: 2,
      image: AIDiagnosticsImg,
      title: "AI Diagnostics",
      category: "Advanced Technology",
      description: "Advanced artificial intelligence systems for accurate and early disease detection and diagnosis.",
      features: ["Early Detection", "98% Accuracy", "24/7 Monitoring", "Predictive Analysis"],
      duration: "30-60 min",
      successRate: "98.5% accuracy",
      insurance: true,
      availability: "Immediate",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      id: 3,
      image: TelemedicineImg,
      title: "Telemedicine",
      category: "Remote Care",
      description: "Virtual consultations and remote monitoring for convenient access to healthcare professionals.",
      features: ["Remote Consultations", "Digital Prescriptions", "Health Monitoring", "24/7 Access"],
      duration: "20-40 min",
      successRate: "96% patient satisfaction",
      insurance: true,
      availability: "Same day",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  const benefits = [
    {
      title: "99.8% Accuracy",
      description: "Robotic systems provide unprecedented surgical precision",
      icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    },
    {
      title: "24/7 Monitoring",
      description: "AI-powered continuous health monitoring and alerts",
      icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    },
    {
      title: "Faster Recovery",
      description: "Minimally invasive procedures reduce hospital stays by 60%",
      icon: "M13 10V3L4 14h7v7l9-11h-7z"
    },
    {
      title: "Expert Team",
      description: "Board-certified surgeons and robotic specialists",
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#00072d] via-blue-900 to-blue-800 text-white py-24 md:py-40">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/30 via-transparent to-transparent"></div>
          <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-blue-400/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center px-5 py-2.5 rounded-full bg-blue-900/40 border border-blue-700/50 mb-8 backdrop-blur-sm">
                <span className="w-2.5 h-2.5 bg-blue-400 rounded-full mr-3 animate-pulse"></span>
                <span className="text-blue-200 text-sm font-semibold tracking-wide">Advanced Robotic Healthcare</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
                Advanced Healthcare
                <span className="block text-blue-300 mt-3">with Robotic Precision</span>
              </h1>
              
              <p className="text-xl text-blue-100 mb-10 max-w-2xl leading-relaxed">
                Experience the future of medicine with cutting-edge robotic technology, 
                AI-powered diagnostics, and world-class medical expertise for unparalleled patient care.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <Link
                  to="/appointment"
                  className="px-10 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold rounded-xl hover:from-blue-700 hover:to-blue-600 transition-all duration-300 shadow-2xl hover:shadow-3xl text-lg flex items-center justify-center group"
                >
                  Book Appointment
                  <svg className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </Link>
                
                <Link
                  to="/contact"
                  className="px-10 py-4 bg-transparent border-2 border-white/40 text-white font-bold rounded-xl hover:bg-white/10 transition-all duration-300 text-lg flex items-center justify-center group"
                >
                  Enquire Now
                  <svg className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </Link>
              </div>
            </div>
            
            {/* Hero Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-700">
                <img 
                  src={RobotSurgeryImg} 
                  alt="Robotic Surgery" 
                  className="w-full h-96 md:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00072d]/80 via-transparent to-transparent"></div>
              </div>
              
              {/* Stats Overlay */}
              <div className="absolute -bottom-8 left-8 bg-white rounded-2xl shadow-2xl p-6 max-w-xs border border-blue-100">
                <div className="flex items-center space-x-5">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#00072d]">5,000+</div>
                    <div className="text-gray-600 font-medium">Successful Procedures</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-[#00072d] mb-6">
              Why Choose <span className="text-blue-600">MedTechCare</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Combining cutting-edge technology with compassionate care for optimal health outcomes
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="bg-white p-10 rounded-2xl shadow-xl hover:shadow-3xl transition-all duration-500 border border-blue-100/50 group hover:-translate-y-2"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#00072d] to-blue-900 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={benefit.icon} />
                  </svg>
                </div>
                
                <h3 className="text-2xl font-bold text-[#00072d] mb-4">{benefit.title}</h3>
                <p className="text-gray-700 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-[#00072d] mb-6">
                Our <span className="text-blue-600">Advanced Services</span>
              </h2>
              <p className="text-xl text-gray-600">
                Explore our range of technologically advanced healthcare services designed for precision, comfort, and optimal outcomes.
              </p>
            </div>
            
            <Link
              to="/services"
              className="mt-10 lg:mt-0 px-8 py-4 bg-gradient-to-r from-[#00072d] to-blue-900 text-white font-bold rounded-xl hover:from-blue-900 hover:to-[#00072d] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center group"
            >
              View All Services
              <svg className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-gradient-to-r from-[#00072d] via-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-10">
                Revolutionizing Healthcare Through Innovation
              </h2>
              
              <p className="text-xl text-blue-100 mb-10 leading-relaxed">
                At MedTechCare, we believe in harnessing the power of technology to transform 
                healthcare delivery. Our mission is to provide precise, efficient, and accessible 
                medical care through state-of-the-art robotic systems and artificial intelligence.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-blue-100 text-lg">Board-certified surgeons with robotic system expertise</p>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-blue-100 text-lg">FDA-approved robotic surgical systems</p>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                    <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-blue-100 text-lg">Continuous 24/7 patient monitoring and support</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20">
                <div className="text-center mb-10">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl mb-6 shadow-xl">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold">Ready for Better Healthcare?</h3>
                </div>
                
                <div className="space-y-5">
                  <Link
                    to="/appointment"
                    className="block w-full text-center py-5 bg-white text-[#00072d] font-bold rounded-xl hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
                  >
                    Schedule Consultation
                  </Link>
                  
                  <Link
                    to="/contact"
                    className="block w-full text-center py-5 bg-transparent border-2 border-white/40 text-white font-bold rounded-xl hover:bg-white/10 transition-all duration-300 text-lg"
                  >
                    Emergency Contact
                  </Link>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-8 -right-8 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;