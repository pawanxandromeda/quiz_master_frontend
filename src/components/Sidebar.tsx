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
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/contexts/ThemeContext";
import { useSidebar } from "@/contexts/SidebarContext";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export const Sidebar = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { isCollapsed, toggleSidebar } = useSidebar();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { path: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/quiz/generator", icon: Brain, label: "Create Quiz" },
    { path: "/quiz/test", icon: Clock, label: "Mock Test" },
    { path: "/doubt-solver", icon: MessageCircleQuestion, label: "Doubt Solver" },
    { path: "/all-india-mock-test", icon: Trophy, label: "All India Tests" },
    { path: "/analytics", icon: TrendingUp, label: "Analytics" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-3 rounded-xl glass-strong border-2 border-border/50 shadow-xl"
      >
        {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </motion.button>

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

      <motion.div
        animate={{
          width: isCollapsed ? "80px" : "256px",
          x: isMobileOpen ? 0 : 0
        }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed left-0 top-0 h-screen bg-card/95 backdrop-blur-xl border-r-2 border-border/50 flex flex-col z-40 transition-transform duration-300 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-6 border-b-2 border-border/50">
          {!isCollapsed && (
            <Link
              to="/dashboard"
              className="flex items-center space-x-3"
              onClick={() => setIsMobileOpen(false)}
            >
              <motion.div
                whileHover={{ rotate: 5, scale: 1.05 }}
                className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-accent-light to-blue-accent/20 flex items-center justify-center"
              >
                <GraduationCap className="w-6 h-6 text-blue-accent" />
              </motion.div>
              <span className="text-xl font-bold tracking-tight">QuizMaster</span>
            </Link>
          )}
          {isCollapsed && (
            <motion.div
              whileHover={{ rotate: 5, scale: 1.05 }}
              className="w-11 h-11 mx-auto rounded-2xl bg-gradient-to-br from-blue-accent-light to-blue-accent/20 flex items-center justify-center"
            >
              <GraduationCap className="w-6 h-6 text-blue-accent" />
            </motion.div>
          )}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleSidebar}
            className="hidden lg:flex w-8 h-8 rounded-lg hover:bg-accent/50 items-center justify-center transition-colors"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </motion.button>
        </div>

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
                whileHover={{ x: isCollapsed ? 0 : 4 }}
                className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} px-4 py-3.5 rounded-2xl transition-all duration-300 ${
                  isActive(item.path)
                    ? "bg-gradient-to-r from-blue-accent to-blue-accent-dark text-white shadow-lg shadow-blue-accent/30"
                    : "hover:bg-accent/50 text-muted-foreground hover:text-foreground"
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span className="font-medium text-sm">{item.label}</span>}
              </motion.div>
            </Link>
          ))}
        </nav>

        <div className="p-3 border-t-2 border-border/50 space-y-3">
          <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} px-4 py-3 rounded-2xl bg-accent/30`}>
            {!isCollapsed && <Sun className="w-4 h-4 text-muted-foreground" />}
            <Switch
              checked={theme === "dark"}
              onCheckedChange={toggleTheme}
              className="data-[state=checked]:bg-blue-accent"
            />
            {!isCollapsed && <Moon className="w-4 h-4 text-muted-foreground" />}
          </div>

          {!isCollapsed && (
            <div className="premium-card p-4 border-2 border-border/50 bg-gradient-to-br from-card to-accent/10">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-accent-light to-blue-accent/20 flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate">John Doe</div>
                  <div className="text-xs text-muted-foreground">Free Plan</div>
                </div>
              </div>
              <Button
                size="sm"
                className="w-full rounded-xl text-xs shadow-md bg-gradient-to-r from-blue-accent to-blue-accent-dark hover:shadow-lg transition-all"
              >
                Upgrade to Pro
              </Button>
            </div>
          )}

          {isCollapsed && (
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-br from-blue-accent-light to-blue-accent/20 flex items-center justify-center"
              title="User Profile"
            >
              <User className="w-5 h-5 text-blue-accent" />
            </motion.div>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} px-4 py-3 rounded-2xl hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive`}
            title={isCollapsed ? "Sign Out" : undefined}
          >
            <LogOut className="w-4 h-4" />
            {!isCollapsed && <span className="font-medium text-sm">Sign Out</span>}
          </motion.button>
        </div>
      </motion.div>
    </>
  );
};
