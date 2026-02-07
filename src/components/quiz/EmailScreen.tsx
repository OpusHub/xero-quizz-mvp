'use client';

import { motion } from 'framer-motion';
import { useQuiz } from '@/contexts/QuizContext';
import { useState } from 'react';

export function EmailScreen() {
    const { currentQuestion, answers, setAnswer, currentStep, submitQuiz } = useQuiz();
    const [email, setEmail] = useState((answers.P7 as string) || '');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!currentQuestion || currentQuestion.type !== 'email') {
        return null;
    }

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setEmail(value);
        setAnswer('P7', value);
    };

    const validateEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleSubmit = async () => {
        if (!validateEmail(email) || isSubmitting) return;

        setIsSubmitting(true);
        try {
            await submitQuiz();
            window.location.href = '/result';
        } catch (error) {
            console.error('Submission failed:', error);
            setIsSubmitting(false);
        }
    };

    return (
        <motion.div
            key={currentStep}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full flex flex-col items-center pt-4"
        >
            {/* Character Illustration */}
            <div className="relative mb-6">
                <div className="w-24 h-24 rounded-full bg-[#FFE8D1] border-4 border-white shadow-card flex items-center justify-center overflow-hidden">
                    <div className="text-5xl mb-[-6px]">🧔</div>
                </div>
            </div>

            <div className="text-center mb-6 max-w-sm">
                <h1 className="text-2xl leading-tight font-poppins font-extrabold text-charcoal mb-3 flex flex-col items-center gap-1.5">
                    <span className="text-2xl">🎯</span>
                    Seu Perfume Ideal Está Pronto!
                </h1>
                <p className="text-sm text-xeroso-gray leading-relaxed px-4">
                    Analisamos suas respostas e encontramos <span className="text-xeroso-orange font-bold font-poppins">5 fragrâncias perfeitas</span> para o seu perfil olfativo.
                </p>
            </div>

            {/* Email Card Container */}
            <div className="w-full max-w-[420px] bg-white rounded-[24px] p-6 shadow-highlight border border-gray-100 mb-6">
                <div className="relative mb-4">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-xl opacity-40">
                        ✉️
                    </div>
                    <input
                        type="email"
                        value={email}
                        onChange={handleEmailChange}
                        placeholder="Digite seu melhor e-mail..."
                        className="input-field pl-14 h-14 border-none shadow-none focus:ring-0 bg-gray-50/50"
                        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                    />
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={!validateEmail(email) || isSubmitting}
                    className="btn-primary w-full shadow-interaction"
                >
                    {isSubmitting ? (
                        <span className="flex items-center gap-2 justify-center">
                            <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            PROCESSANDO...
                        </span>
                    ) : (
                        <span className="flex items-center gap-2 justify-center tracking-tight">
                            VER MEUS PERFUMES AGORA <span className="text-xl">→</span>
                        </span>
                    )}
                </button>
            </div>

            {/* Footer Value Props */}
            <div className="flex flex-wrap justify-center gap-6 text-[10px] font-bold text-xeroso-gray uppercase tracking-widest">
                <div className="flex items-center gap-2">
                    <span className="text-xeroso-green text-xs">✓</span>
                    Resultado instantâneo
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-xeroso-green text-xs">✓</span>
                    Sem spam
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-xeroso-orange text-xs">🔒</span>
                    Dados 100% seguros
                </div>
            </div>
        </motion.div>
    );
}
