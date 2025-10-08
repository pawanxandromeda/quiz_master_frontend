import { ReactNode } from "react";
import { Sidebar } from "@/components/Sidebar";
import { motion } from "framer-motion";

interface AppLayoutProps {
  children: ReactNode;
}

export const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="flex-1 lg:ml-64"
      >
        {children}
      </motion.main>
    </div>
  );
};
