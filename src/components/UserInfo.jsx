import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext.jsx';

export default function UserInfo() {
  const { user } = useContext(UserContext);
  if (!user) return <div>No user logged in</div>;
  return (
    <div>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}
