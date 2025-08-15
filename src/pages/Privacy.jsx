import React from 'react';
import Layout from '../components/common/Layout';

const Privacy = () => {
  const lastUpdated = "January 15, 2024";

  const sections = [
    {
      title: "Information We Collect",
      content: [
        {
          subtitle: "Personal Information",
          text: "When you create an account, we collect your name, email address, student ID, and campus affiliation. This information is necessary to verify your eligibility and ensure food safety."
        },
        {
          subtitle: "Usage Information",
          text: "We collect information about how you use FoodShare, including food requests, pickup history, ratings, and preferences. This helps us improve our service and match you with relevant food opportunities."
        },
        {
          subtitle: "Location Information",
          text: "With your permission, we collect location data to show you nearby food options and calculate distances. You can disable location sharing in your settings at any time."
        }
      ]
    },
    {
      title: "How We Use Your Information",
      content: [
        {
          subtitle: "Service Provision",
          text: "We use your information to operate FoodShare, including matching you with food providers, processing requests, and facilitating pickups."
        },
        {
          subtitle: "Communication",
          text: "We send notifications about request updates, new food availability, and important service announcements. You can customize notification preferences in your settings."
        },
        {
          subtitle: "Safety and Security",
          text: "We use your information to verify accounts, prevent fraud, and ensure food safety compliance across our platform."
        },
        {
          subtitle: "Improvement and Analytics",
          text: "We analyze usage patterns to improve FoodShare, develop new features, and measure our environmental impact. This data is aggregated and anonymized."
        }
      ]
    },
    {
      title: "Information Sharing",
      content: [
        {
          subtitle: "With Food Providers",
          text: "When you request food, we share your name and pickup preferences with the provider. Providers can see your ratings and basic profile information."
        },
        {
          subtitle: "Campus Partners",
          text: "We may share aggregated, anonymized data with university administrators to demonstrate program impact and improve campus sustainability initiatives."
        },
        {
          subtitle: "Legal Requirements",
          text: "We may disclose information when required by law, to protect our rights, or to ensure user safety and food security."
        }
      ]
    },
    {
      title: "Data Security",
      content: [
        {
          subtitle: "Protection Measures",
          text: "We implement industry-standard security measures including encryption, secure servers, and regular security audits to protect your personal information."
        },
        {
          subtitle: "Access Controls",
          text: "Only authorized personnel have access to personal information, and all access is logged and monitored."
        },
        {
          subtitle: "Data Retention",
          text: "We retain your information only as long as necessary to provide services or as required by law. You can request account deletion at any time."
        }
      ]
    },
    {
      title: "Your Rights and Choices",
      content: [
        {
          subtitle: "Account Management",
          text: "You can update your profile information, preferences, and privacy settings through your account dashboard."
        },
        {
          subtitle: "Data Access and Portability",
          text: "You can request a copy of your personal data or ask us to transfer it to another service."
        },
        {
          subtitle: "Deletion Rights",
          text: "You can delete your account and personal information at any time. Some information may be retained for legal or safety purposes."
        },
        {
          subtitle: "Opt-out Options",
          text: "You can opt out of non-essential communications and data collection features while maintaining core service functionality."
        }
      ]
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-primary-100 py-16">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/10 to-primary-500/10"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-gray-600 mb-4">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
          <p className="text-sm text-gray-500">
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-600 leading-relaxed">
              At FoodShare, we're committed to protecting your privacy and being transparent about how we handle your personal information. 
              This Privacy Policy explains what information we collect, how we use it, and your rights regarding your data.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              By using FoodShare, you agree to the collection and use of information in accordance with this policy. 
              We will not use or share your information except as described in this Privacy Policy.
            </p>
          </div>
        </div>
      </section>

      {/* Policy Sections */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {sections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="bg-white rounded-lg shadow-sm p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-3">
                  {section.title}
                </h2>
                <div className="space-y-6">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex}>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        {item.subtitle}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cookies Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              🍪 Cookies and Tracking
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                FoodShare uses cookies and similar technologies to enhance your experience and analyze usage patterns. 
                We use both essential cookies (required for the service to function) and optional cookies (for analytics and personalization).
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="bg-white rounded-lg p-4 border border-secondary-200">
                  <h4 className="font-semibold text-gray-900 mb-2">Essential Cookies</h4>
                  <p className="text-sm text-gray-600">Required for login, security, and core functionality. Cannot be disabled.</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-secondary-200">
                  <h4 className="font-semibold text-gray-900 mb-2">Analytics Cookies</h4>
                  <p className="text-sm text-gray-600">Help us understand usage patterns and improve the service. Can be disabled in settings.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Children's Privacy */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 rounded-lg p-8 border-l-4 border-blue-400">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              👶 Children's Privacy
            </h2>
            <p className="text-gray-600 leading-relaxed">
              FoodShare is designed for college students and campus community members. We do not knowingly collect 
              personal information from children under 13. If you believe we have collected information from a child 
              under 13, please contact us immediately so we can remove it.
            </p>
          </div>
        </div>
      </section>

      {/* International Users */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-green-50 rounded-lg p-8 border-l-4 border-green-400">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              🌍 International Users
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              FoodShare operates primarily in the United States. If you're accessing our service from outside the US, 
              please be aware that your information may be transferred to and processed in the United States.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We comply with applicable international privacy laws, including GDPR for European users. 
              European users have additional rights including data portability and the right to be forgotten.
            </p>
          </div>
        </div>
      </section>

      {/* Changes to Policy */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              📝 Changes to This Policy
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. 
              When we make significant changes, we will:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
              <li>Notify you via email or in-app notification</li>
              <li>Update the "Last updated" date at the top of this policy</li>
              <li>Provide a summary of key changes</li>
              <li>Give you time to review changes before they take effect</li>
            </ul>
            <p className="text-gray-600 leading-relaxed">
              Your continued use of FoodShare after changes take effect constitutes acceptance of the updated policy.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Questions About Privacy?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            We're here to help you understand how we protect your information.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:privacy@foodshare.edu"
              className="bg-white text-primary-600 hover:bg-primary-50 font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Email Privacy Team
            </a>
            <a
              href="/contact"
              className="btn-secondary py-3 px-6"
            >
              Contact Support
            </a>
          </div>
          <div className="mt-8 text-primary-200 text-sm">
            <p>Privacy Officer: Sarah Johnson</p>
            <p>Email: privacy@foodshare.edu</p>
            <p>Phone: (555) 123-PRIV</p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
