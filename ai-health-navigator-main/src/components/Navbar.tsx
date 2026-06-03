import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { Heart, Menu, X, Bell, User, LogOut, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { translate } from "@/lib/i18n";
import { LANGUAGES } from "@/store/appStore";

type NavLinkItem = {
  to: string;
  key: "home" | "aiChat" | "language" | "history" | "dashboard" | "reports";
};

const patientLinks: NavLinkItem[] = [
  { to: "/home", key: "home" },
  { to: "/chat", key: "aiChat" },
  { to: "/language", key: "language" },
  { to: "/history", key: "history" },
];

const doctorLinks: NavLinkItem[] = [
  { to: "/doctor/dashboard", key: "dashboard" },
  { to: "/doctor/notifications", key: "reports" },
  { to: "/doctor/history", key: "history" },
];

export default function Navbar() {
  const { role, notifications, setRole, setIsLoggedIn, language, setLanguage } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const links = role === "doctor" ? doctorLinks : patientLinks;
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleLogout = () => {
    setRole(null);
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="glass-card sticky top-0 z-50 border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to={role === "doctor" ? "/doctor/dashboard" : "/home"} className="flex items-center gap-2">
            <div className="gradient-primary flex h-9 w-9 items-center justify-center rounded-lg">
              <Heart className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-gradient-primary">AI Health</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === l.to
                    ? "gradient-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {translate(language, l.key)}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="p-2 rounded-lg hover:bg-muted transition-colors flex items-center gap-1"
              >
                <Globe className="h-5 w-5 text-muted-foreground" />
                <span className="text-xs font-semibold text-muted-foreground hidden sm:inline">
                  {LANGUAGES.find((l) => l.code === language)?.flag}
                </span>
              </button>

              {/* Language Dropdown */}
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-48 rounded-lg glass-card border border-border/50 overflow-hidden z-50 shadow-lg"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="max-h-64 overflow-y-auto">
                      {LANGUAGES.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setLanguage(lang.code);
                            setLangOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 transition-colors ${
                            language === lang.code
                              ? "bg-primary/20 text-primary font-semibold"
                              : "text-foreground hover:bg-muted"
                          }`}
                        >
                          <span className="text-lg">{lang.flag}</span>
                          <span>{lang.name}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Notifications */}
            <button
              onClick={() => navigate(role === "doctor" ? "/doctor/notifications" : "/notifications")}
              className="relative p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Bell className="h-5 w-5 text-muted-foreground" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Profile */}
            <button onClick={() => navigate("/profile")} className="p-2 rounded-lg hover:bg-muted transition-colors">
              <User className="h-5 w-5 text-muted-foreground" />
            </button>

            <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-muted transition-colors">
              <LogOut className="h-5 w-5 text-muted-foreground" />
            </button>

            {/* Mobile menu toggle */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg hover:bg-muted">
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-border/50"
          >
            <div className="p-4 flex flex-col gap-2">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === l.to
                      ? "gradient-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {translate(language, l.key)}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
