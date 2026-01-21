import { useState } from 'react';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
  const allServices = [
    {
      id: 1,
      image: "/src/assets/1.jpg",
      title: "Robotic Surgery",
      category: "Surgical Excellence",
      description: "Advanced robotic-assisted surgical procedures with enhanced precision, minimal invasion, and faster recovery. Our da Vinci surgical system allows surgeons to perform complex operations through tiny incisions.",
      features: [
        "Minimally invasive incisions",
        "3D high-definition visualization",
        "Enhanced surgical precision",
        "Reduced blood loss and pain",
        "Faster recovery times"
      ],
      duration: "2-6 hours",
      successRate: "99.8% success rate",
      insurance: true,
      availability: "Within 2 weeks",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    },
    {
      id: 2,
      image: "/src/assets/2.jpg",
      title: "AI Diagnostics",
      category: "Advanced Technology",
      description: "Artificial intelligence-powered diagnostic systems for early detection and accurate analysis of medical conditions. Our AI algorithms analyze medical images, patient data, and genetic information.",
      features: [
        "Early disease detection",
        "98.5% diagnostic accuracy",
        "24/7 continuous monitoring",
        "Predictive health analytics",
        "Personalized risk assessment"
      ],
      duration: "30-90 minutes",
      successRate: "98.5% accuracy",
      insurance: true,
      availability: "Immediate",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    },
    {
      id: 3,
      image: "/src/assets/3.jpg",
      title: "Telemedicine",
      category: "Remote Care",
      description: "Comprehensive virtual healthcare services including remote consultations, digital prescriptions, and continuous health monitoring from the comfort of your home.",
      features: [
        "Video consultations with specialists",
        "Digital prescription delivery",
        "Remote vital signs monitoring",
        "24/7 emergency telehealth",
        "Secure medical data storage"
      ],
      duration: "15-45 minutes",
      successRate: "96% patient satisfaction",
      insurance: true,
      availability: "Same day",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    },
    {
      id: 4,
      image: "/src/assets/1.jpg",
      title: "Robotic Rehabilitation",
      category: "Physical Therapy",
      description: "Advanced robotic systems for physical therapy and rehabilitation, helping patients recover mobility and function after injuries or surgeries.",
      features: [
        "Gait training robots",
        "Upper limb rehabilitation",
        "Balance and coordination",
        "Progress tracking analytics",
        "Personalized therapy plans"
      ],
      duration: "45-90 minutes",
      successRate: "85% improvement rate",
      insurance: true,
      availability: "Within 1 week",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    },
    {
      id: 5,
      image: "/src/assets/2.jpg",
      title: "Precision Medicine",
      category: "Personalized Care",
      description: "Personalized treatment plans based on genetic, environmental, and lifestyle factors using advanced genomic analysis and AI algorithms.",
      features: [
        "Genetic testing and analysis",
        "Personalized treatment plans",
        "Pharmacogenomics",
        "Lifestyle integration",
        "Continuous plan optimization"
      ],
      duration: "1-2 hours",
      successRate: "92% efficacy",
      insurance: false,
      availability: "3-4 weeks",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    },
    {
      id: 6,
      image: "/src/assets/3.jpg",
      title: "Digital Health Monitoring",
      category: "Continuous Care",
      description: "Continuous health monitoring using wearable devices and IoT sensors with real-time data analysis and alert systems.",
      features: [
        "Real-time vital monitoring",
        "Automatic emergency alerts",
        "Medication adherence tracking",
        "Sleep pattern analysis",
        "Activity level monitoring"
      ],
      duration: "Continuous",
      successRate: "99% reliability",
      insurance: true,
      availability: "Immediate setup",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    }
  ];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your enquiry. This is a frontend demonstration. No actual enquiry will be sent.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  const insuranceProviders = [
    "Blue Cross Blue Shield",
    "UnitedHealthcare",
    "Aetna",
    "Cigna",
    "Humana",
    "Kaiser Permanente"
  ];

  return (
    <div className="pt-8 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#00072d] via-blue-900 to-blue-800 text-white py-20 rounded-b-3xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8">
            Advanced Healthcare Services
          </h1>
          <p className="text-2xl text-blue-100 max-w-3xl mx-auto">
            Discover our range of technologically advanced medical services designed for precision, comfort, and optimal outcomes.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#00072d] mb-6">
              Our <span className="text-blue-600">Medical Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each service combines cutting-edge technology with expert medical care for superior results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {allServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Billing & Insurance Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-blue-100/50">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Pricing Information */}
              <div className="p-10 lg:p-14 bg-gradient-to-br from-[#00072d] to-blue-900 text-white">
                <h2 className="text-3xl font-bold mb-8">Billing & Insurance</h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-blue-200 mb-4">Pricing Transparency</h3>
                    <p className="text-blue-100 leading-relaxed">
                      We believe in transparent pricing. All costs are discussed upfront during your consultation.
                      Most procedures range from $2,500 to $25,000 depending on complexity.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-blue-200 mb-4">Insurance Coverage</h3>
                    <p className="text-blue-100 mb-6">
                      We accept most major insurance providers. Coverage varies by plan and procedure.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {insuranceProviders.map((provider, index) => (
                        <span key={index} className="px-4 py-2 bg-blue-900/50 text-blue-100 text-sm font-medium rounded-full border border-blue-700/50">
                          {provider}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-blue-200 mb-4">Payment Options</h3>
                    <ul className="space-y-4 text-blue-100">
                      {["Health Insurance", "Payment Plans (0% interest)", "Major Credit Cards", "HSA/FSA Accounts"].map((option, index) => (
                        <li key={index} className="flex items-center">
                          <svg className="w-6 h-6 text-blue-300 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {option}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Service Enquiry Form */}
              <div className="p-10 lg:p-14">
                <h2 className="text-3xl font-bold text-[#00072d] mb-4">Service Enquiry</h2>
                <p className="text-gray-600 mb-10 text-lg">Get more information about our services</p>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        required
                        placeholder="John Smith"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        required
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        required
                        placeholder="(123) 456-7890"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Service Interested In
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      >
                        <option value="">Select a service</option>
                        {allServices.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="5"
                      className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      required
                      placeholder="Please provide details about your enquiry..."
                    ></textarea>
                  </div>

                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      id="consent"
                      className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
                      required
                    />
                    <label htmlFor="consent" className="ml-3 block text-sm text-gray-700">
                      I consent to receiving information about services and agree to the privacy policy.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-5 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold rounded-xl hover:from-blue-700 hover:to-blue-600 transition-all duration-300 shadow-xl hover:shadow-2xl text-lg"
                  >
                    Submit Enquiry
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    This is a frontend demonstration. No actual enquiry will be sent.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-[#00072d] mb-16">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            {[
              {
                question: "Are robotic procedures covered by insurance?",
                answer: "Most robotic surgical procedures are covered by major insurance providers. Coverage varies by plan and specific procedure. Our billing department will verify your coverage before treatment."
              },
              {
                question: "How long is the recovery time for robotic surgery?",
                answer: "Recovery times vary by procedure but are typically 40-60% faster than traditional surgery due to smaller incisions and less tissue trauma."
              },
              {
                question: "Do you offer payment plans?",
                answer: "Yes, we offer interest-free payment plans for up to 24 months. Our financial counselors can help you find an affordable payment option."
              },
              {
                question: "How accurate is AI diagnosis?",
                answer: "Our AI diagnostic systems achieve 98.5% accuracy, which complements and enhances our specialists' expertise for comprehensive assessment."
              }
            ].map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-8">
                  <h3 className="text-xl font-semibold text-[#00072d] mb-4">{faq.question}</h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;