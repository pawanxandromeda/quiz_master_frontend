import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { GraduationCap, Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { FeedbackButton } from "@/components/FeedbackButton";

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-border/50"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2 group">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <GraduationCap className="w-8 h-8" />
              </motion.div>
              <span className="text-xl font-semibold tracking-tight">QuizMaster</span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors">
                About
              </Link>
              <Link to="/user-manual" className="text-sm font-medium hover:text-primary transition-colors">
                User Manual
              </Link>
              <Link to="/contact" className="text-sm font-medium hover:text-primary transition-colors">
                Contact
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3 px-4 py-2 rounded-full bg-accent/30 border border-border/50">
                <Sun className="w-4 h-4 text-muted-foreground" />
                <Switch
                  checked={theme === "dark"}
                  onCheckedChange={toggleTheme}
                  className="data-[state=checked]:bg-primary"
                />
                <Moon className="w-4 h-4 text-muted-foreground" />
              </div>
              <Link to="/auth/signin">
                <Button variant="ghost" className="interactive">
                  Sign In
                </Button>
              </Link>
              <Link to="/auth/signup">
                <Button className="interactive bg-primary text-primary-foreground hover:bg-primary/90">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>
      <FeedbackButton />
    </>
  );
};
