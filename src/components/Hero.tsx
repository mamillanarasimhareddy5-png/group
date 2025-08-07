import { useState } from "react";
import { Button } from "@/components/ui/button";
import AuthModal from "@/components/AuthModal";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleStartJourney = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      setShowAuthModal(true);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div className="container relative z-10 grid max-w-screen-xl gap-8 px-4 py-20 mx-auto lg:gap-8 xl:gap-0 lg:py-32 lg:grid-cols-12">
        <div className="mr-auto place-self-center lg:col-span-7">
          <h1 className="max-w-2xl mb-4 text-4xl font-extrabold tracking-tight leading-none text-white md:text-5xl xl:text-6xl">
            Empowering Youth Through{" "}
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Skills & Opportunities
            </span>
          </h1>
          <p className="max-w-2xl mb-6 font-light text-white/90 lg:mb-8 md:text-lg lg:text-xl">
            Bridge the gap between education and employment. We connect young talent with industry-relevant skills, 
            real-world experience, and meaningful career opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="accent" size="xl" onClick={handleStartJourney}>
              {user ? 'Go to Dashboard' : 'Start Your Journey'}
            </Button>
            <Button variant="outline" size="xl" className="text-white border-white hover:bg-white hover:text-primary">
              Watch Demo
            </Button>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-6 text-white/80">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm">10,000+ Youth Trained</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-sm">85% Job Placement Rate</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary-glow rounded-full"></div>
              <span className="text-sm">500+ Partner Companies</span>
            </div>
          </div>
        </div>
        <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
          <img 
            src={heroImage} 
            alt="Young professionals working together" 
            className="rounded-lg shadow-large object-cover w-full h-full"
          />
        </div>
      </div>
      <div className="absolute inset-0 bg-black/20"></div>
      
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </section>
  );
};

export default Hero;