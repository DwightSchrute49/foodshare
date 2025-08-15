import { useState } from 'react';
import DashboardLayout from '../../components/common/DashboardLayout';

const Wallet = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for wallet
  const walletData = {
    balance: 0, // Most food is free, but could have credits for premium items
    totalSaved: 245.50, // Money saved by getting free food
    mealsReceived: 42,
    carbonFootprintSaved: 18.5, // kg CO2
    pointsEarned: 1250,
    level: 'Bronze Saver',
    nextLevel: 'Silver Saver',
    pointsToNextLevel: 250
  };

  const transactions = [
    {
      id: 1,
      type: 'food_received',
      title: 'Fresh Sandwiches & Salads',
      provider: 'Campus Canteen A',
      date: '2024-01-15',
      time: '14:30',
      value: 8.50,
      points: 25,
      status: 'completed',
      icon: '🥪'
    },
    {
      id: 2,
      type: 'food_received',
      title: 'Pizza Slices',
      provider: 'Student Union Cafe',
      date: '2024-01-14',
      time: '19:15',
      value: 12.00,
      points: 30,
      status: 'completed',
      icon: '🍕'
    },
    {
      id: 3,
      type: 'bonus_points',
      title: 'Weekly Activity Bonus',
      provider: 'FoodShare System',
      date: '2024-01-13',
      time: '00:00',
      value: 0,
      points: 50,
      status: 'completed',
      icon: '🎁'
    },
    {
      id: 4,
      type: 'food_received',
      title: 'Fresh Fruits & Yogurt',
      provider: 'Health Food Corner',
      date: '2024-01-12',
      time: '16:20',
      value: 6.75,
      points: 20,
      status: 'completed',
      icon: '🍎'
    },
    {
      id: 5,
      type: 'food_received',
      title: 'Vegetarian Curry',
      provider: 'Spice Garden',
      date: '2024-01-11',
      time: '13:00',
      value: 15.25,
      points: 35,
      status: 'completed',
      icon: '🍛'
    }
  ];

  const achievements = [
    {
      id: 1,
      title: 'First Meal',
      description: 'Received your first free meal',
      icon: '🎉',
      earned: true,
      date: '2024-01-01'
    },
    {
      id: 2,
      title: 'Eco Warrior',
      description: 'Saved 10kg of CO2 emissions',
      icon: '🌱',
      earned: true,
      date: '2024-01-10'
    },
    {
      id: 3,
      title: 'Regular Saver',
      description: 'Received 25 meals',
      icon: '⭐',
      earned: true,
      date: '2024-01-12'
    },
    {
      id: 4,
      title: 'Community Helper',
      description: 'Helped reduce food waste 50 times',
      icon: '🤝',
      earned: false,
      progress: 42,
      target: 50
    },
    {
      id: 5,
      title: 'Sustainability Champion',
      description: 'Saved 100 meals from waste',
      icon: '🏆',
      earned: false,
      progress: 42,
      target: 100
    }
  ];

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'food_received': return '📥';
      case 'bonus_points': return '🎁';
      case 'referral_bonus': return '👥';
      default: return '💰';
    }
  };

  const getTransactionColor = (type) => {
    switch (type) {
      case 'food_received': return 'text-green-600';
      case 'bonus_points': return 'text-blue-600';
      case 'referral_bonus': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <DashboardLayout
      userType="user"
      title="My Wallet"
      subtitle="Track your savings, points, and environmental impact"
    >
      {/* Wallet Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <span className="text-2xl">💰</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Money Saved</p>
              <p className="text-2xl font-bold text-gray-900">${walletData.totalSaved}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <span className="text-2xl">🍽️</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Meals Received</p>
              <p className="text-2xl font-bold text-gray-900">{walletData.mealsReceived}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <span className="text-2xl">⭐</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Points Earned</p>
              <p className="text-2xl font-bold text-gray-900">{walletData.pointsEarned}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <span className="text-2xl">🌱</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">CO2 Saved</p>
              <p className="text-2xl font-bold text-gray-900">{walletData.carbonFootprintSaved}kg</p>
            </div>
          </div>
        </div>
      </div>

      {/* Level Progress */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Current Level: {walletData.level}</h3>
            <p className="text-sm text-gray-600">
              {walletData.pointsToNextLevel} points to reach {walletData.nextLevel}
            </p>
          </div>
          <div className="text-3xl">🏅</div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-primary-500 to-secondary-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${((walletData.pointsEarned % 1500) / 1500) * 100}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>{walletData.pointsEarned} points</span>
          <span>{walletData.pointsEarned + walletData.pointsToNextLevel} points</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'overview'
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Transaction History
            </button>
            <button
              onClick={() => setActiveTab('achievements')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'achievements'
                  ? "border-primary-500 text-primary-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Achievements
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center space-x-4">
                    <div className="text-2xl">{transaction.icon}</div>
                    <div>
                      <h4 className="font-medium text-gray-900">{transaction.title}</h4>
                      <p className="text-sm text-gray-600">{transaction.provider}</p>
                      <p className="text-xs text-gray-500">{transaction.date} at {transaction.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">+${transaction.value.toFixed(2)} saved</p>
                    <p className="text-sm text-purple-600">+{transaction.points} points</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => (
                <div key={achievement.id} className={`card ${achievement.earned ? 'border-green-200 bg-green-50' : 'border-gray-200'}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-3xl">{achievement.icon}</div>
                    {achievement.earned && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        Earned
                      </span>
                    )}
                  </div>
                  
                  <h3 className="font-semibold text-gray-900 mb-1">{achievement.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                  
                  {achievement.earned ? (
                    <p className="text-xs text-green-600">Earned on {achievement.date}</p>
                  ) : (
                    <div>
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{achievement.progress}/{achievement.target}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary-500 h-2 rounded-full"
                          style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Impact Summary */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Environmental Impact</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl mb-2">🌍</div>
            <p className="text-2xl font-bold text-green-600">{walletData.carbonFootprintSaved}kg</p>
            <p className="text-sm text-gray-600">CO2 emissions prevented</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🗑️</div>
            <p className="text-2xl font-bold text-blue-600">{walletData.mealsReceived}</p>
            <p className="text-sm text-gray-600">Meals saved from waste</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">💚</div>
            <p className="text-2xl font-bold text-purple-600">${walletData.totalSaved}</p>
            <p className="text-sm text-gray-600">Community value created</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Wallet;
