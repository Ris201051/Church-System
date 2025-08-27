import React, { useContext } from 'react';
import { Link, Outlet } from 'react-router-dom';
import AuthContext from '../AuthContext';

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ display: 'flex' }}>
      <div style={{ width: '250px', background: '#f0f0f0', padding: '20px' }}>
        <h2>Dashboard</h2>
        <nav>
          <ul>
            <li><Link to="members">Manage Members</Link></li>
            <li><Link to="events">Manage Events</Link></li>
          </ul>
        </nav>
      </div>
      <div style={{ flex: 1, padding: '20px' }}>
        <h2>Welcome, {user ? user.name : 'Admin'}!</h2>
        <Outlet />
      </div>
    </div>
  );
}