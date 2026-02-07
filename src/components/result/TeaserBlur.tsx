'use client';

interface TeaserBlurProps {
    children: React.ReactNode;
    isUnlocked: boolean;
}

export function TeaserBlur({ children, isUnlocked }: TeaserBlurProps) {
    return (
        <div className="relative">
            <div className={isUnlocked ? '' : 'filter blur-md select-none pointer-events-none opacity-50 transition-all duration-500'}>
                {children}
            </div>

            {!isUnlocked && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-b from-transparent to-white/80">
                    {/* Content overlay is handled by parent container */}
                </div>
            )}
        </div>
    );
}
