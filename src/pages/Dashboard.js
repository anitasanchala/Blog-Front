import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div className="container mt-4">
      <h2>Dashboard</h2>
      {user ? (
        <p>Welcome back, <strong>{user?.user?.username}</strong>! You’re logged in.</p>
      ) : (
        <p>Please log in to access your dashboard.</p>
      )}
    </div>
  );
}

export default Dashboard;