'use client';

import { motion } from 'framer-motion';
import { QuestionOption } from '@/types';

interface OptionCardProps {
    option: QuestionOption;
    selected: boolean;
    onSelect: () => void;
    showImage?: boolean;
    compact?: boolean;
    index?: number;
}

const springTap = {
    type: 'spring' as const,
    stiffness: 400,
    damping: 25,
};

export function OptionCard({ option, selected, onSelect, showImage = false, compact = false, index = 0 }: OptionCardProps) {
    return (
        <motion.button
            type="button"
            onClick={onSelect}
            className={`option-card w-full flex flex-col items-center ${compact ? 'gap-2 p-3' : 'gap-4'} text-center group ${selected ? 'selected' : ''}`}
            whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            whileTap={{ scale: 0.97, transition: springTap }}
            layout
        >
            {/* Checkmark for selected state */}
            {selected && (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                    className={`absolute ${compact ? 'top-2 right-2 w-5 h-5' : 'top-3 right-3 w-7 h-7'} bg-xeroso-orange rounded-full flex items-center justify-center z-10 shadow-orange`}
                >
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                </motion.div>
            )}

            {/* Image Area */}
            {showImage && (
                <div className={`w-full aspect-square rounded-[24px] overflow-hidden bg-gray-100 transition-all duration-300 ${selected ? 'opacity-100 ring-2 ring-xeroso-orange/20' : 'opacity-90 group-hover:opacity-100'}`}>
                    {option.image ? (
                        <img src={option.image} alt={option.label} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200">
                            <span className="text-4xl grayscale grayscale-opacity-50">{option.emoji || '\uD83E\uDDF4'}</span>
                        </div>
                    )}
                </div>
            )}

            {!showImage && option.emoji && (
                <motion.div
                    className={`${compact ? 'w-11 h-11 text-xl' : 'w-14 h-14 text-2xl'} rounded-full flex items-center justify-center shadow-sm transition-colors duration-300 ${selected ? 'bg-[#FFF1EB]' : 'bg-cream-warm'}`}
                    animate={selected ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    {option.emoji}
                </motion.div>
            )}

            <div className="flex flex-col gap-0.5 items-center">
                <h3 className={`font-poppins font-bold ${compact ? 'text-sm' : 'text-base'} text-charcoal tracking-tight leading-tight`}>
                    {option.label}
                </h3>
                {option.subtitle && (
                    <p className={`${compact ? 'text-[10px]' : 'text-xs'} text-xeroso-gray font-medium leading-relaxed`}>
                        {option.subtitle}
                    </p>
                )}
            </div>
        </motion.button>
    );
}

interface MultiOptionCardProps extends OptionCardProps {
    onToggle: () => void;
}

export function MultiOptionCard({ option, selected, onToggle }: MultiOptionCardProps) {
    return (
        <motion.button
            type="button"
            onClick={onToggle}
            className={`option-card w-full flex items-center gap-4 text-left ${selected ? 'selected' : ''}`}
            whileHover={{ x: 4, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            whileTap={{ scale: 0.97, transition: springTap }}
            layout
        >
            <motion.div
                className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${selected ? 'bg-xeroso-orange border-xeroso-orange shadow-orange' : 'border-gray-soft bg-white'}`}
                animate={selected ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                transition={{ duration: 0.2 }}
            >
                {selected && (
                    <motion.svg
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                        className="w-4 h-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </motion.svg>
                )}
            </motion.div>

            {option.emoji && (
                <span className="text-2xl flex-shrink-0">{option.emoji}</span>
            )}

            <div className="flex flex-col">
                <h3 className="font-poppins font-bold text-base text-charcoal">
                    {option.label}
                </h3>
                {option.subtitle && (
                    <p className="text-xs text-xeroso-gray">{option.subtitle}</p>
                )}
            </div>
        </motion.button>
    );
}
