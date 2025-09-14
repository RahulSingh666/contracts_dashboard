import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const items = ['Contracts', 'Insights', 'Reports', 'Settings'];
  return (
    <aside className="w-56 bg-white border-r p-4 hidden md:block">
      <h3 className="font-bold mb-4">Dashboard</h3>
      <nav className="space-y-2">
        {items.map(i=>(
          <NavLink to="#" key={i} className="block px-3 py-2 rounded hover:bg-gray-100">{i}</NavLink>
        ))}
      </nav>
    </aside>
  );
}
