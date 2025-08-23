import { Button } from "@/components/ui/button";

const Navigation = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-1">
              <div className="w-6 h-6 bg-foreground" style={{
                clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
              }} />
              <span className="text-xl font-bold">Vercel</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            <div className="nav-link">
              Products
              <svg className="ml-1 w-3 h-3 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className="nav-link">
              Solutions
              <svg className="ml-1 w-3 h-3 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className="nav-link">
              Resources
              <svg className="ml-1 w-3 h-3 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className="nav-link">Enterprise</div>
            <div className="nav-link">Docs</div>
            <div className="nav-link">Pricing</div>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <div className="nav-link">Contact</div>
            <Button variant="secondary" size="sm" className="bg-secondary hover:bg-accent">
              Dashboard
            </Button>
            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-foreground rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;