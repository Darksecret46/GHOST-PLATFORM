"use client"
import { motion, AnimatePresence } from 'framer-motion';
import { Coins, X } from 'lucide-react';
import { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  coinsAwarded: number;
}

export default function SuccessModal({ isOpen, onClose, coinsAwarded }: SuccessModalProps) {
  useEffect(() => {
    if (isOpen) {
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
      new Audio('/sounds/coin.mp3').play().catch(() => {});
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white rounded-[3rem] p-10 text-center shadow-2xl max-w-sm border-4 border-indigo-50 relative">
            <button onClick={onClose} className="absolute top-6 right-6 text-slate-300"><X size={24}/></button>
            <div className="bg-yellow-400 w-20 h-20 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-xl shadow-yellow-200">
              <Coins size={40} className="text-white" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-2">Success!</h2>
            <div className="bg-indigo-50 rounded-2xl py-6 mb-6">
              <span className="text-5xl font-black text-indigo-600">+{coinsAwarded}</span>
              <p className="text-xs font-bold text-indigo-400 uppercase mt-1 tracking-widest">Coins Credited</p>
            </div>
            <button onClick={onClose} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest">Done</button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
