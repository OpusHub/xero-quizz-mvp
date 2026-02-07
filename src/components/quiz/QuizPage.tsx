'use client';

import { useQuiz } from '@/contexts/QuizContext';
import { ProgressBar, QuizNavigation, QuestionScreen, EmailScreen } from '@/components/quiz';
import { LoadingScreen } from '@/components/quiz/LoadingScreen';
import { useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { trackEvent } from '@/lib/tracking';

export default function QuizPage() {
    const {
        currentStep,
        totalSteps,
        progress,
        nextStep,
        prevStep,
        canProceed,
        submitQuiz,
        isComplete,
        currentQuestion
    } = useQuiz();

    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showLoading, setShowLoading] = useState(false);
    const hasTrackedStart = useRef(false);

    useEffect(() => {
        if (!hasTrackedStart.current) {
            trackEvent('quiz_started');
            hasTrackedStart.current = true;
        }
    }, []);

    const handleNext = async () => {
        if (isComplete) return;

        if (currentStep === totalSteps - 1) {
            setIsSubmitting(true);
            try {
                await submitQuiz();
                setShowLoading(true);
            } catch (error) {
                console.error('Failed to submit quiz:', error);
                setIsSubmitting(false);
            }
        } else {
            nextStep();
        }
    };

    const handleLoadingComplete = () => {
        router.push('/result');
    };

    if (showLoading) {
        return <LoadingScreen onComplete={handleLoadingComplete} />;
    }

    if (!currentQuestion) return null;

    return (
        <div className="min-h-screen bg-white flex flex-col font-inter safe-top">
            {/* Header with glass effect */}
            <header className="glass-nav px-6 py-4 flex items-center justify-between sticky top-0 z-50 safe-x">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-xeroso-orange rounded-lg flex items-center justify-center text-[10px] text-white shadow-orange">
                        {'\uD83E\uDDF4'}
                    </div>
                    <span className="font-poppins font-bold text-lg text-charcoal">Xero!</span>
                </div>

                <button
                    onClick={() => router.push('/')}
                    className="px-4 py-2 rounded-button border border-gray-soft/80 text-xs font-bold text-xeroso-gray flex items-center gap-2 hover:bg-gray-50/80 transition-colors bg-white/50 backdrop-blur-sm"
                >
                    Sair do Quiz <span className="text-gray-300">{'\u2715'}</span>
                </button>
            </header>

            <div className="flex-grow flex flex-col items-center">
                <div className="w-full max-w-5xl px-4 pt-8">
                    <ProgressBar
                        progress={progress}
                        currentStep={currentStep}
                        totalSteps={totalSteps}
                    />

                    <main className="mt-8 mb-24">
                        {currentQuestion.id === 'P7' ? (
                            <EmailScreen />
                        ) : (
                            <QuestionScreen />
                        )}
                    </main>
                </div>
            </div>

            <QuizNavigation
                onNext={handleNext}
                onPrev={prevStep}
                canProceed={canProceed}
                showBack={currentStep > 0}
                isLastStep={currentStep === totalSteps - 1}
                isSubmitting={isSubmitting}
            />
        </div>
    );
}
