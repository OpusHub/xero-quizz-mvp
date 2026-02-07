'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const springTransition = {
    type: 'spring' as const,
    stiffness: 300,
    damping: 25,
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.2,
        },
    },
};

const fadeUpItem = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: springTransition,
    },
};

export default function Home() {
    return (
        <div className="min-h-screen bg-cream-warm flex flex-col items-center p-4 md:p-8 safe-top safe-bottom">
            {/* Background decorative blobs */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-32 -right-32 w-80 h-80 bg-xeroso-orange/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-xeroso-amber/5 rounded-full blur-3xl" />
            </div>

            {/* Container - Glass card matching design */}
            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ ...springTransition, delay: 0.1 }}
                className="w-full max-w-[450px] bg-white rounded-[32px] shadow-highlight overflow-hidden flex flex-col relative z-10"
            >
                {/* Header */}
                <motion.header
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="px-8 pt-8 pb-4 flex items-center justify-between"
                >
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-xeroso-orange rounded-lg flex items-center justify-center text-white text-sm shadow-orange">
                            {'\uD83E\uDDF4'}
                        </div>
                        <span className="font-poppins font-bold text-xl text-charcoal tracking-tight">Xero!</span>
                    </div>
                    <button className="p-2 rounded-full hover:bg-gray-50 transition-colors">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-charcoal"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                    </button>
                </motion.header>

                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ ...springTransition, delay: 0.4 }}
                    className="px-6 pt-2"
                >
                    <div className="relative aspect-square bg-gradient-to-br from-[#8B9DA7] to-[#6B7F8A] rounded-[28px] overflow-hidden group">
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-[1]" />

                        {/* Fox character */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <motion.span
                                className="text-8xl drop-shadow-2xl"
                                animate={{ y: [0, -8, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                            >
                                {'\uD83E\uDD8A'}
                            </motion.span>
                        </div>

                        {/* Mr. Xeroso Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.8, ...springTransition }}
                            className="absolute bottom-5 right-5 glass rounded-full px-4 py-2 flex items-center gap-2 z-10"
                        >
                            <div className="w-5 h-5 rounded-full bg-xeroso-orange flex items-center justify-center text-[10px] text-white shadow-sm">
                                {'\u2713'}
                            </div>
                            <span className="text-[10px] font-poppins font-bold tracking-widest uppercase text-charcoal">
                                Mr. Xeroso
                            </span>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Content Section */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="px-8 pt-6 pb-8 text-center"
                >
                    <motion.div variants={fadeUpItem} className="inline-flex items-center gap-2 bg-[#FFF1EB] text-xeroso-orange px-3 py-1.5 rounded-full mb-4">
                        <span className="text-xs">{'\u23F1'}</span>
                        <span className="text-[10px] font-bold tracking-widest uppercase">Rápido e Fácil</span>
                    </motion.div>

                    <motion.h1 variants={fadeUpItem} className="text-[32px] leading-[1.1] font-poppins font-bold text-charcoal mb-4">
                        Descubra seu <span className="text-xeroso-orange">perfume ideal</span> em 2 minutos
                    </motion.h1>

                    <motion.p variants={fadeUpItem} className="text-sm text-xeroso-gray leading-relaxed mb-6 px-4">
                        Deixe nosso especialista olfativo, Sr. Xeroso, guiá-lo até sua combinação perfeita com apenas algumas perguntas simples.
                    </motion.p>

                    {/* Feature Grid */}
                    <motion.div variants={fadeUpItem} className="grid grid-cols-2 gap-2.5 mb-6">
                        <motion.div
                            className="bg-[#FFF9F3] p-3 rounded-2xl flex flex-col items-center gap-1.5 justify-center border border-[#FF6633]/5"
                            whileHover={{ scale: 1.03, y: -2 }}
                            transition={springTransition}
                        >
                            <span className="text-xl">{'\uD83D\uDC8E'}</span>
                            <span className="text-[10px] font-bold text-charcoal/80">Curadoria Premium</span>
                        </motion.div>
                        <motion.div
                            className="bg-[#FFF9F3] p-3 rounded-2xl flex flex-col items-center gap-1.5 justify-center border border-[#FF6633]/5"
                            whileHover={{ scale: 1.03, y: -2 }}
                            transition={springTransition}
                        >
                            <span className="text-xl">{'\uD83E\uDDEA'}</span>
                            <span className="text-[10px] font-bold text-charcoal/80">Ciência Olfativa</span>
                        </motion.div>
                    </motion.div>

                    {/* CTA Button */}
                    <motion.div variants={fadeUpItem}>
                        <Link href="/quiz" className="btn-primary w-full flex items-center justify-center gap-3 group">
                            FAZER O TESTE AGORA
                            <motion.span
                                className="text-lg"
                                animate={{ x: [0, 4, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                            >
                                {'\u2192'}
                            </motion.span>
                        </Link>
                    </motion.div>

                    <motion.p variants={fadeUpItem} className="mt-4 text-[10px] font-bold text-gray-400 tracking-widest uppercase">
                        Sem necessidade de cadastro
                    </motion.p>
                </motion.div>
            </motion.div>

            {/* Footer */}
            <motion.footer
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="mt-8 text-center"
            >
                <p className="text-[10px] text-gray-400 font-medium">
                    Xero! {'\u00A9'} {new Date().getFullYear()} {'\u00B7'} Todos os direitos reservados
                </p>
            </motion.footer>
        </div>
    );
}
