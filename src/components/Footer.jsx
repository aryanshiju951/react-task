import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext.jsx';

export default function Footer() {
  const { user } = useContext(UserContext);
  return (
    <footer style={{ background: '#eee', padding: '8px', marginTop: '20px' }}>
      {user ? `Email: ${user.email}` : 'No user logged in'}
    </footer>
  );
}
