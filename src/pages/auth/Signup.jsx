import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import UserTypeSelection from '../../components/auth/UserTypeSelection';

const Signup = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState(searchParams.get('type') || '');
  const [formData, setFormData] = useState({
    // Common fields
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    
    // User-specific fields
    studentId: '',
    university: '',
    
    // Provider-specific fields
    businessName: '',
    businessType: '',
    address: '',
    description: '',
    licenseNumber: ''
  });

  useEffect(() => {
    if (searchParams.get('type')) {
      setUserType(searchParams.get('type'));
      setStep(2);
    }
  }, [searchParams]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleUserTypeSelect = (type) => {
    setUserType(type);
  };

  const handleNext = () => {
    if (step === 1 && userType) {
      setStep(2);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Signup data:', { userType, ...formData });
    
    // Navigate to appropriate dashboard
    if (userType === 'user') {
      navigate('/user/dashboard');
    } else {
      navigate('/provider/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-secondary-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">🍽️</span>
            </div>
            <span className="text-xl font-bold text-secondary-900">FoodShare</span>
          </Link>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="bg-white py-8 px-4 shadow-lg sm:rounded-lg sm:px-10">
          {step === 1 ? (
            <div>
              <UserTypeSelection 
                onSelect={handleUserTypeSelect}
                selectedType={userType}
              />
              
              <div className="mt-8 flex justify-between">
                <Link
                  to="/login"
                  className="text-primary-600 hover:text-primary-500 font-medium"
                >
                  Already have an account? Login
                </Link>
                <button
                  onClick={handleNext}
                  disabled={!userType}
                  className={`btn-primary ${!userType ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  Continue
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <button
                  onClick={() => setStep(1)}
                  className="flex items-center text-secondary-600 hover:text-secondary-900"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Back to account type
                </button>
                <h2 className="mt-4 text-2xl font-bold text-secondary-900">
                  Create your {userType === 'user' ? 'recipient' : 'provider'} account
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Common Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-secondary-700">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      className="input-field mt-1"
                      value={formData.firstName}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-secondary-700">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      className="input-field mt-1"
                      value={formData.lastName}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-secondary-700">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="input-field mt-1"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-secondary-700">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="input-field mt-1"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>

                {/* User-specific fields */}
                {userType === 'user' && (
                  <>
                    <div>
                      <label htmlFor="studentId" className="block text-sm font-medium text-secondary-700">
                        Student ID (Optional)
                      </label>
                      <input
                        id="studentId"
                        name="studentId"
                        type="text"
                        className="input-field mt-1"
                        value={formData.studentId}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div>
                      <label htmlFor="university" className="block text-sm font-medium text-secondary-700">
                        University/Institution
                      </label>
                      <input
                        id="university"
                        name="university"
                        type="text"
                        required
                        className="input-field mt-1"
                        value={formData.university}
                        onChange={handleInputChange}
                      />
                    </div>
                  </>
                )}

                {/* Provider-specific fields */}
                {userType === 'provider' && (
                  <>
                    <div>
                      <label htmlFor="businessName" className="block text-sm font-medium text-secondary-700">
                        Business Name
                      </label>
                      <input
                        id="businessName"
                        name="businessName"
                        type="text"
                        required
                        className="input-field mt-1"
                        value={formData.businessName}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div>
                      <label htmlFor="businessType" className="block text-sm font-medium text-secondary-700">
                        Business Type
                      </label>
                      <select
                        id="businessType"
                        name="businessType"
                        required
                        className="input-field mt-1"
                        value={formData.businessType}
                        onChange={handleInputChange}
                      >
                        <option value="">Select business type</option>
                        <option value="canteen">Campus Canteen</option>
                        <option value="restaurant">Restaurant</option>
                        <option value="hotel">Hotel</option>
                        <option value="catering">Catering Service</option>
                        <option value="event">Event Organizer</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="address" className="block text-sm font-medium text-secondary-700">
                        Business Address
                      </label>
                      <textarea
                        id="address"
                        name="address"
                        rows={3}
                        required
                        className="input-field mt-1"
                        value={formData.address}
                        onChange={handleInputChange}
                      />
                    </div>
                  </>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-secondary-700">
                      Password
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      required
                      className="input-field mt-1"
                      value={formData.password}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-secondary-700">
                      Confirm Password
                    </label>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      required
                      className="input-field mt-1"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="flex items-center">
                  <input
                    id="terms"
                    name="terms"
                    type="checkbox"
                    required
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-secondary-300 rounded"
                  />
                  <label htmlFor="terms" className="ml-2 block text-sm text-secondary-700">
                    I agree to the{' '}
                    <Link to="/terms" className="text-primary-600 hover:text-primary-500">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="text-primary-600 hover:text-primary-500">
                      Privacy Policy
                    </Link>
                  </label>
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full btn-primary"
                  >
                    Create Account
                  </button>
                </div>

                <div className="text-center">
                  <Link
                    to="/login"
                    className="text-primary-600 hover:text-primary-500 font-medium"
                  >
                    Already have an account? Login
                  </Link>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Signup;
