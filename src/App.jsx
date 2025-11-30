// App.jsx
import React, { useContext } from 'react';
import { ThemeContext } from './context/ThemeContext.jsx';
import Navbar from './components/NavBar.jsx';
import Login from './components/Login.jsx';
import Profile from './components/Profile.jsx';
import Footer from './components/Footer.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';

export default function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme}> {/*Apply theme class */}
      <Navbar />
      <main style={{ padding: 16 }}>
        <Login />
        <Profile />
      </main>
      <Footer />
    </div>
  );
}
