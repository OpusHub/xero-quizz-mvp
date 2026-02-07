'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { QuizAnswers, ArchetypeId, TestVersion, Perfume } from '@/types';
import { QUESTIONS } from '@/lib/questions';
import { trackEvent } from '@/lib/tracking';

interface QuizState {
    currentStep: number;
    answers: Partial<QuizAnswers>;
    isComplete: boolean;
    arquetipo: ArchetypeId | null;
    version: TestVersion | null;
    perfumes: Perfume[];
    submissionId: string | null;
    email: string;
}

interface QuizContextValue extends QuizState {
    setAnswer: (questionId: keyof QuizAnswers, value: string | string[]) => void;
    nextStep: () => void;
    prevStep: () => void;
    goToStep: (step: number) => void;
    submitQuiz: () => Promise<void>;
    resetQuiz: () => void;
    setState: React.Dispatch<React.SetStateAction<QuizState>>;
    setVersion: (version: TestVersion) => void;
    canProceed: boolean;
    progress: number;
    totalSteps: number;
    currentQuestion: typeof QUESTIONS[0] | null;
}

const initialState: QuizState = {
    currentStep: 0,
    answers: {},
    isComplete: false,
    arquetipo: null,
    version: null,
    perfumes: [],
    submissionId: null,
    email: '',
};

const QuizContext = createContext<QuizContextValue | null>(null);

export function QuizProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<QuizState>(initialState);
    const [isRestored, setIsRestored] = useState(false);

    // Load from localStorage on mount
    React.useEffect(() => {
        const savedState = localStorage.getItem('xero_quiz_state');
        if (savedState) {
            try {
                const parsed = JSON.parse(savedState);
                setState(prev => ({ ...prev, ...parsed }));
            } catch (e) {
                console.error('Failed to parse saved state', e);
            }
        }
        setIsRestored(true);
    }, []);

    // Save to localStorage whenever state changes
    React.useEffect(() => {
        if (isRestored && state.answers) {
            localStorage.setItem('xero_quiz_state', JSON.stringify(state));
        }
    }, [state, isRestored]);

    const totalSteps = QUESTIONS.length;
    const currentQuestion = QUESTIONS[state.currentStep] || null;

    const canProceed = useCallback(() => {
        if (!currentQuestion) return false;

        const questionId = currentQuestion.id as keyof QuizAnswers;
        const answer = state.answers[questionId];

        if (currentQuestion.type === 'multiple') {
            return Array.isArray(answer) && answer.length > 0;
        }

        if (currentQuestion.type === 'email') {
            const email = state.answers.P7 as string || '';
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        return !!answer;
    }, [currentQuestion, state.answers]);

    const progress = ((state.currentStep + 1) / totalSteps) * 100;

    const setAnswer = useCallback((questionId: keyof QuizAnswers, value: string | string[]) => {
        setState(prev => ({
            ...prev,
            answers: {
                ...prev.answers,
                [questionId]: value,
            },
            email: questionId === 'P7' ? (value as string) : prev.email,
        }));
    }, []);

    const nextStep = useCallback(() => {
        if (state.currentStep < totalSteps - 1) {
            setState(prev => ({
                ...prev,
                currentStep: prev.currentStep + 1,
            }));
        }
    }, [state.currentStep, totalSteps]);

    const prevStep = useCallback(() => {
        if (state.currentStep > 0) {
            setState(prev => ({
                ...prev,
                currentStep: prev.currentStep - 1,
            }));
        }
    }, [state.currentStep]);

    const goToStep = useCallback((step: number) => {
        if (step >= 0 && step < totalSteps) {
            setState(prev => ({
                ...prev,
                currentStep: step,
            }));
        }
    }, [totalSteps]);

    const setVersion = useCallback((version: TestVersion) => {
        setState(prev => ({ ...prev, version }));
    }, []);

    const submitQuiz = useCallback(async () => {
        try {
            const response = await fetch('/api/quiz/complete', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    answers: state.answers,
                    email: state.answers.P7,
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to submit quiz');
            }

            const data = await response.json();

            trackEvent('quiz_completed');
            trackEvent('email_captured', { email: state.answers.P7 });
            trackEvent('version_assigned', { version: data.version });

            const newState = {
                isComplete: true,
                arquetipo: data.arquetipo,
                version: data.version,
                perfumes: data.perfumes,
                submissionId: data.submissionId,
            };

            setState(prev => ({
                ...prev,
                ...newState,
            }));

            localStorage.setItem('xero_quiz_state', JSON.stringify({
                ...state,
                ...newState,
                answers: state.answers,
                email: state.email
            }));

        } catch (error) {
            console.error('Error submitting quiz:', error);
            throw error;
        }
    }, [state]);

    const resetQuiz = useCallback(() => {
        setState(initialState);
        localStorage.removeItem('xero_quiz_state');
    }, []);

    const value: QuizContextValue = {
        ...state,
        setAnswer,
        nextStep,
        prevStep,
        goToStep,
        submitQuiz,
        resetQuiz,
        setState,
        setVersion,
        canProceed: canProceed(),
        progress,
        totalSteps,
        currentQuestion,
    };

    if (!isRestored) return null;

    return (
        <QuizContext.Provider value={value}>
            {children}
        </QuizContext.Provider>
    );
}

export function useQuiz() {
    const context = useContext(QuizContext);
    if (!context) {
        throw new Error('useQuiz must be used within a QuizProvider');
    }
    return context;
}
