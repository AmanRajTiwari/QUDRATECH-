import React from 'react';
import { motion } from 'framer-motion';
import TopNavBar from './TopNavBar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg-primary)" }}>
      <TopNavBar />

      {/* Main content */}
      <div className="flex-1 w-full overflow-hidden">
        {/* Page content */}
        <main className="h-full pt-14 p-8 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
