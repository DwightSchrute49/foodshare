import React, { useState } from 'react';
import Layout from '../components/common/Layout';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState('students');

  const studentSteps = [
    {
      step: 1,
      title: "Sign Up & Browse",
      description: "Create your free account and browse available food near you in real-time.",
      icon: "📱",
      details: "Set your dietary preferences, allergies, and location to get personalized recommendations."
    },
    {
      step: 2,
      title: "Request Food",
      description: "Found something you like? Send a request with your preferred pickup time.",
      icon: "🍽️",
      details: "Include a message to the provider and specify how many portions you need."
    },
    {
      step: 3,
      title: "Get Approved",
      description: "Providers review requests and approve based on availability and timing.",
      icon: "✅",
      details: "You'll receive instant notifications when your request is approved or if there are any changes."
    },
    {
      step: 4,
      title: "Pick Up & Enjoy",
      description: "Head to the pickup location at your scheduled time and enjoy your meal!",
      icon: "🎉",
      details: "Rate your experience to help other students and build trust in the community."
    }
  ];

  const providerSteps = [
    {
      step: 1,
      title: "Register as Provider",
      description: "Sign up as a food provider and verify your campus affiliation.",
      icon: "🏢",
      details: "Complete your profile with location details, operating hours, and food safety certifications."
    },
    {
      step: 2,
      title: "List Surplus Food",
      description: "Post available food with photos, descriptions, and pickup times.",
      icon: "📸",
      details: "Include dietary information, expiry times, and any special instructions for pickup."
    },
    {
      step: 3,
      title: "Manage Requests",
      description: "Review and approve student requests based on your availability.",
      icon: "📋",
      details: "Communicate with students about pickup details and any changes to availability."
    },
    {
      step: 4,
      title: "Track Impact",
      description: "Monitor how much food you've saved and your environmental impact.",
      icon: "📊",
      details: "Access analytics showing meals saved, CO2 prevented, and community feedback."
    }
  ];

  const features = [
    {
      icon: "🔔",
      title: "Real-time Notifications",
      description: "Get instant updates about new food, request approvals, and pickup reminders."
    },
    {
      icon: "📍",
      title: "Location-based Matching",
      description: "Find food near you with accurate distance calculations and campus maps."
    },
    {
      icon: "⭐",
      title: "Rating System",
      description: "Build trust through ratings and reviews from both students and providers."
    },
    {
      icon: "🌱",
      title: "Impact Tracking",
      description: "See your environmental impact with CO2 savings and waste reduction metrics."
    },
    {
      icon: "🔒",
      title: "Safe & Secure",
      description: "University-verified accounts and food safety guidelines ensure a secure experience."
    },
    {
      icon: "💬",
      title: "Community Chat",
      description: "Connect with providers and other students through our built-in messaging system."
    }
  ];

  const faqs = [
    {
      question: "Is the food safe to eat?",
      answer: "Yes! All providers must follow food safety guidelines, and we only allow food that's still fresh and within safe consumption times. Providers are verified campus affiliates."
    },
    {
      question: "How much does it cost?",
      answer: "FoodShare is completely free for students! Our mission is to reduce waste and help students access food, not to make money from food transactions."
    },
    {
      question: "What if I can't pick up my approved request?",
      answer: "Please cancel your request as soon as possible so other students can benefit. Repeated no-shows may affect your account standing."
    },
    {
      question: "Can I request specific dietary accommodations?",
      answer: "Absolutely! Set your dietary restrictions and allergies in your profile, and use filters to find food that meets your needs."
    },
    {
      question: "How do I become a food provider?",
      answer: "Sign up as a provider and verify your campus affiliation. You'll need to provide information about your location and agree to our food safety guidelines."
    },
    {
      question: "What happens if there's a problem with my pickup?",
      answer: "Contact our support team immediately. We take all food safety and service issues seriously and will work to resolve them quickly."
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary-400 via-secondary-500 to-secondary-600 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-white rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white rounded-full blur-xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            How It Works
          </h1>
          <p className="text-xl text-secondary-100 max-w-3xl mx-auto leading-relaxed">
            Connecting surplus food with hungry students in four simple steps. 
            Join the movement to eliminate food waste on campus.
          </p>
        </div>
      </section>

      {/* User Type Tabs */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-12">
            <div className="bg-gray-100 rounded-lg p-1 flex">
              <button
                onClick={() => setActiveTab('students')}
                className={`px-6 py-3 rounded-md font-medium transition-colors ${
                  activeTab === 'students'
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                For Students
              </button>
              <button
                onClick={() => setActiveTab('providers')}
                className={`px-6 py-3 rounded-md font-medium transition-colors ${
                  activeTab === 'providers'
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                For Providers
              </button>
            </div>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(activeTab === 'students' ? studentSteps : providerSteps).map((step, index) => (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < 3 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary-300 to-primary-200 transform translate-x-4"></div>
                )}
                
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                  <div className="text-5xl mb-4 text-center">{step.icon}</div>
                  <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm mb-4 mx-auto">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{step.title}</h3>
                  <p className="text-gray-600 text-center mb-4">{step.description}</p>
                  <p className="text-sm text-gray-500 text-center">{step.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for a seamless food sharing experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Guidelines */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Safety First
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Food safety is our top priority. We've implemented comprehensive guidelines 
                and verification processes to ensure every transaction is safe and reliable.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h4 className="font-semibold text-gray-900">Verified Providers</h4>
                    <p className="text-gray-600">All food providers are verified campus affiliates with proper certifications.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h4 className="font-semibold text-gray-900">Freshness Guaranteed</h4>
                    <p className="text-gray-600">Food must be consumed within safe time limits and meet quality standards.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h4 className="font-semibold text-gray-900">Clear Labeling</h4>
                    <p className="text-gray-600">All food includes ingredient lists, allergen information, and dietary labels.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl p-8">
              <div className="text-center">
                <div className="text-6xl mb-6">🛡️</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Community Guidelines</h3>
                <ul className="text-left space-y-3 text-gray-700">
                  <li className="flex items-center">
                    <span className="text-primary-600 mr-2">•</span>
                    Be respectful and communicate clearly
                  </li>
                  <li className="flex items-center">
                    <span className="text-primary-600 mr-2">•</span>
                    Pick up food at scheduled times
                  </li>
                  <li className="flex items-center">
                    <span className="text-primary-600 mr-2">•</span>
                    Report any issues immediately
                  </li>
                  <li className="flex items-center">
                    <span className="text-primary-600 mr-2">•</span>
                    Leave honest reviews and ratings
                  </li>
                  <li className="flex items-center">
                    <span className="text-primary-600 mr-2">•</span>
                    Follow campus food safety policies
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Got questions? We've got answers.
            </p>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students making a difference. It only takes a few minutes to sign up.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="btn-secondary text-lg px-8 py-4 inline-flex items-center justify-center"
            >
              Sign Up as Student
            </Link>
            <Link
              to="/signup?type=provider"
              className="bg-white text-primary-600 hover:bg-primary-50 font-semibold py-4 px-8 rounded-lg transition-colors text-lg inline-flex items-center justify-center"
            >
              Become a Provider
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HowItWorks;
