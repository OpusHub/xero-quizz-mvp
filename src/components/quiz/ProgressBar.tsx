'use client';

import { useQuiz } from '@/contexts/QuizContext';

interface ProgressBarProps {
    progress: number;
    currentStep: number;
    totalSteps: number;
}

export function ProgressBar({ progress, currentStep, totalSteps }: ProgressBarProps) {
    const { currentQuestion } = useQuiz();

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold tracking-widest text-xeroso-orange uppercase">
                    {currentQuestion?.category || 'PERFIL'}
                </span>
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                    {currentStep + 1} de {totalSteps}
                </span>
            </div>
            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}
