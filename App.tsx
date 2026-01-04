
import React, { useState, useEffect } from 'react';
import { Role, User } from './types';
import { MOCK_USERS } from './constants';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

const MOTIVATIONAL_IMAGES = [
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1920', // Mountains
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1920', // Forest
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1920', // Valley
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=1920', // Lake
  'https://images.unsplash.com/photo-1434725039720-abb26e22ebe8?auto=format&fit=crop&q=80&w=1920', // Field
  'https://images.unsplash.com/photo-1531366930477-d9cd0e293b00?auto=format&fit=crop&q=80&w=1920', // Peak
];

const STUDENT_UNITY_IMAGES = [
  'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=1920', // Diverse group hugging/smiling
  'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1920', // People hands together in unity
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1920', // Group of students laughing
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1920', // Team working together
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [bgImage, setBgImage] = useState<string>(MOTIVATIONAL_IMAGES[0]);

  const changeBackground = (role?: Role) => {
    if (role === Role.STUDENT) {
      const randomIndex = Math.floor(Math.random() * STUDENT_UNITY_IMAGES.length);
      setBgImage(STUDENT_UNITY_IMAGES[randomIndex]);
    } else {
      const randomIndex = Math.floor(Math.random() * MOTIVATIONAL_IMAGES.length);
      setBgImage(MOTIVATIONAL_IMAGES[randomIndex]);
    }
  };

  const handleLogin = (name: string, id: string, mobile: string, role: Role) => {
    // For mock purposes, we validate primarily against ID and Role, 
    // but in a real system we'd verify all three: name, id, and mobile.
    const user = MOCK_USERS.find(u => 
      u.id === id && 
      u.role === role && 
      u.mobile === mobile
    );

    if (user) {
      changeBackground(user.role);
      setCurrentUser(user);
      setActiveTab('dashboard');
    } else {
      alert(`Invalid Credentials.\n\nRequired Mock Data for ${role}:\nID: e.g., ${role.substring(0, 3)}001\nMobile: 9876543210 (or as in constants.ts)`);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    changeBackground();
  };

  useEffect(() => {
    changeBackground();
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden font-['Plus_Jakarta_Sans']">
      <div 
        className="absolute inset-0 transition-all duration-1000 ease-in-out bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[1px]"></div>
      </div>

      <div className="relative z-10 flex h-full w-full">
        {!currentUser ? (
          <Login onLogin={handleLogin} bgImage={bgImage} />
        ) : (
          <>
            <Sidebar 
              role={currentUser.role} 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
            />
            
            <div className="flex-1 flex flex-col min-w-0 bg-white/5 backdrop-blur-md">
              <Header user={currentUser} onLogout={handleLogout} />
              
              <main className="flex-1 overflow-y-auto p-4 md:p-8">
                <Dashboard 
                  user={currentUser} 
                  activeTab={activeTab} 
                  setActiveTab={setActiveTab}
                />
              </main>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default App;
