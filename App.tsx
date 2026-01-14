
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Directory from './pages/Directory';
import Events from './pages/Events';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Assistant from './pages/Assistant';
import { UserRole } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<{ role: UserRole; name: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate auth check
    const savedUser = localStorage.getItem('tnwsa_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (role: UserRole) => {
    const newUser = { role, name: role.replace('_', ' ') };
    setUser(newUser);
    localStorage.setItem('tnwsa_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('tnwsa_user');
  };

  if (loading) return (
    <div className="flex items-center justify-center h-screen bg-slate-50">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <Router>
      <div className="flex h-screen bg-slate-100 overflow-hidden">
        {user && <Sidebar role={user.role} onLogout={handleLogout} />}
        
        <div className="flex-1 flex flex-col min-w-0">
          {user && <Header user={user} />}
          
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/" />} />
              
              <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
              <Route path="/directory" element={user ? <Directory currentUser={user} /> : <Navigate to="/login" />} />
              <Route path="/events" element={user ? <Events /> : <Navigate to="/login" />} />
              <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
              <Route path="/assistant" element={user ? <Assistant /> : <Navigate to="/login" />} />
              
              {user?.role === UserRole.SUPER_ADMIN && (
                <Route path="/admin/*" element={<AdminDashboard />} />
              )}

              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;
