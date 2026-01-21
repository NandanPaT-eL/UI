const ServiceCard = ({ service }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-blue-100/50">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={service.image} 
          alt={service.title} 
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        />
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#00072d]/90 via-transparent to-transparent"></div>
        
        {/* Icon Badge */}
        <div className="absolute top-5 right-5 w-14 h-14 bg-white/95 rounded-full flex items-center justify-center shadow-xl backdrop-blur-sm">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center">
            <div className="w-6 h-6 text-white">
              {service.icon}
            </div>
          </div>
        </div>
        
        {/* Service Title on Image */}
        <div className="absolute bottom-6 left-6">
          <h3 className="text-2xl font-bold text-white drop-shadow-lg">{service.title}</h3>
          {service.category && (
            <span className="inline-block mt-2 px-3 py-1 bg-blue-600/80 text-white text-xs font-semibold rounded-full backdrop-blur-sm">
              {service.category}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-7">
        {/* Description */}
        <p className="text-gray-700 mb-5 leading-relaxed line-clamp-3">
          {service.description}
        </p>
        
        {/* Features */}
        <div className="mb-6">
          <h4 className="font-semibold text-[#00072d] mb-3 text-lg">Key Features</h4>
          <ul className="space-y-2">
            {service.features?.map((feature, index) => (
              <li key={index} className="flex items-start text-sm">
                <svg className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stats & Info */}
        <div className="mb-6 grid grid-cols-2 gap-3">
          {service.duration && (
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="flex items-center text-sm">
                <svg className="w-4 h-4 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium text-[#00072d]">Duration</span>
              </div>
              <p className="text-gray-600 text-sm mt-1">{service.duration}</p>
            </div>
          )}
          
          {service.successRate && (
            <div className="bg-green-50 rounded-lg p-3">
              <div className="flex items-center text-sm">
                <svg className="w-4 h-4 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium text-[#00072d]">Success Rate</span>
              </div>
              <p className="text-gray-600 text-sm mt-1">{service.successRate}</p>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="border-t border-blue-100 pt-5">
          {/* Footer Info */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-2">
              {service.insurance && (
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 01118 0z" />
                  </svg>
                  <div>
                    <span className="text-gray-600 text-sm">Insurance Accepted</span>
                    <div className="flex items-center mt-1">
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                        ✓ Covered by Most Plans
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* CTA Button */}
            <button className="px-6 py-3 bg-gradient-to-r from-[#00072d] to-blue-900 text-white font-semibold rounded-xl hover:from-blue-900 hover:to-[#00072d] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center group">
              Learn More
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
          
          {/* Availability */}
          {service.availability && (
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-gray-600">Next Available:</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 font-medium rounded-full">
                {service.availability}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Example usage with sample data
export const SampleServiceCard = () => {
  const sampleService = {
    image: "/src/assets/1.jpg",
    title: "Robotic Surgery",
    category: "Surgical Excellence",
    description: "Precision robotic-assisted surgical procedures with minimal invasion, enhanced 3D visualization, and significantly faster recovery times compared to traditional methods.",
    features: [
      "Minimally invasive with tiny incisions",
      "Enhanced surgical precision (<1mm accuracy)",
      "60% faster recovery time",
      "3D high-definition visualization",
      "Reduced blood loss and pain"
    ],
    duration: "2-4 hours procedure",
    successRate: "99.8% success rate",
    insurance: true,
    availability: "Within 2 weeks",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      </svg>
    )
  };

  return <ServiceCard service={sampleService} />;
};

export default ServiceCard;