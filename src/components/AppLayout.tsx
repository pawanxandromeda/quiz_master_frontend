import { ReactNode } from "react";
import { Sidebar } from "@/components/Sidebar";
import { motion } from "framer-motion";
import { useSidebar } from "@/contexts/SidebarContext";

interface AppLayoutProps {
  children: ReactNode;
}

export const AppLayout = ({ children }: AppLayoutProps) => {
  const { isCollapsed } = useSidebar();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-accent/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none" />

      <Sidebar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          marginLeft: isCollapsed ? "80px" : "256px"
        }}
        transition={{ duration: 0.3 }}
        className="flex-1 relative z-10"
      >
        {children}
      </motion.main>
    </div>
  );
};
