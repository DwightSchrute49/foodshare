import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/common/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import HowItWorks from "./pages/HowItWorks";
import Contact from "./pages/Contact";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import UserDashboard from "./pages/user/UserDashboard";
import BrowseFood from "./pages/user/BrowseFood";
import MyRequests from "./pages/user/MyRequests";
import Favorites from "./pages/user/Favorites";
import Notifications from "./pages/user/Notifications";
import Wallet from "./pages/user/Wallet";
import Settings from "./pages/user/Settings";
import ProviderDashboard from "./pages/provider/ProviderDashboard";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes with layout */}
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/contact" element={<Contact />} />

        {/* Auth routes without layout */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* User dashboard routes */}
        <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/user/browse" element={<BrowseFood />} />
        <Route path="/user/requests" element={<MyRequests />} />
        <Route path="/user/favorites" element={<Favorites />} />
        <Route path="/user/notifications" element={<Notifications />} />
        <Route path="/user/wallet" element={<Wallet />} />
        <Route path="/user/settings" element={<Settings />} />

        {/* Provider dashboard routes */}
        <Route path="/provider/dashboard" element={<ProviderDashboard />} />

        {/* Placeholder routes for other pages */}
        <Route
          path="/about"
          element={
            <Layout>
              <div className="min-h-screen bg-secondary-50 flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-3xl font-bold text-secondary-900 mb-4">
                    About FoodShare
                  </h1>
                  <p className="text-secondary-600">Coming soon...</p>
                </div>
              </div>
            </Layout>
          }
        />

        <Route
          path="/how-it-works"
          element={
            <Layout>
              <div className="min-h-screen bg-secondary-50 flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-3xl font-bold text-secondary-900 mb-4">
                    How It Works
                  </h1>
                  <p className="text-secondary-600">Coming soon...</p>
                </div>
              </div>
            </Layout>
          }
        />

        {/* Catch all route */}
        <Route
          path="*"
          element={
            <Layout>
              <div className="min-h-screen bg-secondary-50 flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-3xl font-bold text-secondary-900 mb-4">
                    404 - Page Not Found
                  </h1>
                  <p className="text-secondary-600">
                    The page you're looking for doesn't exist.
                  </p>
                </div>
              </div>
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
