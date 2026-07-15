import { useState } from 'react';
import './styles/App.css';
import Navbar from './components/shared/Navbar';
import { Outlet } from 'react-router';

import useAuth from './hooks/useAuth';
import AuthContext from './context/AuthContext';

function App() {
  const auth = useAuth();
  return (
    <AuthContext value={auth}>
      <div className="font-poppins bg-gray-50 min-h-screen grid grid-cols-5">
        <Navbar className="col-span-1" />

        <div className="col-span-4">
          <Outlet />
        </div>
      </div>
    </AuthContext>
  );
}

export default App;
