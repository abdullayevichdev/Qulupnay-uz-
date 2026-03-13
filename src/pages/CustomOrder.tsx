import React from 'react';
import { CustomCakeBuilder } from '../components/CustomCakeBuilder';
import { motion } from 'motion/react';

export const CustomOrder = () => {
  return (
    <div className="min-h-screen bg-cream pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-chocolate mb-4">Maxsus Buyurtma</h1>
          <p className="text-chocolate/60 max-w-2xl mx-auto">
            O'zingiz xohlagan tortni yarating. Biz sizning tasavvuringizdagi shirinlikni haqiqatga aylantiramiz.
          </p>
        </motion.div>
        
        <CustomCakeBuilder />
      </div>
    </div>
  );
};
