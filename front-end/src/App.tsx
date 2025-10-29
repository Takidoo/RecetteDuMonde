import { useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import RecipeSearchPage from './components/RecipeSearchPage';
import ProfilePage from './components/ProfilePage';
import { User } from './types/recipe';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

type Page = 'home' | 'login' | 'signup' | 'search' | 'profile';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (email: string, password: string) => {
    // Mock login - in production, this would call an API
    const mockUser: User = {
      id: '1',
      name: 'Jean Dupont',
      email: email,
      favoriteRecipes: ['1', '3', '5'] // Mock favorite recipes
    };
    setUser(mockUser);
    setCurrentPage('home');
    toast.success('Connexion réussie !', {
      description: `Bienvenue ${mockUser.name} !`
    });
  };

  const handleSignup = (name: string, email: string, password: string) => {
    // Mock signup - in production, this would call an API
    const newUser: User = {
      id: Date.now().toString(),
      name: name,
      email: email,
      favoriteRecipes: []
    };
    setUser(newUser);
    setCurrentPage('home');
    toast.success('Compte créé avec succès !', {
      description: `Bienvenue ${newUser.name} !`
    });
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
    toast.info('Déconnexion réussie', {
      description: 'À bientôt !'
    });
  };

  const handleNavigate = (page: string) => {
    if (page === 'profile' && !user) {
      setCurrentPage('login');
      toast.error('Connexion requise', {
        description: 'Vous devez être connecté pour accéder à votre profil'
      });
      return;
    }
    setCurrentPage(page as Page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'login':
        return <LoginPage onLogin={handleLogin} onNavigate={handleNavigate} />;
      case 'signup':
        return <SignupPage onSignup={handleSignup} onNavigate={handleNavigate} />;
      case 'search':
        return <RecipeSearchPage />;
      case 'profile':
        return user ? <ProfilePage user={user} /> : <LoginPage onLogin={handleLogin} onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        isLoggedIn={!!user}
        onLogout={handleLogout}
        userName={user?.name}
      />
      {renderPage()}
      <Toaster />
    </div>
  );
}
