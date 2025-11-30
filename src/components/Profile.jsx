import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext.jsx';

export default function Profile() {
  const { user, setUser } = useContext(UserContext);
  if (!user) return <div>No profile to show. Please log in.</div>;

  

  return (
    <section>
      <h2>Profile</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      
    </section>
  );
}
