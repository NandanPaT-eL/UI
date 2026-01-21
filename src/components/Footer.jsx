import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#00072d] text-white pt-14 pb-10 border-t border-blue-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-xl">
                <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center">
                  <div className="w-5 h-5 bg-[#00072d] rounded-full"></div>
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">MedTech<span className="text-blue-400">Care</span></h2>
                <p className="text-sm text-blue-300 font-medium">Precision Robotic Medicine</p>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              Leading the future of healthcare with cutting-edge robotic surgery and AI-powered diagnostics for unparalleled precision and care.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-10 h-10 bg-blue-900/50 rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors">
                <svg className="w-5 h-5 text-blue-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-blue-900/50 rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors">
                <svg className="w-5 h-5 text-blue-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.281.073-1.689.073-4.948 0-3.259-.014-3.668-.072-4.948-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-blue-900/50 rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors">
                <svg className="w-5 h-5 text-blue-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 pb-2 border-b border-blue-800/50">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/services" className="text-blue-300 hover:text-white transition-colors flex items-center group">
                  <svg className="w-4 h-4 mr-3 text-blue-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/team" className="text-blue-300 hover:text-white transition-colors flex items-center group">
                  <svg className="w-4 h-4 mr-3 text-blue-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  Medical Team
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-blue-300 hover:text-white transition-colors flex items-center group">
                  <svg className="w-4 h-4 mr-3 text-blue-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  Health News
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-blue-300 hover:text-white transition-colors flex items-center group">
                  <svg className="w-4 h-4 mr-3 text-blue-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/appointment" className="text-blue-300 hover:text-white transition-colors flex items-center group">
                  <svg className="w-4 h-4 mr-3 text-blue-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 pb-2 border-b border-blue-800/50">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="w-10 h-10 bg-blue-900/40 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-blue-200 font-medium">Medical District Headquarters</p>
                  <p className="text-blue-300 text-sm mt-1">123 Healthcare Avenue, Suite 500<br/>Medical City, MC 12345</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="w-10 h-10 bg-blue-900/40 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-blue-200 font-medium">General Inquiries</p>
                  <p className="text-blue-300 text-sm mt-1">(123) 456-7890<br/>Mon-Fri: 8AM-8PM EST</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="w-10 h-10 bg-blue-900/40 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-blue-200 font-medium">Email Address</p>
                  <p className="text-blue-300 text-sm mt-1">info@medtechcare.com<br/>support@medtechcare.com</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours & Emergency */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 pb-2 border-b border-blue-800/50">Hours & Emergency</h3>
            <div className="space-y-4">
              <div className="bg-blue-900/30 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                  <h4 className="font-semibold text-blue-200">Regular Hours</h4>
                </div>
                <ul className="text-sm text-blue-300 space-y-1">
                  <li className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-medium">8:00 AM - 8:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-medium">9:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-medium">10:00 AM - 4:00 PM</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-red-900/30 rounded-lg p-4 border border-red-900/50">
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full mr-2 animate-pulse"></div>
                  <h4 className="font-semibold text-red-200">Emergency Services</h4>
                </div>
                <div className="text-sm">
                  <p className="text-red-300 mb-2">24/7 Emergency Care Available</p>
                  <div className="flex items-center text-white font-bold">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    (123) 456-EMER (3637)
                  </div>
                  <p className="text-red-300 text-xs mt-2">For life-threatening emergencies, call 911 immediately</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-blue-900">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center md:text-left">
              <p className="text-blue-300 text-sm">
                © {currentYear} MedTechCare. All Rights Reserved.
              </p>
            </div>
            <div className="text-center">
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <a href="#" className="text-blue-300 hover:text-white transition-colors">Privacy Policy</a>
                <span className="text-blue-700">•</span>
                <a href="#" className="text-blue-300 hover:text-white transition-colors">Terms of Service</a>
                <span className="text-blue-700">•</span>
                <a href="#" className="text-blue-300 hover:text-white transition-colors">HIPAA Compliance</a>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-blue-400 text-sm italic">
                This is a frontend demonstration. No actual medical services are provided.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;