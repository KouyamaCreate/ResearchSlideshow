import React from 'react';
import { motion } from 'framer-motion';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
      <motion.div
        className="w-20 h-20 relative"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        <div className="w-full h-full rounded-full bg-white border-[3px] border-lightgray relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 w-[40%] h-[40%] bg-primary rounded-full -translate-x-1/2 -translate-y-1/2" />
        </div>
      </motion.div>
      <motion.p
        className="mt-8 text-darkgray text-h4-sm md:text-h4 font-semibold-eb-garamond"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Loading Publications...
      </motion.p>
    </div>
  );
};

export default Loader;
