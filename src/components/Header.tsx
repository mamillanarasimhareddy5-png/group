import { useState } from "react";
import { Button } from "@/components/ui/button";
import AuthModal from "@/components/AuthModal";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      setShowAuthModal(true);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-xl items-center">
        <div className="mr-4 hidden md:flex">
          <a className="mr-6 flex items-center space-x-2" href="/">
            <span className="hidden font-bold text-xl bg-gradient-primary bg-clip-text text-transparent sm:inline-block">
              YouthBridge
            </span>
          </a>
          <nav className="flex items-center gap-6 text-sm">
            <a
              className="transition-colors hover:text-foreground/80 text-foreground/60"
              href="#solutions"
            >
              Solutions
            </a>
            <a
              className="transition-colors hover:text-foreground/80 text-foreground/60"
              href="#how-it-works"
            >
              How It Works
            </a>
            <a
              className="transition-colors hover:text-foreground/80 text-foreground/60"
              href="#impact"
            >
              Impact
            </a>
            <a
              className="transition-colors hover:text-foreground/80 text-foreground/60"
              href="/presentation"
            >
              Presentation
            </a>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm">Welcome, {user.name}!</span>
                <Button variant="outline" onClick={() => navigate('/dashboard')}>
                  Dashboard
                </Button>
                <Button variant="outline" onClick={logout}>
                  Logout
                </Button>
              </div>
            ) : (
              <>
                <Button variant="outline" className="mr-2" onClick={() => setShowAuthModal(true)}>
                  Sign In
                </Button>
                <Button variant="hero" onClick={handleGetStarted}>
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
      
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </header>
  );
};

export default Header;