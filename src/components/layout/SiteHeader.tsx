import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function NavItem({ to, label }: { to: string; label: string }) {
  const location = useLocation();
  const path = location.pathname;
  const active = (() => {
    if (to === "/")
      return path === "/" || path === "/us" || path.startsWith("/time-in/");
    return path === to;
  })();
  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      className={[
        "relative px-4 py-2 rounded-full text-base sm:text-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        active
          ? "text-primary-foreground"
          : "text-muted-foreground hover:text-foreground",
      ].join(" ")}
    >
      {active && (
        <motion.div
          layoutId="header-active-pill"
          className="absolute inset-0 bg-primary rounded-full shadow-sm"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        />
      )}
      <span className="relative z-10">{label}</span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="glass-nav border-b border-border/70 backdrop-blur sticky top-0 z-40">
      <div className="container max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="ZoneNow"
              width={40}
              height={40}
              loading="eager"
              className="w-12 h-12 sm:w-14 sm:h-10 rounded-xl"
            />
            <span className="sr-only">Time-Zone-Maps</span>
            <span className="font-display font-bold text-xl sm:text-2xl text-foreground">
              <span className="gradient-text">Time-Zone-Maps</span>
            </span>
          </Link>
        </motion.div>

        <div className="flex items-center gap-3">
          <nav className="hidden sm:flex items-center gap-2 glass-card rounded-full p-1">
            <NavItem to="/" label="US Map" />
            <NavItem to="/world" label="World Map" />
            <NavItem to="/converter" label="Converter" />
          </nav>

          {/* Mobile Menu */}
          <DropdownMenu open={open} onOpenChange={setOpen}>
            <DropdownMenuTrigger asChild className="sm:hidden">
              <button className="p-2 hover:bg-primary/10 rounded-lg transition-colors">
                {open ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem asChild>
                <Link to="/" onClick={() => setOpen(false)}>
                  US Map
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/world" onClick={() => setOpen(false)}>
                  World Map
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/converter" onClick={() => setOpen(false)}>
                  Converter
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
