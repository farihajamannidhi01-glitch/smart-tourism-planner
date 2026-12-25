import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EmergencySOS from './components/EmergencySOS';

// Pages
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import DestinationList from './pages/destinations/DestinationList';
import DestinationDetail from './pages/destinations/DestinationDetail';
import PackageList from './pages/packages/PackageList';
import TripPlanner from './pages/trips/TripPlanner';
import AITripPlanner from './pages/ai/AITripPlanner';
import BookingCheckout from './pages/booking/BookingCheckout';
import LocalShopList from './pages/shops/LocalShopList';
import Wishlist from './pages/wishlist/Wishlist';
import Contact from './pages/contact/Contact';
import TouristDashboard from './pages/dashboard/TouristDashboard';
import AdminDashboard from './pages/dashboard/AdminDashboard';

// CSS Toast Notifications
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Protected Route Component
const PrivateRoute = ({ children, adminOnly = false }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="spinner-container">
                <div className="spinner"></div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (adminOnly && user.role !== 'admin') {
        return <Navigate to="/" replace />;
    }

    return children;
};

const DashboardRedirect = () => {
    const { user, loading } = useAuth();
    if (loading) {
        return (
            <div className="spinner-container">
                <div className="spinner"></div>
            </div>
        );
    }
    if (!user) return <Navigate to="/login" replace />;
    return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/tourist/dashboard'} replace />;
};

const AppRoutes = () => {
    return (
        <div className="app-layout">
            <Navbar />
            <main className="main-content">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/destinations" element={<DestinationList />} />
                    <Route path="/destinations/:id" element={<DestinationDetail />} />
                    <Route path="/packages" element={<PackageList />} />
                    <Route path="/local-shops" element={<LocalShopList />} />
                    <Route path="/ai-planner" element={<AITripPlanner />} />
                    <Route path="/contact" element={<Contact />} />

                    {/* Authenticated Routes */}
                    <Route path="/dashboard" element={<DashboardRedirect />} />
                    <Route path="/trip-planner" element={
                        <PrivateRoute>
                            <TripPlanner />
                        </PrivateRoute>
                    } />
                    <Route path="/wishlist" element={
                        <PrivateRoute>
                            <Wishlist />
                        </PrivateRoute>
                    } />
                    <Route path="/checkout" element={
                        <PrivateRoute>
                            <BookingCheckout />
                        </PrivateRoute>
                    } />
                    <Route path="/tourist/dashboard" element={
                        <PrivateRoute>
                            <TouristDashboard />
                        </PrivateRoute>
                    } />

                    {/* Admin Routes */}
                    <Route path="/admin/dashboard" element={
                        <PrivateRoute adminOnly={true}>
                            <AdminDashboard />
                        </PrivateRoute>
                    } />

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
            <Footer />
            <EmergencySOS />
        </div>
    );
};

const App = () => {
    return (
        <AuthProvider>
            <Router>
                <AppRoutes />
                <ToastContainer
                    position="top-right"
                    autoClose={4000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="dark"
                />
            </Router>
        </AuthProvider>
    );
};

export default App;

// Mount the React app to the DOM
const rootElement = document.getElementById('root');
if (rootElement) {
    createRoot(rootElement).render(<App />);
}
