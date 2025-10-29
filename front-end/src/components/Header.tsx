import { ChefHat, User, LogOut } from 'lucide-react';
import { Button } from './ui/button';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
  userName?: string;
}

export default function Header({ currentPage, onNavigate, isLoggedIn, onLogout, userName }: HeaderProps) {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
          <ChefHat className="h-8 w-8 text-orange-600" />
          <span>Recettes du Monde</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <button
            onClick={() => onNavigate('home')}
            className={`hover:text-orange-600 transition-colors ${currentPage === 'home' ? 'text-orange-600' : ''}`}
          >
            Accueil
          </button>
          <button
            onClick={() => onNavigate('search')}
            className={`hover:text-orange-600 transition-colors ${currentPage === 'search' ? 'text-orange-600' : ''}`}
          >
            Rechercher
          </button>
        </nav>

        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <Button
                variant="ghost"
                onClick={() => onNavigate('profile')}
                className="gap-2"
              >
                <User className="h-4 w-4" />
                {userName}
              </Button>
              <Button
                variant="outline"
                onClick={onLogout}
                className="gap-2"
              >
                <LogOut className="h-4 w-4" />
                Déconnexion
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={() => onNavigate('login')}>
                Connexion
              </Button>
              <Button onClick={() => onNavigate('signup')}>
                Inscription
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
