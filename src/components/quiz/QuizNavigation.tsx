'use client';

import { motion } from 'framer-motion';
import { useQuiz } from '@/contexts/QuizContext';

interface QuizNavigationProps {
    onNext: () => void;
    onPrev: () => void;
    canProceed: boolean;
    showBack: boolean;
    isLastStep?: boolean;
    isSubmitting?: boolean;
}

export function QuizNavigation({
    onNext,
    onPrev,
    canProceed,
    showBack,
    isSubmitting = false
}: QuizNavigationProps) {
    const { currentQuestion } = useQuiz();

    // Hide navigation on email step (P7) as it has its own centered UI
    if (currentQuestion?.id === 'P7') return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-20 pointer-events-none safe-bottom">
            {/* Glass background bar */}
            <div className="glass-nav border-t border-white/20 p-6 pointer-events-auto">
                <div className="max-w-md w-full mx-auto flex items-center justify-between">
                    <div className="flex-1">
                        {showBack && (
                            <motion.button
                                type="button"
                                onClick={onPrev}
                                className="px-8 py-4 rounded-full border border-gray-soft bg-white text-charcoal font-bold text-sm shadow-card flex items-center gap-2 hover:bg-gray-50 transition-all"
                                whileTap={{ scale: 0.97 }}
                                whileHover={{ x: -2 }}
                            >
                                {'\u2190'} Voltar
                            </motion.button>
                        )}
                    </div>

                    <div className="flex-1 flex justify-end">
                        <motion.button
                            type="button"
                            onClick={onNext}
                            disabled={!canProceed || isSubmitting}
                            className="btn-primary min-w-[140px] px-8 h-14 rounded-full flex items-center justify-center gap-2 group shadow-interaction"
                            whileHover={canProceed ? { scale: 1.02 } : {}}
                            whileTap={canProceed ? { scale: 0.97 } : {}}
                        >
                            {isSubmitting ? (
                                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                <>
                                    Próxima <span className="group-hover:translate-x-1 transition-transform">{'\u2192'}</span>
                                </>
                            )}
                        </motion.button>
                    </div>
                </div>
            </div>
        </div>
    );
}
