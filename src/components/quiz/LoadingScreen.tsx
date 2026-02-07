'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const FUN_FACTS = [
    'Notas de fundo duram mais de 6 horas.',
    'O olfato é o sentido mais ligado à memória.',
    'Um perfume pode ter até 300 ingredientes.',
    'A França produz 30% dos perfumes do mundo.',
    'Perfumes reagem diferente em cada pele.',
    'O âmbar cinzento é mais caro que ouro.',
    'Seu perfume muda ao longo do dia.',
];

const LOADING_STAGES = [
    { text: 'Destilando as melhores notas para você...', icon: '\uD83C\uDF3F' },
    { text: 'Cruzando famílias olfativas...', icon: '\uD83E\uDDEA' },
    { text: 'Selecionando fragrâncias perfeitas...', icon: '\uD83D\uDC8E' },
    { text: 'Finalizando sua curadoria exclusiva...', icon: '\u2728' },
];

interface LoadingScreenProps {
    onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
    const [progress, setProgress] = useState(0);
    const [stageIndex, setStageIndex] = useState(0);
    const [factIndex, setFactIndex] = useState(
        Math.floor(Math.random() * FUN_FACTS.length)
    );

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                const next = prev + Math.random() * 8 + 2;
                if (next >= 100) {
                    clearInterval(interval);
                    setTimeout(onComplete, 800);
                    return 100;
                }
                return next;
            });
        }, 200);

        return () => clearInterval(interval);
    }, [onComplete]);

    useEffect(() => {
        if (progress < 25) setStageIndex(0);
        else if (progress < 50) setStageIndex(1);
        else if (progress < 75) setStageIndex(2);
        else setStageIndex(3);
    }, [progress]);

    useEffect(() => {
        const factInterval = setInterval(() => {
            setFactIndex(prev => (prev + 1) % FUN_FACTS.length);
        }, 3000);
        return () => clearInterval(factInterval);
    }, []);

    return (
        <div className="min-h-screen bg-cream-warm flex flex-col items-center justify-center font-inter px-6">
            {/* Background decorative elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-xeroso-orange/5 rounded-full blur-3xl animate-breathe" />
                <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-xeroso-amber/5 rounded-full blur-3xl animate-breathe" style={{ animationDelay: '1.5s' }} />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="glass-thick rounded-[28px] p-6 md:p-8 max-w-sm w-full text-center relative z-10"
            >
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center justify-center gap-2 mb-6"
                >
                    <div className="w-8 h-8 bg-xeroso-orange rounded-lg flex items-center justify-center text-white text-sm shadow-orange">
                        {'\uD83E\uDDF4'}
                    </div>
                    <span className="font-poppins font-bold text-xl text-charcoal">Xero!</span>
                </motion.div>

                {/* Fox Avatar with glass circle */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
                    className="relative mx-auto mb-6"
                >
                    <div className="w-28 h-28 rounded-full bg-charcoal/90 flex items-center justify-center mx-auto overflow-hidden shadow-interaction">
                        <motion.span
                            className="text-6xl"
                            animate={{ rotate: [0, -5, 5, 0] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                        >
                            {'\uD83E\uDD8A'}
                        </motion.span>
                    </div>
                    {/* Floating perfume icon */}
                    <motion.div
                        className="absolute -top-1 -right-1 w-10 h-10 glass rounded-full shadow-card flex items-center justify-center"
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <span className="text-lg">{'\uD83E\uDDF4'}</span>
                    </motion.div>
                    {/* Sparkle indicators */}
                    <motion.div
                        className="absolute top-2 -left-3 text-xeroso-orange text-sm"
                        animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                    >
                        {'\u2728'}
                    </motion.div>
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-2xl font-poppins font-bold text-charcoal mb-2 leading-tight"
                >
                    Mr. Xeroso está<br />analisando seu faro...
                </motion.h1>

                {/* Stage Text */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={stageIndex}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center justify-center gap-2 mb-6"
                    >
                        <span className="text-lg">{LOADING_STAGES[stageIndex].icon}</span>
                        <p className="text-sm text-xeroso-gray">
                            {LOADING_STAGES[stageIndex].text}
                        </p>
                    </motion.div>
                </AnimatePresence>

                {/* Progress Bar */}
                <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold tracking-widest text-xeroso-orange uppercase">
                            CALCULANDO AFINIDADE
                        </span>
                        <motion.span
                            className="text-sm font-bold text-charcoal font-poppins"
                            key={Math.round(progress)}
                        >
                            {Math.round(progress)}%
                        </motion.span>
                    </div>
                    <div className="progress-bar">
                        <motion.div
                            className="progress-fill"
                            style={{ width: `${progress}%` }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                        />
                    </div>
                </div>

                {/* Fun Fact */}
                <AnimatePresence mode="wait">
                    <motion.p
                        key={factIndex}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.3 }}
                        className="text-xs text-xeroso-gray/60 italic leading-relaxed"
                    >
                        {'\uD83D\uDCA1'} {FUN_FACTS[factIndex]}
                    </motion.p>
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
