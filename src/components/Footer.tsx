const Footer = () => {
  return (
    <footer className="border-t bg-background">
      <div className="container max-w-screen-xl mx-auto px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              YouthBridge
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Empowering youth through skills development, industry collaboration, and meaningful employment opportunities.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                LinkedIn
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Twitter
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Facebook
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Skill Development</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Industry Collaboration</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Entrepreneurship Support</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Job Matching Platform</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-12 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 YouthBridge. All rights reserved. Bridging the gap between education and employment.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;