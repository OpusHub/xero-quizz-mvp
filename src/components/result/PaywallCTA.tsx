'use client';

import { motion } from 'framer-motion';

interface PaywallCTAProps {
    price: number;
    onPay: () => void;
    isVip?: boolean;
}

const springTransition = {
    type: 'spring' as const,
    stiffness: 300,
    damping: 25,
};

export function PaywallCTA({ price, onPay, isVip = false }: PaywallCTAProps) {
    const features = isVip
        ? [
            'Credencial Fundador exclusiva',
            '5 perfumes selecionados (top rated)',
            'Guia de ocasiões + notas olfativas',
            'Links com descontos exclusivos',
            'Acesso vitalício + futuras atualizações',
        ]
        : [
            '5 perfumes selecionados (top rated)',
            'Guia de ocasiões de uso',
            'Links com descontos exclusivos',
            'Acesso vitalício ao seu guia',
        ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={springTransition}
            className="relative w-full max-w-[500px] mx-auto"
        >
            {/* Inner Content Card - Glass effect */}
            <div className={`${isVip ? 'glass-dark text-white' : 'glass-thick'} rounded-[28px] overflow-hidden text-center relative z-10 p-6 md:p-10`}>
                {/* VIP crown accent */}
                {isVip && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400" />
                )}

                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, ...springTransition }}
                    className="mb-6 flex flex-col items-center"
                >
                    <motion.div
                        className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4 shadow-sm ${isVip ? 'bg-amber-900/30 border border-amber-400/30' : 'bg-cream-warm border border-orange-50'}`}
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        {isVip ? '\uD83D\uDC51' : '\uD83D\uDD12'}
                    </motion.div>
                    <h3 className={`text-xl md:text-2xl font-poppins font-black leading-tight uppercase tracking-tight ${isVip ? 'text-white' : 'text-charcoal'}`}>
                        {isVip ? 'SEJA UM FUNDADOR XERO!' : 'DESBLOQUEIE SEU RESULTADO COMPLETO'}
                    </h3>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col items-center gap-2 mb-8"
                >
                    <div className="flex items-center gap-3">
                        <span className={`text-lg line-through font-bold ${isVip ? 'text-gray-400' : 'text-gray-400'}`}>R$ 29,90</span>
                        <span className="bg-xeroso-orange text-white text-[10px] font-black px-2 py-1 rounded shadow-sm">65% OFF</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                        <span className={`text-xl font-bold ${isVip ? 'text-white' : 'text-charcoal'}`}>R$</span>
                        <span className={`text-5xl font-poppins font-black tracking-tight ${isVip ? 'text-white' : 'text-charcoal'}`}>
                            {price.toFixed(2).replace('.', ',')}
                        </span>
                    </div>
                </motion.div>

                <ul className="grid grid-cols-1 gap-3 text-left mb-8 max-w-xs mx-auto">
                    {features.map((feature, i) => (
                        <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 + i * 0.06 }}
                            className="flex items-start gap-3"
                        >
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] ${isVip ? 'bg-amber-400/20 text-amber-400 border border-amber-400/30' : 'bg-orange-50 text-xeroso-orange border border-orange-100'}`}>
                                {'\u2713'}
                            </span>
                            <span className={`text-sm font-medium leading-tight ${isVip ? 'text-gray-300' : 'text-xeroso-gray'}`}>
                                {feature}
                            </span>
                        </motion.li>
                    ))}
                </ul>

                <motion.button
                    onClick={onPay}
                    className={`w-full h-16 font-poppins font-bold text-base rounded-button flex items-center justify-center gap-2 mb-6 relative overflow-hidden ${isVip ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-charcoal shadow-lg' : 'btn-primary shadow-interaction'}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    animate={{ boxShadow: ['0 4px 20px rgba(255,107,53,0.3)', '0 8px 30px rgba(255,107,53,0.5)', '0 4px 20px rgba(255,107,53,0.3)'] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    {isVip ? 'GARANTIR ACESSO VIP' : 'PAGAR E VER TUDO'} <span className="ml-1">{'\u2192'}</span>
                </motion.button>

                <div className={`flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest ${isVip ? 'text-gray-500' : 'text-gray-300'}`}>
                    <span className="text-base">{'\uD83D\uDEE1\uFE0F'}</span>
                    Seguro pelo Mercado Pago
                </div>
            </div>

            {/* Decorative Blurred elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[120%] bg-gradient-to-b from-transparent via-white/50 to-white/90 -z-[1] blur-xl"></div>
        </motion.div>
    );
}
