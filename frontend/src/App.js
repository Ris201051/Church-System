import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Members from './pages/Members';
import Events from './pages/Events';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import ManageMembers from './pages/ManageMembers';
import ManageEvents from './pages/ManageEvents';
import AuthContext from './AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  if (!user) {
    return <Navigate to="/login" />;
  }
  return children;
};

export default function App() {
  const { user, logout } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <div className="container">
        <div className="header">
          <h1>Church Management</h1>
          <nav style={{ marginTop: 8 }}>
            <Link to="/" style={{ color: '#cbd5e1', marginRight: 12 }}>Home</Link>
            <Link to="/members" style={{ color: '#cbd5e1', marginRight: 12 }}>Members</Link>
            <Link to="/events" style={{ color: '#cbd5e1', marginRight: 12 }}>Events</Link>
            {user && <Link to="/admin" style={{ color: '#cbd5e1', marginRight: 12 }}>Admin</Link>}
            {user ? (
              <button onClick={logout} style={{ color: '#cbd5e1' }}>Logout</button>
            ) : (
              <Link to="/login" style={{ color: '#cbd5e1' }}>Login</Link>
            )}
          </nav>
        </div>
        <div style={{ marginTop: 16 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/members" element={<Members />} />
            <Route path="/events" element={<Events />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            >
              <Route path="members" element={<ManageMembers />} />
              <Route path="events" element={<ManageEvents />} />
            </Route>
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}