'use client';

import { motion } from 'framer-motion';

interface VIPBadgeProps {
    number?: number;
}

export function VIPBadge({ number }: VIPBadgeProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="relative"
        >
            {/* Main VIP Card */}
            <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2C2C2C] rounded-[24px] p-6 md:p-8 shadow-interaction border border-white/5 text-center min-w-[280px]">
                {/* Gold accent line */}
                <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

                {/* Crown icon */}
                <motion.div
                    className="w-16 h-16 bg-amber-400/10 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 border border-amber-400/20"
                    animate={{ rotate: [0, -3, 3, 0] }}
                    transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                >
                    {'\uD83D\uDC51'}
                </motion.div>

                {/* VIP Label */}
                <p className="text-[10px] font-black tracking-[0.3em] text-amber-400 uppercase mb-2">
                    FUNDADOR VERIFICADO
                </p>

                {/* VIP Number */}
                <h2 className="text-3xl font-poppins font-black text-white mb-1">
                    #{number || 'VIP'}
                </h2>

                {/* Separator */}
                <div className="w-12 h-[1px] bg-amber-400/30 mx-auto my-3" />

                {/* Badge text */}
                <p className="text-xs text-gray-400 font-medium">
                    Membro Xero! Founders Club
                </p>

                {/* Shine effect */}
                <div className="absolute inset-0 rounded-[24px] overflow-hidden pointer-events-none">
                    <motion.div
                        className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12"
                        animate={{ left: ['-100%', '200%'] }}
                        transition={{ duration: 3, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
                    />
                </div>
            </div>
        </motion.div>
    );
}
