import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import BookCatalog from './components/Book/BookCatalog';
import Header from './components/Layout/Header';
import './App.css';

function AppContent() {
  const { user, loading } = useAuth();
  const [isLogin, setIsLogin] = useState(true);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner">📚</div>
        <p>Memuat...</p>
      </div>
    );
  }

  if (!user) {
    return isLogin ?
      <Login onSwitchToRegister={() => setIsLogin(false)} /> :
      <Register onSwitchToLogin={() => setIsLogin(true)} />;
  }

  return (
    <div className="App">
      <Header />
      <BookCatalog />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
