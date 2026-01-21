import { useState } from 'react';

const Appointment = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    department: '',
    doctor: '',
    reason: '',
    insurance: '',
    notes: '',
    consent: false
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const departments = [
    "Robotic Surgery",
    "AI Diagnostics",
    "Telemedicine",
    "Orthopedic Robotics",
    "Cardiac Care",
    "Neurology",
    "Oncology",
    "General Consultation"
  ];

  const doctors = [
    "Dr. Sarah Chen - Robotic Surgery",
    "Dr. Michael Rodriguez - Neurosurgery",
    "Dr. James Wilson - Orthopedics",
    "Dr. Amanda Patel - AI Diagnostics",
    "Dr. Robert Kim - Rehabilitation",
    "Any Available Doctor"
  ];

  const availableTimes = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "01:00 PM", "01:30 PM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
    "04:00 PM", "04:30 PM"
  ];

  const insuranceProviders = [
    "Blue Cross Blue Shield",
    "UnitedHealthcare",
    "Aetna",
    "Cigna",
    "Humana",
    "Kaiser Permanente",
    "Medicare",
    "Medicaid",
    "Self-pay",
    "Other"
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
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        department: '',
        doctor: '',
        reason: '',
        insurance: '',
        notes: '',
        consent: false
      });
      setCurrentStep(1);
    }, 5000);
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  const maxDate = new Date(today);
  maxDate.setMonth(maxDate.getMonth() + 3);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  const StepIndicator = () => (
    <div className="mb-12">
      <div className="flex items-center justify-center">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex items-center">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl
              ${currentStep === step 
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white border-2 border-blue-600' 
                : currentStep > step 
                  ? 'bg-green-500 text-white border-2 border-green-500'
                  : 'bg-white text-gray-400 border-2 border-gray-300'
              }`}>
              {step}
            </div>
            {step < 3 && (
              <div className={`w-32 h-1 ${currentStep > step ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-6 text-lg font-semibold">
        <span className={currentStep === 1 ? 'text-blue-600' : 'text-gray-500'}>Personal Details</span>
        <span className={currentStep === 2 ? 'text-blue-600' : 'text-gray-500'}>Appointment Details</span>
        <span className={currentStep === 3 ? 'text-blue-600' : 'text-gray-500'}>Review & Confirm</span>
      </div>
    </div>
  );

  return (
    <div className="pt-8 pb-20">
      <section className="bg-gradient-to-r from-[#00072d] via-blue-900 to-blue-800 text-white py-20 rounded-b-3xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8">
            Book an Appointment
          </h1>
          <p className="text-2xl text-blue-100 max-w-3xl mx-auto">
            Schedule your consultation with our medical specialists using advanced robotic and AI technologies.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl p-10 border border-blue-100/50">
            <StepIndicator />

            {isSubmitted ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                  <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-[#00072d] mb-6">Appointment Request Submitted!</h2>
                <p className="text-gray-600 text-lg mb-8">
                  Your appointment request has been received. This is a frontend demonstration.
                  No actual appointment has been scheduled.
                </p>
                <div className="bg-blue-50 rounded-2xl p-8 max-w-md mx-auto">
                  <h3 className="font-bold text-[#00072d] text-xl mb-4">In a real implementation:</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• You would receive a confirmation email</li>
                    <li>• Our team would call to confirm details</li>
                    <li>• Insurance verification would be completed</li>
                    <li>• Pre-appointment instructions would be sent</li>
                  </ul>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {currentStep === 1 && (
                  <div className="space-y-10">
                    <div>
                      <h2 className="text-3xl font-bold text-[#00072d] mb-4">Personal Information</h2>
                      <p className="text-gray-600 text-lg">Please provide your contact details</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                          required
                          placeholder="(123) 456-7890"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Insurance Provider *
                      </label>
                      <select
                        name="insurance"
                        value={formData.insurance}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                        required
                      >
                        <option value="">Select Insurance Provider</option>
                        {insuranceProviders.map((provider, index) => (
                          <option key={index} value={provider}>
                            {provider}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-10">
                    <div>
                      <h2 className="text-3xl font-bold text-[#00072d] mb-4">Appointment Details</h2>
                      <p className="text-gray-600 text-lg">Select date, time, and department</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          min={minDate}
                          max={maxDateStr}
                          className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                          required
                        />
                        <p className="text-sm text-gray-500 mt-2">
                          Appointments available from tomorrow to 3 months ahead
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                          Preferred Time *
                        </label>
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                          required
                        >
                          <option value="">Select Time Slot</option>
                          {availableTimes.map((time, index) => (
                            <option key={index} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                        <p className="text-sm text-gray-500 mt-2">
                          Office hours: Mon-Fri 9AM-5PM
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                          Department/Specialty *
                        </label>
                        <select
                          name="department"
                          value={formData.department}
                          onChange={handleInputChange}
                          className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                          required
                        >
                          <option value="">Select Department</option>
                          {departments.map((dept, index) => (
                            <option key={index} value={dept}>
                              {dept}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">
                          Preferred Doctor
                        </label>
                        <select
                          name="doctor"
                          value={formData.doctor}
                          onChange={handleInputChange}
                          className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                        >
                          <option value="">Select Doctor (Optional)</option>
                          {doctors.map((doctor, index) => (
                            <option key={index} value={doctor}>
                              {doctor}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Reason for Visit *
                      </label>
                      <textarea
                        name="reason"
                        value={formData.reason}
                        onChange={handleInputChange}
                        rows="4"
                        className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                        required
                        placeholder="Please briefly describe the reason for your appointment..."
                      ></textarea>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Additional Notes
                      </label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-lg"
                        placeholder="Any additional information or special requirements..."
                      ></textarea>
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-10">
                    <div>
                      <h2 className="text-3xl font-bold text-[#00072d] mb-4">Review & Confirm</h2>
                      <p className="text-gray-600 text-lg">Please review your appointment details</p>
                    </div>

                    <div className="bg-gradient-to-b from-blue-50 to-white rounded-2xl p-8 border border-blue-200 shadow-lg">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        <div>
                          <h3 className="font-bold text-[#00072d] text-xl mb-6">Personal Information</h3>
                          <div className="space-y-4">
                            <div>
                              <p className="text-sm text-gray-600 font-medium">Name</p>
                              <p className="font-bold text-[#00072d] text-lg">{formData.firstName} {formData.lastName}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600 font-medium">Contact</p>
                              <p className="font-bold text-[#00072d]">{formData.email}</p>
                              <p className="font-bold text-[#00072d]">{formData.phone}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600 font-medium">Insurance</p>
                              <p className="font-bold text-[#00072d] text-lg">{formData.insurance}</p>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-bold text-[#00072d] text-xl mb-6">Appointment Details</h3>
                          <div className="space-y-4">
                            <div>
                              <p className="text-sm text-gray-600 font-medium">Date & Time</p>
                              <p className="font-bold text-[#00072d] text-lg">{formData.date} at {formData.time}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600 font-medium">Department</p>
                              <p className="font-bold text-[#00072d] text-lg">{formData.department}</p>
                            </div>
                            {formData.doctor && (
                              <div>
                                <p className="text-sm text-gray-600 font-medium">Preferred Doctor</p>
                                <p className="font-bold text-[#00072d] text-lg">{formData.doctor}</p>
                              </div>
                            )}
                            <div>
                              <p className="text-sm text-gray-600 font-medium">Reason</p>
                              <p className="font-bold text-[#00072d]">{formData.reason}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-blue-200 pt-8">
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
                            I confirm that the information provided is accurate. I understand this is a 
                            frontend demonstration and no actual appointment will be scheduled. *
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
                      <div className="flex items-start">
                        <svg className="w-6 h-6 text-yellow-600 mr-4 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div>
                          <p className="text-yellow-800 font-bold text-lg">Frontend Demonstration Only</p>
                          <p className="text-yellow-700">
                            This appointment booking system is for UI demonstration purposes only. 
                            No actual appointments will be scheduled or confirmed.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-16 pt-10 border-t border-gray-200">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-10 py-4 border-2 border-[#00072d] text-[#00072d] font-bold rounded-xl hover:bg-blue-50 transition-colors text-lg"
                    >
                      Back
                    </button>
                  ) : (
                    <div></div>
                  )}

                  {currentStep < 3 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="px-10 py-4 bg-gradient-to-r from-[#00072d] to-blue-900 text-white font-bold rounded-xl hover:from-blue-900 hover:to-[#00072d] transition-all duration-300 shadow-lg text-lg"
                    >
                      Continue
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="px-10 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold rounded-xl hover:from-blue-700 hover:to-blue-600 transition-all duration-300 shadow-xl hover:shadow-2xl text-lg"
                    >
                      Confirm Appointment Request
                    </button>
                  )}
                </div>
              </form>
            )}

            {!isSubmitted && (
              <div className="mt-10 text-center text-gray-600">
                <p className="text-lg">Need immediate assistance? Call our emergency line: <span className="font-bold text-[#00072d]">(123) 456-EMER</span></p>
                <p className="mt-2">Appointments are typically confirmed within 24 hours.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#00072d] text-xl mb-4">Secure & Private</h3>
              <p className="text-gray-700">
                Your information is protected with HIPAA-compliant security measures.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#00072d] text-xl mb-4">Insurance Verification</h3>
              <p className="text-gray-700">
                We verify insurance coverage before your appointment to avoid surprises.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-[#00072d] text-xl mb-4">Flexible Scheduling</h3>
              <p className="text-gray-700">
                Appointments available Monday through Saturday with various time slots.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Appointment;