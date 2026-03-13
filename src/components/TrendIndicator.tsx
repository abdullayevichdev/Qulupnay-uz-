import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface TrendIndicatorProps {
  trend: number;
}

export const TrendIndicator: React.FC<TrendIndicatorProps> = ({ trend }) => {
  const isPositive = trend >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}
    >
      {isPositive ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
      {Math.abs(trend)}%
    </motion.div>
  );
};
