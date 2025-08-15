import { useState } from 'react';

const UserTypeSelection = ({ onSelect, selectedType }) => {
  const userTypes = [
    {
      id: 'user',
      title: 'Food Recipient',
      subtitle: 'Student / Individual',
      description: 'I want to find and receive surplus food from nearby locations',
      icon: '👥',
      features: [
        'Browse available food',
        'Get real-time notifications',
        'Request and collect meals',
        'Rate and review providers'
      ]
    },
    {
      id: 'provider',
      title: 'Food Provider',
      subtitle: 'Canteen / Restaurant / Hotel',
      description: 'I want to donate surplus food and track my impact',
      icon: '🏪',
      features: [
        'List surplus food items',
        'Manage pickup schedules',
        'Track donation impact',
        'Analytics dashboard'
      ]
    }
  ];

  return (
    <div className="space-y-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-secondary-900 mb-2">Choose Your Account Type</h2>
        <p className="text-secondary-600">Select the option that best describes you</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {userTypes.map((type) => (
          <div
            key={type.id}
            className={`card cursor-pointer transition-all duration-200 hover:shadow-lg ${
              selectedType === type.id
                ? 'ring-2 ring-primary-500 border-primary-500 bg-primary-50'
                : 'hover:border-primary-300'
            }`}
            onClick={() => onSelect(type.id)}
          >
            <div className="text-center">
              <div className="text-4xl mb-4">{type.icon}</div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-1">
                {type.title}
              </h3>
              <p className="text-sm text-primary-600 font-medium mb-3">
                {type.subtitle}
              </p>
              <p className="text-secondary-600 mb-6">
                {type.description}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-medium text-secondary-900 text-sm">Features:</h4>
              <ul className="space-y-1">
                {type.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-secondary-600">
                    <svg className="w-4 h-4 text-success-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {selectedType === type.id && (
              <div className="mt-4 p-3 bg-primary-100 rounded-lg">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-primary-700 font-medium text-sm">Selected</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserTypeSelection;
