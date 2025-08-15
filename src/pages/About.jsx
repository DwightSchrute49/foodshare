import React from 'react';
import Layout from '../components/common/Layout';
import { Link } from 'react-router-dom';

const About = () => {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "👩‍💼",
      bio: "Environmental science graduate passionate about reducing food waste and building sustainable communities.",
      linkedin: "#"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "👨‍💻",
      bio: "Full-stack developer with expertise in building scalable platforms for social impact.",
      linkedin: "#"
    },
    {
      name: "Emily Rodriguez",
      role: "Community Manager",
      image: "👩‍🎓",
      bio: "Student affairs specialist focused on campus engagement and community building.",
      linkedin: "#"
    },
    {
      name: "David Kim",
      role: "Sustainability Advisor",
      image: "👨‍🔬",
      bio: "Environmental researcher specializing in food systems and waste reduction strategies.",
      linkedin: "#"
    }
  ];

  const values = [
    {
      icon: "🌱",
      title: "Sustainability",
      description: "We believe in creating a sustainable future by reducing food waste and promoting responsible consumption."
    },
    {
      icon: "🤝",
      title: "Community",
      description: "Building strong campus communities where students support each other and share resources."
    },
    {
      icon: "💡",
      title: "Innovation",
      description: "Using technology to solve real-world problems and create positive social impact."
    },
    {
      icon: "🎯",
      title: "Impact",
      description: "Measuring our success by the amount of food saved and communities strengthened."
    }
  ];

  const stats = [
    { number: "50,000+", label: "Meals Saved", icon: "🍽️" },
    { number: "15,000+", label: "Active Users", icon: "👥" },
    { number: "200+", label: "Partner Locations", icon: "🏢" },
    { number: "25 Tons", label: "CO2 Prevented", icon: "🌍" }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-primary-100 py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/10 to-primary-500/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            About <span className="text-primary-600">FoodShare</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to eliminate food waste on college campuses while building 
            stronger, more sustainable communities. Every meal saved is a step toward a better future.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                FoodShare was born from a simple observation: college campuses generate enormous 
                amounts of food waste while many students struggle with food insecurity. We saw 
                an opportunity to solve both problems with one innovative platform.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our platform connects food providers (cafeterias, restaurants, events) with 
                students who can benefit from surplus food, creating a win-win situation that 
                reduces waste and builds community.
              </p>
              <Link
                to="/how-it-works"
                className="btn-primary text-lg px-8 py-4 inline-flex items-center"
              >
                Learn How It Works
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-3xl p-8 text-white">
                <div className="text-6xl mb-4 text-center">🌍</div>
                <h3 className="text-2xl font-bold mb-4 text-center">Global Impact</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🗑️</span>
                    <span>1.3 billion tons of food wasted globally each year</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🎓</span>
                    <span>39% of college students experience food insecurity</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">💚</span>
                    <span>Together, we can make a difference</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Impact So Far
            </h2>
            <p className="text-xl text-primary-100">
              Numbers that show the difference we're making together
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl mb-4">{stat.icon}</div>
                <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-primary-200 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Passionate individuals working to create a more sustainable future
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-4">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{member.bio}</p>
                <a
                  href={member.linkedin}
                  className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                >
                  Connect
                  <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-to-br from-secondary-50 to-secondary-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Our Story
            </h2>
            <div className="prose prose-lg mx-auto text-gray-600">
              <p className="mb-6">
                FoodShare started in 2023 when our founder Sarah noticed the stark contrast 
                between overflowing dumpsters behind campus dining halls and students skipping 
                meals due to financial constraints. What began as a simple idea to connect 
                surplus food with hungry students has grown into a comprehensive platform 
                serving thousands of users across multiple campuses.
              </p>
              <p className="mb-6">
                Our journey hasn't been without challenges. We've learned that building trust 
                in a community takes time, that food safety is paramount, and that technology 
                alone isn't enough – it takes passionate people to create real change.
              </p>
              <p>
                Today, we're proud to be part of a growing movement of students, staff, and 
                community members who believe that no food should go to waste while anyone 
                goes hungry. Join us in building a more sustainable and equitable future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students who are already making an impact. 
            Every meal saved brings us closer to a waste-free campus.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="btn-secondary text-lg px-8 py-4 inline-flex items-center justify-center"
            >
              Join as Student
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

export default About;
