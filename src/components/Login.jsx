import React, { useState, useContext } from 'react';
import { UserContext } from '../context/UserContext.jsx';

export default function Login() {
  const { user, setUser } = useContext(UserContext);
  const [form, setForm] = useState({ name: '', email: '' });

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setUser({ name: form.name.trim(), email: form.email.trim() });
    setForm({ name: '', email: '' });
  };

  const logout = () => setUser(null);

  return (
    <section>
      <h2>{user ? 'Logged In' : 'Login'}</h2>
      {!user && (
        <form onSubmit={onSubmit}>
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            placeholder="Name"
          />
          <input
            name="email"
            value={form.email}
            onChange={onChange}
            placeholder="Email"
          />
          <button type="submit">Submit</button>
        </form>
      )}
      {user && <button onClick={logout}>Logout</button>}
    </section>
  );
}
