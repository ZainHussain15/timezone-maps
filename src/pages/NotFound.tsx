import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="container max-w-7xl mx-auto px-4 py-20">
        <div className="glass-card rounded-2xl p-8 text-center max-w-xl mx-auto">
          <h1 className="mb-2 text-5xl font-display font-bold text-foreground">
            404
          </h1>
          <p className="mb-6 text-muted-foreground">Page not found.</p>
          <Link to="/" className="text-primary underline hover:text-primary/90">
            Return to Home
          </Link>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default NotFound;
