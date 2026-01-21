import { useState } from 'react';

const Team = () => {
  const medicalTeam = [
    {
      id: 1,
      name: "Dr. Sarah Chen",
      role: "Chief Robotic Surgeon",
      specialization: "Cardiac & Thoracic Surgery",
      experience: "15+ years",
      education: "MD, Johns Hopkins University",
      image: "/src/assets/1.jpg",
      bio: "Pioneer in robotic cardiac surgery with over 2,000 successful procedures. Board certified in cardiothoracic surgery.",
      achievements: [
        "Performed 500+ robotic heart surgeries",
        "Published 50+ research papers",
        "FDA panel member for surgical robotics"
      ]
    },
    {
      id: 2,
      name: "Dr. Michael Rodriguez",
      role: "Neurosurgery Director",
      specialization: "Robotic Neurosurgery",
      experience: "12+ years",
      education: "MD, PhD, Stanford University",
      image: "/src/assets/2.jpg",
      bio: "Expert in minimally invasive brain and spine surgeries using advanced robotic guidance systems.",
      achievements: [
        "Developed 3 robotic surgery techniques",
        "International speaker on neurosurgery",
        "Teaching faculty at multiple universities"
      ]
    },
    {
      id: 3,
      name: "Dr. James Wilson",
      role: "Orthopedic Robotics Lead",
      specialization: "Joint Replacement & Sports Medicine",
      experience: "18+ years",
      education: "MD, Harvard Medical School",
      image: "/src/assets/3.jpg",
      bio: "Specializes in robotic-assisted joint replacements with focus on precision and rapid recovery.",
      achievements: [
        "Over 3,000 joint replacements",
        "Athlete rehabilitation specialist",
        "Medical advisor for sports teams"
      ]
    },
    {
      id: 4,
      name: "Dr. Amanda Patel",
      role: "AI Diagnostics Director",
      specialization: "Medical AI & Radiology",
      experience: "10+ years",
      education: "MD, MIT Computational Medicine",
      image: "/src/assets/1.jpg",
      bio: "Leads AI diagnostic systems development and implementation for early disease detection.",
      achievements: [
        "AI algorithm patent holder",
        "Published in Nature Medicine",
        "WHO digital health consultant"
      ]
    },
    {
      id: 5,
      name: "Dr. Robert Kim",
      role: "Rehabilitation Robotics Head",
      specialization: "Physical Medicine & Rehabilitation",
      experience: "14+ years",
      education: "MD, Mayo Clinic",
      image: "/src/assets/2.jpg",
      bio: "Develops and implements robotic rehabilitation protocols for neurological and orthopedic patients.",
      achievements: [
        "Robotic rehab protocol developer",
        "Stroke recovery specialist",
        "Multiple research grants recipient"
      ]
    },
    {
      id: 6,
      name: "Dr. Lisa Thompson",
      role: "Precision Medicine Director",
      specialization: "Genomics & Personalized Treatment",
      experience: "11+ years",
      education: "MD, PhD, Cambridge University",
      image: "/src/assets/3.jpg",
      bio: "Expert in genetic analysis and personalized treatment plans based on individual patient profiles.",
      achievements: [
        "Genomic medicine pioneer",
        "Personalized cancer therapy developer",
        "International precision medicine advisor"
      ]
    }
  ];

  const supportTeam = [
    {
      id: 7,
      name: "Jennifer Lee",
      role: "Robotics Technician Lead",
      specialization: "Surgical Robotics Maintenance",
      experience: "8+ years",
      education: "BS Biomedical Engineering, Georgia Tech",
      image: "/src/assets/1.jpg",
      bio: "Ensures optimal performance and calibration of all robotic surgical systems."
    },
    {
      id: 8,
      name: "David Park",
      role: "Clinical AI Specialist",
      specialization: "Machine Learning Applications",
      experience: "6+ years",
      education: "MS Computer Science, Carnegie Mellon",
      image: "/src/assets/2.jpg",
      bio: "Develops and maintains AI diagnostic systems for clinical applications."
    },
    {
      id: 9,
      name: "Maria Garcia",
      role: "Patient Care Coordinator",
      specialization: "Care Pathway Management",
      experience: "10+ years",
      education: "MS Healthcare Administration, UCLA",
      image: "/src/assets/3.jpg",
      bio: "Coordinates patient care journeys and ensures seamless experience throughout treatment."
    }
  ];

  const [selectedMember, setSelectedMember] = useState(null);

  const openModal = (member) => {
    setSelectedMember(member);
  };

  const closeModal = () => {
    setSelectedMember(null);
  };

  const TeamMemberCard = ({ member, onOpen }) => {
    return (
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 border border-blue-100/50">
        {/* Image Section */}
        <div className="relative h-72 overflow-hidden">
          <img 
            src={member.image} 
            alt={member.name} 
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#00072d]/90 via-transparent to-transparent"></div>
          
          {/* Role Badge */}
          <div className="absolute bottom-6 left-6">
            <span className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-bold rounded-full shadow-lg">
              {member.role}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <h3 className="text-2xl font-bold text-[#00072d] mb-2">{member.name}</h3>
          <p className="text-blue-600 font-semibold mb-4">{member.specialization}</p>
          
          <div className="flex items-center text-gray-700 mb-5">
            <svg className="w-6 h-6 mr-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">{member.experience} experience</span>
          </div>
          
          <p className="text-gray-700 mb-6 leading-relaxed line-clamp-3">
            {member.bio}
          </p>
          
          <button
            onClick={() => onOpen(member)}
            className="w-full py-4 bg-gradient-to-r from-[#00072d] to-blue-900 text-white font-bold rounded-xl hover:from-blue-900 hover:to-[#00072d] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center group"
          >
            View Profile
            <svg className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="pt-8 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#00072d] via-blue-900 to-blue-800 text-white py-20 rounded-b-3xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8">
            Meet Our Expert Medical Team
          </h1>
          <p className="text-2xl text-blue-100 max-w-3xl mx-auto">
            World-class specialists combining medical expertise with technological innovation for optimal patient care.
          </p>
        </div>
      </section>

      {/* Medical Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#00072d] mb-6">
              Medical <span className="text-blue-600">Specialists</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Board-certified surgeons and physicians with specialized training in robotic and AI-assisted procedures
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {medicalTeam.map((member) => (
              <TeamMemberCard 
                key={member.id} 
                member={member} 
                onOpen={openModal}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Support Team */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#00072d] mb-6">
              Clinical <span className="text-blue-600">Support Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dedicated professionals ensuring the seamless operation of our advanced healthcare technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportTeam.map((member) => (
              <div key={member.id} className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100/50 hover:shadow-2xl transition-shadow">
                <div className="flex items-start space-x-6">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-[#00072d]">{member.name}</h3>
                    <p className="text-blue-600 font-semibold text-sm mb-3">{member.role}</p>
                    <p className="text-gray-700 text-sm mb-4">{member.bio}</p>
                    
                    <div className="flex items-center text-gray-600 text-sm">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      {member.education}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Certifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#00072d] to-blue-900 rounded-3xl p-10 text-white shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-8">Credentials & Certifications</h2>
                <p className="text-blue-100 mb-8 text-lg">
                  Our team maintains the highest standards of medical excellence and technological expertise.
                </p>
                
                <ul className="space-y-5">
                  {[
                    "Board Certified in respective specialties",
                    "FDA-approved robotic system certification",
                    "Advanced Cardiac Life Support (ACLS)",
                    "Robotic Surgery Fellowship Training",
                    "AI & Machine Learning in Medicine Certification",
                    "Continuous Medical Education (CME) compliance"
                  ].map((credential, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-7 h-7 bg-blue-500/30 rounded-lg flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                        <svg className="w-4 h-4 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-blue-100">{credential}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: "Surgical Procedures", value: "5,000+" },
                  { label: "Patient Satisfaction", value: "98%" },
                  { label: "Research Publications", value: "200+" },
                  { label: "Years Combined Experience", value: "100+" }
                ].map((stat, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20">
                    <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                    <div className="text-blue-200 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="relative">
              <button
                onClick={closeModal}
                className="absolute top-6 right-6 z-10 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl hover:bg-gray-100 transition-colors"
              >
                <svg className="w-7 h-7 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <div className="h-80 relative">
                <img 
                  src={selectedMember.image} 
                  alt={selectedMember.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00072d]/90 to-transparent"></div>
                <div className="absolute bottom-8 left-8 text-white">
                  <h2 className="text-4xl font-bold">{selectedMember.name}</h2>
                  <p className="text-xl text-blue-300 mt-2">{selectedMember.role}</p>
                </div>
              </div>
              
              <div className="p-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  <div className="lg:col-span-2">
                    <h3 className="text-2xl font-bold text-[#00072d] mb-6">Professional Biography</h3>
                    <p className="text-gray-700 text-lg mb-8 leading-relaxed">{selectedMember.bio}</p>
                    
                    <h4 className="text-xl font-semibold text-[#00072d] mb-4">Key Achievements</h4>
                    <ul className="space-y-4 mb-10">
                      {selectedMember.achievements?.map((achievement, index) => (
                        <li key={index} className="flex items-start">
                          <svg className="w-6 h-6 text-blue-500 mr-4 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-700 text-lg">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-gradient-to-b from-blue-50 to-white rounded-2xl p-8 border border-blue-100 shadow-lg">
                    <h4 className="text-xl font-semibold text-[#00072d] mb-6">Professional Details</h4>
                    
                    <div className="space-y-6">
                      <div>
                        <p className="text-sm text-gray-600 mb-2 font-medium">Specialization</p>
                        <p className="font-bold text-[#00072d] text-lg">{selectedMember.specialization}</p>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-600 mb-2 font-medium">Experience</p>
                        <p className="font-bold text-[#00072d] text-lg">{selectedMember.experience}</p>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-600 mb-2 font-medium">Education</p>
                        <p className="font-bold text-[#00072d] text-lg">{selectedMember.education}</p>
                      </div>
                      
                      <div className="pt-8 border-t border-blue-200">
                        <button className="w-full py-4 bg-gradient-to-r from-[#00072d] to-blue-900 text-white font-bold rounded-xl hover:from-blue-900 hover:to-[#00072d] transition-all duration-300 shadow-lg">
                          Request Consultation
                        </button>
                        <p className="text-xs text-gray-500 mt-3 text-center">
                          Frontend demonstration only
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Team;