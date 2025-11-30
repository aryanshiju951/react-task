import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext.jsx';

export default function Navbar() {
  const { user } = useContext(UserContext);
  return (
    <nav style={{ background: '#22c9eaff', padding: '8px' }}>
      <strong>My App</strong>
      <span style={{ marginLeft: 12 }}>
        {user ? `Signed in: ${user.name}` : 'Guest'}
      </span>
    </nav>
  );
}
