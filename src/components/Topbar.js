import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Topbar() {
  const { logout } = useAuth();
  return (
    <div className="flex items-center justify-between p-3 bg-white border-b">
      <div className="text-lg font-semibold">Contracts Dashboard</div>
      <div className="flex items-center space-x-3">
        <div className="text-sm">Rahul Singh</div>
        <button onClick={logout} className="text-sm text-red-600">Logout</button>
      </div>
    </div>
  );
}
