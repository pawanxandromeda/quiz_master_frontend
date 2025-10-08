import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Brain,
  Clock,
  TrendingUp,
  MessageCircleQuestion,
  Trophy,
  User,
  GraduationCap,
  LogOut,
  Moon,
  Sun,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export const Sidebar = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { path: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/quiz/generator", icon: Brain, label: "Create Quiz" },
    { path: "/quiz/test", icon: Clock, label: "Mock Test" },
    { path: "/doubt-solver", icon: MessageCircleQuestion, label: "Doubt Solver" },
    { path: "/all-india-mock-test", icon: Trophy, label: "All India Mock Tests" },
    { path: "/analytics", icon: TrendingUp, label: "Analytics" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Mobile Toggle */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-3 rounded-xl bg-card border-2 border-border/50 shadow-lg"
      >
        {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </motion.button>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: isMobileOpen ? 0 : 0 }}
        className={`fixed left-0 top-0 h-screen w-64 bg-card border-r-2 border-border/50 flex flex-col z-40 transition-transform duration-300 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <Link
          to="/dashboard"
          className="flex items-center space-x-3 px-6 py-6 border-b-2 border-border/50"
          onClick={() => setIsMobileOpen(false)}
        >
          <motion.div
            whileHover={{ rotate: 5, scale: 1.05 }}
            className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center"
          >
            <GraduationCap className="w-6 h-6" />
          </motion.div>
          <span className="text-xl font-bold tracking-tight">QuizMaster</span>
        </Link>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item, index) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              className="block"
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 4 }}
                className={`flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-300 ${
                  isActive(item.path)
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "hover:bg-accent/50 text-muted-foreground hover:text-foreground"
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium text-sm">{item.label}</span>
              </motion.div>
            </Link>
          ))}
        </nav>

        {/* Theme Toggle & User Section */}
        <div className="p-3 border-t-2 border-border/50 space-y-3">
          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={toggleTheme}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-2xl hover:bg-accent/50 transition-colors text-muted-foreground hover:text-foreground"
          >
            {theme === "light" ? (
              <>
                <Moon className="w-5 h-5" />
                <span className="font-medium text-sm">Dark Mode</span>
              </>
            ) : (
              <>
                <Sun className="w-5 h-5" />
                <span className="font-medium text-sm">Light Mode</span>
              </>
            )}
          </motion.button>

          {/* User Card */}
          <div className="premium-card p-4 border-2 border-border/50">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm truncate">John Doe</div>
                <div className="text-xs text-muted-foreground">Free Plan</div>
              </div>
            </div>
            <Button
              size="sm"
              className="w-full rounded-xl text-xs shadow-md"
            >
              Upgrade to Pro
            </Button>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-2xl hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
          >
            <LogOut className="w-4 h-4" />
            <span className="font-medium text-sm">Sign Out</span>
          </motion.button>
        </div>
      </motion.div>
    </>
  );
};
