import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    consent: false
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactSubjects = [
    "General Inquiry",
    "Appointment Scheduling",
    "Billing Question",
    "Technical Support",
    "Emergency Contact",
    "Feedback/Suggestion"
  ];

  const contactInfo = [
    {
      title: "Main Office",
      address: "123 Healthcare Avenue, Medical District, City, State 12345",
      phone: "(123) 456-7890",
      email: "info@medtechcare.com",
      hours: "Mon-Fri: 8:00 AM - 8:00 PM"
    },
    {
      title: "Emergency Department",
      phone: "(123) 456-EMER (3637)",
      hours: "24/7 Emergency Services",
      note: "For life-threatening emergencies, call 911 immediately"
    },
    {
      title: "Billing & Insurance",
      phone: "(123) 456-BILL (2455)",
      email: "billing@medtechcare.com",
      hours: "Mon-Fri: 9:00 AM - 5:00 PM"
    }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      consent: false
    });
  };

  const emergencyContact = () => {
    alert("🚨 This is a frontend demonstration. In a real emergency, please call 911 or visit your nearest emergency department.");
  };

  return (
    <div className="pt-8 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#00072d] via-blue-900 to-blue-800 text-white py-20 rounded-b-3xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8">
            Contact MedTechCare
          </h1>
          <p className="text-2xl text-blue-100 max-w-3xl mx-auto">
            Reach out to our team for inquiries, appointments, or emergency assistance. We're here to help.
          </p>
        </div>
      </section>

      {/* Emergency Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-gradient-to-r from-red-600 to-red-500 rounded-3xl shadow-2xl p-8 md:p-10 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-6 md:mb-0">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Emergency Contact</h3>
                <p className="text-red-100 text-lg">For immediate medical assistance</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-5">
              <button
                onClick={emergencyContact}
                className="px-8 py-4 bg-white text-red-600 font-bold rounded-xl hover:bg-red-50 transition-colors flex items-center justify-center text-lg"
              >
                <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Emergency Hotline: (123) 456-EMER
              </button>
              <button
                onClick={() => window.open('https://maps.google.com', '_blank')}
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center text-lg"
              >
                <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Find Nearest ER
              </button>
            </div>
          </div>
          <p className="text-center mt-6 text-red-100">
            ⚠️ This is a frontend demonstration. In real emergencies, call 911 immediately.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-bold text-[#00072d] mb-10">Contact Information</h2>
              
              <div className="space-y-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="bg-white rounded-2xl p-8 shadow-xl border border-blue-100/50">
                    <h3 className="text-xl font-bold text-[#00072d] mb-6">{info.title}</h3>
                    
                    <div className="space-y-5">
                      {info.address && (
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                          </div>
                          <span className="text-gray-700">{info.address}</span>
                        </div>
                      )}
                      
                      {info.phone && (
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                          </div>
                          <span className="text-gray-700 font-semibold text-lg">{info.phone}</span>
                        </div>
                      )}
                      
                      {info.email && (
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <span className="text-gray-700">{info.email}</span>
                        </div>
                      )}
                      
                      {info.hours && (
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-gray-700 font-medium">{info.hours}</span>
                        </div>
                      )}
                      
                      {info.note && (
                        <div className="mt-5 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                          <p className="text-yellow-800 font-medium">{info.note}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Section */}
              <div className="mt-10 bg-white rounded-2xl shadow-xl overflow-hidden border border-blue-100/50">
                <div className="p-8">
                  <h3 className="text-xl font-bold text-[#00072d] mb-6">Our Location</h3>
                  <div className="bg-gradient-to-br from-blue-50 to-gray-100 h-72 rounded-xl flex flex-col items-center justify-center relative overflow-hidden">
                    <svg className="w-20 h-20 text-blue-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                    <p className="text-gray-600 text-center px-4 text-lg">Interactive map placeholder</p>
                    <p className="text-gray-500 text-sm mt-2">In a real implementation, embed Google Maps here</p>
                  </div>
                  <div className="mt-6">
                    <button
                      onClick={() => window.open('https://maps.google.com', '_blank')}
                      className="w-full py-4 bg-gradient-to-r from-[#00072d] to-blue-900 text-white font-bold rounded-xl hover:from-blue-900 hover:to-[#00072d] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center text-lg"
                    >
                      <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                      </svg>
                      Get Directions
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-2xl p-10 border border-blue-100/50">
                <h2 className="text-3xl font-bold text-[#00072d] mb-4">Send Us a Message</h2>
                <p className="text-gray-600 text-lg mb-10">We'll respond to your inquiry within 24 hours</p>
                
                {isSubmitted && (
                  <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-2xl">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-bold text-green-800 text-lg">Thank you for your message!</p>
                        <p className="text-green-700">This is a frontend demonstration. No actual message was sent.</p>
                      </div>
                    </div>
                  </div>
                )}
                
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
                        className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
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
                        className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                        required
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                        placeholder="(123) 456-7890"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Subject *
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                        required
                      >
                        <option value="">Select a subject</option>
                        {contactSubjects.map((subject, index) => (
                          <option key={index} value={subject}>
                            {subject}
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
                      rows="6"
                      className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                      required
                      placeholder="Please provide details about your inquiry..."
                    ></textarea>
                  </div>

                  <div className="space-y-5">
                    <div className="flex items-start">
                      <input
                        type="checkbox"
                        id="consent"
                        name="consent"
                        checked={formData.consent}
                        onChange={handleInputChange}
                        className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
                        required
                      />
                      <label htmlFor="consent" className="ml-3 block text-gray-700">
                        I consent to MedTechCare collecting and storing my data from this form for the purpose of responding to my inquiry. *
                      </label>
                    </div>

                    <div className="flex items-start">
                      <input
                        type="checkbox"
                        id="newsletter"
                        className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
                      />
                      <label htmlFor="newsletter" className="ml-3 block text-gray-700">
                        I'd like to receive updates about new services and healthcare information.
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-5 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold rounded-xl hover:from-blue-700 hover:to-blue-600 transition-all duration-300 shadow-xl hover:shadow-2xl text-lg"
                  >
                    Send Message
                  </button>

                  <p className="text-gray-500 text-center">
                    This is a frontend demonstration. No actual message will be sent.
                  </p>
                </form>
              </div>

              {/* Response Time Info */}
              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gradient-to-b from-blue-50 to-white rounded-2xl p-8 text-center border border-blue-100 shadow-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-[#00072d] text-lg mb-3">Response Time</h4>
                  <p className="text-gray-700">Within 24 hours for non-emergency inquiries</p>
                </div>

                <div className="bg-gradient-to-b from-blue-50 to-white rounded-2xl p-8 text-center border border-blue-100 shadow-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-[#00072d] text-lg mb-3">Phone Support</h4>
                  <p className="text-gray-700">Mon-Fri: 8AM-8PM, Sat: 9AM-6PM, Sun: 10AM-4PM</p>
                </div>

                <div className="bg-gradient-to-b from-blue-50 to-white rounded-2xl p-8 text-center border border-blue-100 shadow-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-[#00072d] text-lg mb-3">Live Chat</h4>
                  <p className="text-gray-700">Available during business hours for quick questions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;