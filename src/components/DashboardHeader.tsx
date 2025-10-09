import { motion } from "framer-motion";
import { Coins, Zap, TrendingUp, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/contexts/SidebarContext";

interface DashboardHeaderProps {
  title: string;
  description?: string;
}

export const DashboardHeader = ({ title, description }: DashboardHeaderProps) => {
  const { isCollapsed, toggleSidebar } = useSidebar();

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-30 mb-8"
    >
      <div className="glass-strong border-b-2 border-border/50 backdrop-blur-xl">
        <div className="px-6 lg:px-12 py-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="hidden lg:flex rounded-xl hover:bg-accent/50"
              >
                <Menu className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">{title}</h1>
                {description && (
                  <p className="text-muted-foreground mt-1">{description}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="premium-card px-4 py-3 border-2 border-border/50 hidden md:flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400/20 to-amber-500/20 flex items-center justify-center">
                  <Coins className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold">1,250 Tokens</div>
                  <div className="text-xs text-muted-foreground">Available</div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="premium-card px-4 py-3 border-2 border-blue-accent/20 bg-gradient-to-br from-blue-accent-light/30 to-background hidden lg:flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-accent-light flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-accent" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Level 7</div>
                  <div className="text-xs text-muted-foreground">Keep going!</div>
                </div>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button size="sm" className="rounded-xl shadow-lg hidden sm:flex">
                  <Zap className="w-4 h-4 mr-2" />
                  Get More Tokens
                </Button>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 h-1.5 bg-gradient-to-r from-blue-accent via-purple-500 to-pink-500 rounded-full"
            style={{ transformOrigin: "left" }}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="h-full w-1/3 bg-white/30 rounded-full"
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
