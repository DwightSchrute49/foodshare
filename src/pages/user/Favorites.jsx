import { useState } from 'react';
import DashboardLayout from '../../components/common/DashboardLayout';

const Favorites = () => {
  const [activeTab, setActiveTab] = useState('providers');

  // Mock data for favorites
  const favoriteProviders = [
    {
      id: 1,
      name: "Campus Canteen A",
      location: "Building 1, Ground Floor",
      image: "🏪",
      rating: 4.8,
      totalDonations: 156,
      lastDonation: "2 hours ago",
      specialties: ["Sandwiches", "Salads", "Soups"],
      description: "Fresh daily meals with healthy options",
      isOpen: true,
      distance: "0.2 km"
    },
    {
      id: 2,
      name: "Health Food Corner",
      location: "Library Building",
      image: "🥗",
      rating: 4.9,
      totalDonations: 89,
      lastDonation: "1 day ago",
      specialties: ["Fruits", "Yogurt", "Smoothies"],
      description: "Organic and healthy food options",
      isOpen: true,
      distance: "0.3 km"
    },
    {
      id: 3,
      name: "Italian Corner",
      location: "Food Court",
      image: "🍝",
      rating: 4.7,
      totalDonations: 203,
      lastDonation: "3 hours ago",
      specialties: ["Pasta", "Pizza", "Garlic Bread"],
      description: "Authentic Italian cuisine",
      isOpen: false,
      distance: "0.7 km"
    }
  ];

  const favoriteFoods = [
    {
      id: 1,
      title: "Fresh Sandwiches & Salads",
      provider: "Campus Canteen A",
      image: "🥪",
      rating: 4.8,
      timesOrdered: 12,
      lastOrdered: "Yesterday",
      category: "Lunch",
      description: "Your go-to healthy lunch option"
    },
    {
      id: 2,
      title: "Fresh Fruits & Yogurt",
      provider: "Health Food Corner",
      image: "🍎",
      rating: 4.9,
      timesOrdered: 8,
      lastOrdered: "3 days ago",
      category: "Snacks",
      description: "Perfect study break snack"
    },
    {
      id: 3,
      title: "Vegetarian Curry",
      provider: "Spice Garden",
      image: "🍛",
      rating: 4.8,
      timesOrdered: 15,
      lastOrdered: "1 week ago",
      category: "Dinner",
      description: "Comfort food at its best"
    },
    {
      id: 4,
      title: "Pizza Slices",
      provider: "Student Union Cafe",
      image: "🍕",
      rating: 4.6,
      timesOrdered: 6,
      lastOrdered: "2 days ago",
      category: "Dinner",
      description: "Quick and satisfying meal"
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ⭐
      </span>
    ));
  };

  return (
    <DashboardLayout
      userType="user"
      title="My Favorites"
      subtitle="Your favorite providers and food items"
    >
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-lg">
              <span className="text-2xl">❤️</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Favorite Providers</p>
              <p className="text-2xl font-bold text-gray-900">{favoriteProviders.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-lg">
              <span className="text-2xl">🍽️</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Favorite Foods</p>
              <p className="text-2xl font-bold text-gray-900">{favoriteFoods.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <span className="text-2xl">📊</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">
                {favoriteFoods.reduce((sum, food) => sum + food.timesOrdered, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('providers')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'providers'
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Favorite Providers ({favoriteProviders.length})
            </button>
            <button
              onClick={() => setActiveTab('foods')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'foods'
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Favorite Foods ({favoriteFoods.length})
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'providers' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteProviders.map((provider) => (
                <div key={provider.id} className="card hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-3xl">{provider.image}</div>
                    <div className="flex items-center space-x-2">
                      <span className={`w-3 h-3 rounded-full ${provider.isOpen ? 'bg-green-400' : 'bg-red-400'}`}></span>
                      <span className="text-xs text-gray-600">
                        {provider.isOpen ? 'Open' : 'Closed'}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-1">{provider.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">📍 {provider.location} • {provider.distance}</p>
                  
                  <div className="flex items-center mb-2">
                    <div className="flex mr-2">{renderStars(Math.floor(provider.rating))}</div>
                    <span className="text-sm text-gray-600">({provider.rating})</span>
                  </div>

                  <p className="text-sm text-gray-700 mb-3">{provider.description}</p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {provider.specialties.map((specialty, index) => (
                      <span key={index} className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded-full">
                        {specialty}
                      </span>
                    ))}
                  </div>

                  <div className="text-xs text-gray-600 mb-4">
                    <p>🎁 {provider.totalDonations} donations</p>
                    <p>🕒 Last donation: {provider.lastDonation}</p>
                  </div>

                  <div className="flex justify-between items-center">
                    <button className="text-red-500 hover:text-red-700 text-sm">
                      ❤️ Remove
                    </button>
                    <button className="btn-primary text-sm px-4 py-2">
                      View Menu
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'foods' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteFoods.map((food) => (
                <div
                  key={food.id}
                  className="card hover:shadow-lg transition-shadow duration-200"
                  style={{ backgroundColor: "rgb(240, 191, 76, 0.3)" }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-3xl">{food.image}</div>
                    <span className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded-full">
                      {food.category}
                    </span>
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-1">{food.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">📍 {food.provider}</p>
                  
                  <div className="flex items-center mb-2">
                    <div className="flex mr-2">{renderStars(Math.floor(food.rating))}</div>
                    <span className="text-sm text-gray-600">({food.rating})</span>
                  </div>

                  <p className="text-sm text-gray-700 mb-3">{food.description}</p>

                  <div className="text-xs text-gray-600 mb-4">
                    <p>📦 Ordered {food.timesOrdered} times</p>
                    <p>🕒 Last ordered: {food.lastOrdered}</p>
                  </div>

                  <div className="flex justify-between items-center">
                    <button className="text-red-500 hover:text-red-700 text-sm">
                      ❤️ Remove
                    </button>
                    <button className="btn-primary text-sm px-4 py-2">
                      Order Again
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Empty State */}
      {((activeTab === 'providers' && favoriteProviders.length === 0) || 
        (activeTab === 'foods' && favoriteFoods.length === 0)) && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">❤️</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No favorites yet</h3>
          <p className="text-gray-600 mb-4">
            Start adding your favorite {activeTab === 'providers' ? 'providers' : 'foods'} to see them here
          </p>
          <button className="btn-primary">
            Browse {activeTab === 'providers' ? 'Providers' : 'Food'}
          </button>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Favorites;
