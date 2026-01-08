import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import { FindRide } from './pages/FindRide';
import { RideDetails } from './pages/RideDetails';
import { MyRides } from './pages/MyRides';
import { CreateRide } from './pages/CreateRide';
import { ReviewDriver } from './pages/ReviewDriver';
import { LiveLocation } from './pages/LiveLocation';
import { ReportIssue } from './pages/ReportIssue';
import { EditProfile } from './pages/EditProfile';
import { Payment } from './pages/Payment';
import { Profile } from './pages/Profile';
import { Chat } from './pages/Chat';
import { DriverFeedback } from './pages/DriverFeedback';
import { Safety } from './pages/Safety';
import { Notifications } from './pages/Notifications';
import { useAuth } from './context/AuthContext';

const App = () => {
  const { user } = useAuth();

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Protected-ish routes (mock) */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/find-ride" element={<FindRide />} />
        <Route path="/ride/:id" element={<RideDetails />} />
        <Route path="/my-rides" element={<MyRides />} />
        <Route path="/create-ride" element={<CreateRide />} />
        <Route path="/review/:id" element={<ReviewDriver />} />
        <Route path="/live-location/:id" element={<LiveLocation />} />
        <Route path="/report/:id" element={<ReportIssue />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/payment/:id" element={<Payment />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/feedback" element={<DriverFeedback />} />
        <Route path="/safety" element={<Safety />} />
        <Route path="/notifications" element={<Notifications />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

export default App;
