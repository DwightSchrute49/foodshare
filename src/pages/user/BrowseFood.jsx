import { useState } from 'react';
import DashboardLayout from '../../components/common/DashboardLayout';

const BrowseFood = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');

  // Mock data for available food
  const availableFood = [
    {
      id: 1,
      title: "Fresh Sandwiches & Salads",
      provider: "Campus Canteen A",
      location: "Building 1, Ground Floor",
      distance: "0.2 km",
      image: "🥪",
      type: "Lunch",
      quantity: "15 portions",
      expiryTime: "2 hours",
      price: "Free",
      rating: 4.8,
      description: "Freshly made sandwiches and garden salads"
    },
    {
      id: 2,
      title: "Pizza Slices",
      provider: "Student Union Cafe",
      location: "Student Center",
      distance: "0.5 km",
      image: "🍕",
      type: "Dinner",
      quantity: "8 slices",
      expiryTime: "1 hour",
      price: "Free",
      rating: 4.6,
      description: "Margherita and pepperoni pizza slices"
    },
    {
      id: 3,
      title: "Fresh Fruits & Yogurt",
      provider: "Health Food Corner",
      location: "Library Building",
      distance: "0.3 km",
      image: "🍎",
      type: "Snacks",
      quantity: "20 cups",
      expiryTime: "4 hours",
      price: "Free",
      rating: 4.9,
      description: "Mixed fresh fruits with Greek yogurt"
    },
    {
      id: 4,
      title: "Pasta & Garlic Bread",
      provider: "Italian Corner",
      location: "Food Court",
      distance: "0.7 km",
      image: "🍝",
      type: "Dinner",
      quantity: "12 portions",
      expiryTime: "3 hours",
      price: "Free",
      rating: 4.7,
      description: "Creamy pasta with fresh garlic bread"
    },
    {
      id: 5,
      title: "Breakfast Muffins",
      provider: "Morning Cafe",
      location: "Dormitory Block A",
      distance: "0.4 km",
      image: "🧁",
      type: "Breakfast",
      quantity: "25 muffins",
      expiryTime: "6 hours",
      price: "Free",
      rating: 4.5,
      description: "Blueberry and chocolate chip muffins"
    },
    {
      id: 6,
      title: "Vegetarian Curry",
      provider: "Spice Garden",
      location: "Building 3, Cafeteria",
      distance: "0.6 km",
      image: "🍛",
      type: "Lunch",
      quantity: "18 portions",
      expiryTime: "2 hours",
      price: "Free",
      rating: 4.8,
      description: "Authentic vegetarian curry with rice"
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'breakfast', label: 'Breakfast' },
    { value: 'lunch', label: 'Lunch' },
    { value: 'dinner', label: 'Dinner' },
    { value: 'snacks', label: 'Snacks' }
  ];

  const locations = [
    { value: 'all', label: 'All Locations' },
    { value: 'building1', label: 'Building 1' },
    { value: 'student-center', label: 'Student Center' },
    { value: 'library', label: 'Library Building' },
    { value: 'food-court', label: 'Food Court' },
    { value: 'dormitory', label: 'Dormitory Area' }
  ];

  const filteredFood = availableFood.filter(food => {
    const matchesSearch = food.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         food.provider.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           food.type.toLowerCase() === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <DashboardLayout
      userType="user"
      title="Browse Food"
      subtitle="Discover available food near you"
    >
      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search food or provider..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="input-field"
          >
            {categories.map(category => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>

          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="input-field"
          >
            {locations.map(location => (
              <option key={location.value} value={location.value}>
                {location.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Found <span className="font-semibold text-primary-600">{filteredFood.length}</span> available food items
        </p>
      </div>

      {/* Food Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFood.map((food) => (
          <div
            key={food.id}
            className="card hover:shadow-lg transition-shadow duration-200"
            style={{ backgroundColor: "rgb(240, 191, 76, 0.3)" }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-3xl">{food.image}</div>
              <div className="text-right">
                <span className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded-full">
                  {food.type}
                </span>
                <div className="flex items-center mt-1">
                  <span className="text-yellow-400">⭐</span>
                  <span className="text-xs text-gray-600 ml-1">{food.rating}</span>
                </div>
              </div>
            </div>

            <h3 className="font-semibold text-secondary-900 mb-2">
              {food.title}
            </h3>
            <p className="text-sm text-secondary-600 mb-1">
              📍 {food.provider} • {food.distance}
            </p>
            <p className="text-sm text-secondary-600 mb-3">
              {food.description}
            </p>

            <div className="flex justify-between items-center text-xs text-secondary-600 mb-4">
              <span>📦 {food.quantity}</span>
              <span>⏰ {food.expiryTime} left</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-lg font-bold" style={{color: 'rgb(240, 191, 76)'}}>
                {food.price}
              </span>
              <button className="btn-primary text-sm px-4 py-2">
                Request Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredFood.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No food found</h3>
          <p className="text-gray-600">Try adjusting your search or filters</p>
        </div>
      )}
    </DashboardLayout>
  );
};

export default BrowseFood;
