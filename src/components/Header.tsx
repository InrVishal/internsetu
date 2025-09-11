import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  return (
    <header className="border-b bg-card shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={() => navigate("/")}
          >
            <img 
              src="/lovable-uploads/8b7701cd-943d-41d1-b143-37d879b67e77.png" 
              alt="InternSetu Logo" 
              className="h-12 w-auto"
            />
            <div>
              <h1 className="text-xl font-bold text-primary">InternSetu</h1>
              <p className="text-xs text-muted-foreground">Dream. Match. Intern.</p>
            </div>
          </div>
          
          {!isHomePage && (
            <nav className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                onClick={() => navigate("/")}
                className="text-muted-foreground hover:text-primary"
              >
                Home
              </Button>
              <Button 
                variant="outline"
                onClick={() => navigate("/login")}
              >
                Login
              </Button>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;