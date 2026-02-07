'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useQuiz } from '@/contexts/QuizContext';
import { OptionCard } from './OptionCard';

const springTransition = {
    type: 'spring' as const,
    stiffness: 350,
    damping: 30,
    mass: 0.8,
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.06,
            delayChildren: 0.1,
        },
    },
    exit: {
        opacity: 0,
        transition: { duration: 0.15 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.97 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: springTransition,
    },
};

const titleVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { ...springTransition, delay: 0.05 },
    },
};

export function QuestionScreen() {
    const { currentQuestion, answers, setAnswer, currentStep } = useQuiz();

    if (!currentQuestion || currentQuestion.type === 'email') {
        return null;
    }

    const questionId = currentQuestion.id as keyof typeof answers;
    const currentAnswer = answers[questionId];
    const showImage = currentStep === 1;
    // P5 has long subtitles — keep single column. Everything else without images → 2 columns
    const useGrid = !showImage && currentQuestion.id !== 'P5';

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={springTransition}
                className="px-4 py-4 pb-24"
            >
                <div className="max-w-md mx-auto">
                    {/* Title with spring animation */}
                    <motion.div
                        variants={titleVariants}
                        initial="hidden"
                        animate="visible"
                        className="mb-5"
                    >
                        <h1 className="text-2xl font-poppins font-bold text-charcoal mb-2">
                            {currentQuestion.title}
                        </h1>
                        {currentQuestion.subtitle && (
                            <p className="text-xeroso-gray text-sm leading-relaxed">
                                {currentQuestion.subtitle}
                            </p>
                        )}
                    </motion.div>

                    {/* Options with stagger animation */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className={useGrid ? "grid grid-cols-2 gap-3" : "space-y-3"}
                    >
                        {currentQuestion.options?.map((option, index) => (
                            <motion.div key={option.id} variants={itemVariants}>
                                <OptionCard
                                    option={option}
                                    selected={
                                        currentQuestion.type === 'multiple'
                                            ? Array.isArray(currentAnswer) && currentAnswer.includes(option.id)
                                            : currentAnswer === option.id
                                    }
                                    onSelect={() => {
                                        if (currentQuestion.type === 'multiple') {
                                            const current = Array.isArray(currentAnswer) ? currentAnswer : [];
                                            const newValue = current.includes(option.id)
                                                ? current.filter(id => id !== option.id)
                                                : [...current, option.id];
                                            setAnswer(questionId, newValue);
                                        } else {
                                            setAnswer(questionId, option.id);
                                        }
                                    }}
                                    showImage={showImage}
                                    compact={useGrid}
                                    index={index}
                                />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
