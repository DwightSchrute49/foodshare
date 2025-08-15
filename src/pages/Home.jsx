import { Link } from "react-router-dom";
import Footer from "../components/common/Footer";

const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary-400 via-secondary-500 to-secondary-600 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-white rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white rounded-full blur-xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-full text-sm font-semibold mb-6 shadow-lg">
                🌱 Zero Food Waste Initiative
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
                Share Food,
                <span className="text-primary-800"> Save Planet</span>
              </h1>
              <p className="text-xl text-secondary-100 mb-8 leading-relaxed">
                Connect surplus food with those who need it. Join our
                campus-wide network to reduce waste, help communities, and build
                a sustainable future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/signup"
                  className="btn-primary text-lg px-8 py-4 text-center transform hover:scale-105"
                >
                  Sign Up Free
                </Link>
                <Link
                  to="/how-it-works"
                  className="btn-secondary text-lg px-8 py-4 text-center transform hover:scale-105"
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="relative animate-slide-up">
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-300 border border-primary-100 hover:shadow-3xl">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <span className="text-white text-4xl">🍽️</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Food Sharing Network
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Connecting donors with recipients
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-4 rounded-xl border border-primary-200">
                      <div className="font-bold text-primary-700 text-lg">
                        1000+
                      </div>
                      <div className="text-gray-600">Meals Saved</div>
                    </div>
                    <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-4 rounded-xl border border-primary-200">
                      <div className="font-bold text-primary-700 text-lg">
                        500+
                      </div>
                      <div className="text-gray-600">Active Users</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">
                1000+
              </div>
              <div className="text-secondary-600">Meals Saved</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-success-600 mb-2">
                500+
              </div>
              <div className="text-secondary-600">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-warning-600 mb-2">
                50+
              </div>
              <div className="text-secondary-600">Partner Locations</div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommendations Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-primary-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/10 to-primary-500/10"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                🌟 Featured Food Items
              </h2>
              <p className="text-gray-600 text-lg">
                Fresh meals available for pickup today
              </p>
            </div>
            <div className="flex space-x-2">
              <button className="w-8 h-8 bg-primary-600/20 rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-600/30 transition-colors">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button className="w-8 h-8 bg-primary-600/20 rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-600/30 transition-colors">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Fresh Pizza Slices",
                price: "₹40.00",
                image: "🍕",
                provider: "Campus Canteen",
              },
              {
                name: "Vegetable Biryani",
                price: "₹80.00",
                image: "🍛",
                provider: "Hostel Mess",
              },
              {
                name: "Chicken Sandwich",
                price: "₹60.00",
                image: "🥪",
                provider: "Student Center",
              },
              {
                name: "Fresh Fruit Bowl",
                price: "₹30.00",
                image: "🥗",
                provider: "Library Cafe",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-white/20 backdrop-blur-sm"
              >
                <div className="text-center">
                  <div className="text-5xl mb-4 transform hover:scale-110 transition-transform duration-300">
                    {item.image}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 bg-gray-50 px-3 py-1 rounded-full inline-block">
                    {item.provider}
                  </p>
                  <p
                    className="text-xl font-bold mb-4"
                    style={{ color: "rgb(240, 191, 76)" }}
                  >
                    {item.price}
                  </p>
                  <button className="w-full btn-primary transform hover:scale-105">
                    Request Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Browse by Category
            </h2>
            <p className="text-gray-600">
              Find exactly what you're looking for
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
            {[
              {
                icon: "🍽️",
                label: "All Menu",
                color: "bg-gradient-to-br from-primary-500 to-primary-600",
              },
              {
                icon: "🥘",
                label: "Indian Food",
                color: "bg-gradient-to-br from-secondary-500 to-secondary-600",
              },
              {
                icon: "🍕",
                label: "Pizza",
                color: "bg-gradient-to-br from-primary-500 to-primary-600",
              },
              {
                icon: "🍦",
                label: "Ice Cream",
                color: "bg-gradient-to-br from-secondary-500 to-secondary-600",
              },
              {
                icon: "🐟",
                label: "Sea Food",
                color: "bg-gradient-to-br from-primary-500 to-primary-600",
              },
              {
                icon: "🍹",
                label: "Drinks",
                color: "bg-gradient-to-br from-secondary-500 to-secondary-600",
              },
              {
                icon: "🥗",
                label: "Healthy",
                color: "bg-gradient-to-br from-primary-500 to-primary-600",
              },
            ].map((category, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div
                  className={`w-18 h-18 ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-xl`}
                >
                  <span className="text-3xl text-white group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </span>
                </div>
                <p className="text-sm font-semibold text-gray-700 group-hover:text-secondary-600 transition-colors duration-300">
                  {category.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Making a Real Impact
          </h2>
          <p className="text-xl text-primary-100 mb-12 max-w-3xl mx-auto">
            Every meal shared reduces waste, helps communities, and contributes
            to a more sustainable future
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-primary-700 rounded-xl p-8">
              <div className="text-3xl mb-4">🌱</div>
              <h3 className="text-xl font-semibold mb-3">
                Environmental Impact
              </h3>
              <p className="text-primary-100">
                Reduce carbon footprint and food waste in landfills
              </p>
            </div>
            <div className="bg-primary-700 rounded-xl p-8">
              <div className="text-3xl mb-4">❤️</div>
              <h3 className="text-xl font-semibold mb-3">Social Impact</h3>
              <p className="text-primary-100">
                Support students and community members in need
              </p>
            </div>
          </div>

          <Link
            to="/signup"
            className="bg-white text-primary-600 hover:bg-primary-50 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 inline-block"
          >
            Start Making a Difference
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-secondary-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-secondary-500 rounded-full blur-2xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-2xl">🍽️</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-secondary-200 bg-clip-text text-transparent">
                    FoodShare
                  </h3>
                  <p className="text-primary-200 text-sm">
                    Zero Waste, Maximum Impact
                  </p>
                </div>
              </div>
              <p className="text-primary-100 mb-6 leading-relaxed">
                Connecting surplus food with those who need it. Join our mission
                to reduce food waste and build stronger communities.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-secondary-300">
                Quick Links
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/"
                    className="text-primary-100 hover:text-secondary-300 transition-colors duration-200"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/how-it-works"
                    className="text-primary-100 hover:text-secondary-300 transition-colors duration-200"
                  >
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="text-primary-100 hover:text-secondary-300 transition-colors duration-200"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-primary-100 hover:text-secondary-300 transition-colors duration-200"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* For Users */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-secondary-300">
                For Users
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/signup?type=user"
                    className="text-primary-100 hover:text-secondary-300 transition-colors duration-200"
                  >
                    Join as Recipient
                  </Link>
                </li>
                <li>
                  <Link
                    to="/user/dashboard"
                    className="text-primary-100 hover:text-secondary-300 transition-colors duration-200"
                  >
                    Browse Food
                  </Link>
                </li>
                <li>
                  <Link
                    to="/user/requests"
                    className="text-primary-100 hover:text-secondary-300 transition-colors duration-200"
                  >
                    My Requests
                  </Link>
                </li>
                <li>
                  <Link
                    to="/user/favorites"
                    className="text-primary-100 hover:text-secondary-300 transition-colors duration-200"
                  >
                    Favorites
                  </Link>
                </li>
              </ul>
            </div>

            {/* For Providers */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-secondary-300">
                For Providers
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/signup?type=provider"
                    className="text-primary-100 hover:text-secondary-300 transition-colors duration-200"
                  >
                    Join as Provider
                  </Link>
                </li>
                <li>
                  <Link
                    to="/provider/dashboard"
                    className="text-primary-100 hover:text-secondary-300 transition-colors duration-200"
                  >
                    Provider Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    to="/provider/add-food"
                    className="text-primary-100 hover:text-secondary-300 transition-colors duration-200"
                  >
                    Add Food Listing
                  </Link>
                </li>
                <li>
                  <Link
                    to="/provider/analytics"
                    className="text-primary-100 hover:text-secondary-300 transition-colors duration-200"
                  >
                    Analytics
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-12 pt-8 border-t border-primary-600">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="group">
                <div className="text-3xl font-bold text-secondary-400 group-hover:text-secondary-300 transition-colors duration-300">
                  1000+
                </div>
                <div className="text-primary-200 text-sm">Meals Saved</div>
              </div>
              <div className="group">
                <div className="text-3xl font-bold text-secondary-400 group-hover:text-secondary-300 transition-colors duration-300">
                  500+
                </div>
                <div className="text-primary-200 text-sm">Active Users</div>
              </div>
              <div className="group">
                <div className="text-3xl font-bold text-secondary-400 group-hover:text-secondary-300 transition-colors duration-300">
                  50+
                </div>
                <div className="text-primary-200 text-sm">
                  Partner Locations
                </div>
              </div>
              <div className="group">
                <div className="text-3xl font-bold text-secondary-400 group-hover:text-secondary-300 transition-colors duration-300">
                  2 Tons
                </div>
                <div className="text-primary-200 text-sm">Waste Prevented</div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-12 pt-8 border-t border-primary-600 flex flex-col md:flex-row justify-between items-center">
            <div className="text-primary-200 text-sm mb-4 md:mb-0">
              © 2024 FoodShare. All rights reserved. Made with ❤️ for a
              sustainable future.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link
                to="/privacy"
                className="text-primary-200 hover:text-secondary-300 transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-primary-200 hover:text-secondary-300 transition-colors duration-200"
              >
                Terms of Service
              </Link>
              <Link
                to="/cookies"
                className="text-primary-200 hover:text-secondary-300 transition-colors duration-200"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
