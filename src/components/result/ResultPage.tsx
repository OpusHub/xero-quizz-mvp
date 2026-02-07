'use client';

import { useQuiz } from '@/contexts/QuizContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArchetypeCard } from '@/components/result/ArchetypeCard';
import { PerfumeGrid } from '@/components/result/PerfumeGrid';
import { WaitlistForm } from '@/components/result/WaitlistForm';
import { TeaserBlur } from '@/components/result/TeaserBlur';
import { PaywallCTA } from '@/components/result/PaywallCTA';
import { VIPBadge } from '@/components/result/VIPBadge';
import { Footer } from '@/components/Footer';
import { getArchetype } from '@/lib/archetypes';
import { WaitlistSubmission } from '@/types';
import { trackEvent } from '@/lib/tracking';

export default function ResultPage() {
    const {
        isComplete,
        arquetipo,
        version,
        perfumes,
        email,
        submissionId
    } = useQuiz();

    const router = useRouter();
    const [unlockState, setUnlockState] = useState<'locked' | 'paid' | 'waitlist_joined'>('locked');
    const [vipNumber, setVipNumber] = useState<number | undefined>(undefined);
    const [waitlistPosition, setWaitlistPosition] = useState<number | undefined>(undefined);

    // Redirect if no result data
    useEffect(() => {
        if (!isComplete || !arquetipo || !version) {
            const timeout = setTimeout(() => {
                if (!isComplete || !arquetipo || !version) {
                    router.push('/');
                }
            }, 500);
            return () => clearTimeout(timeout);
        }
    }, [isComplete, arquetipo, version, router]);

    if (!isComplete || !arquetipo || !version) return (
        <div className="min-h-screen bg-cream-warm flex items-center justify-center">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="h-8 w-8 text-xeroso-orange text-2xl"
            >
                {'\uD83E\uDDF4'}
            </motion.div>
        </div>
    );

    const archetypeData = getArchetype(arquetipo);

    const handleWaitlistSubmit = async (data: WaitlistSubmission) => {
        try {
            const response = await fetch('/api/waitlist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...data, is_vip: version === 'D' }),
            });

            if (response.ok) {
                const result = await response.json();
                setUnlockState('waitlist_joined');
                if (version === 'D') {
                    trackEvent('vip_profile_completed', { version, vip_number: result.vip_number });
                    trackEvent('vip_result_unlocked', { version });
                } else if (version === 'C') {
                    trackEvent('waitlist_joined', { version, position: result.position });
                    trackEvent('result_unlocked', { version });
                } else {
                    trackEvent('form_submitted', { version });
                    trackEvent('result_viewed', { version });
                }
                if (result.position) {
                    setWaitlistPosition(result.position);
                }
                if (result.vip_number) {
                    setVipNumber(result.vip_number);
                }
            }
        } catch (error) {
            console.error('Waitlist submission failed:', error);
        }
    };

    const handlePayment = async (isVip: boolean = false) => {
        try {
            trackEvent(isVip ? 'vip_payment_initiated' : 'payment_initiated', { version });

            const response = await fetch('/api/payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ submissionId, version }),
            });

            const data = await response.json();
            window.open(data.payment_url, '_blank');

            if (data.mock_approved) {
                trackEvent(isVip ? 'vip_payment_completed' : 'payment_completed', { version });
                setUnlockState('paid');
            }
        } catch (error) {
            console.error('Payment failed:', error);
        }
    };

    const handleAffiliateClick = (perfumeId: string) => {
        trackEvent('affiliate_click', { perfume_id: perfumeId, version });
    };

    const ResultHeader = () => (
        <header className="glass-nav px-6 py-4 flex items-center justify-between sticky top-0 z-50 safe-top safe-x">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-xeroso-orange rounded-lg flex items-center justify-center text-sm text-white shadow-orange">
                    {'\uD83E\uDDF4'}
                </div>
                <span className="font-poppins font-black text-xl text-charcoal tracking-tight">Xero!</span>
            </div>

            <nav className="hidden md:flex items-center gap-8">
                <button className="text-[10px] font-black tracking-widest text-gray-400 uppercase hover:text-xeroso-orange transition-colors">DASHBOARD</button>
                <button className="text-[10px] font-black tracking-widest text-gray-400 uppercase hover:text-xeroso-orange transition-colors">HISTÓRICO</button>
                <button
                    onClick={() => router.push('/quiz')}
                    className="px-5 py-2 rounded-full bg-cream-warm text-xeroso-orange text-[10px] font-black tracking-widest uppercase border border-orange-100/50 hover:bg-orange-50 transition-all"
                >
                    Refazer Quiz
                </button>
            </nav>

            <button className="md:hidden text-charcoal p-2 rounded-full hover:bg-gray-50/50 transition-colors">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
        </header>
    );

    const MainLayout = ({ children, hideHeader = false }: { children: React.ReactNode, hideHeader?: boolean }) => (
        <div className="min-h-screen bg-[#FBFBFB] flex flex-col font-inter">
            {!hideHeader && <ResultHeader />}
            <main className="flex-grow w-full max-w-6xl mx-auto px-6 py-8 md:py-16">
                {children}
            </main>
            <Footer />
        </div>
    );

    // --- RENDER LOGIC BASED ON VERSION ---

    // VERSION A: Email -> Waitlist -> Result (Free)
    if (version === 'A') {
        if (unlockState === 'waitlist_joined') {
            return (
                <MainLayout>
                    <ArchetypeCard archetype={archetypeData} />
                    <PerfumeGrid perfumes={perfumes} onAffiliateClick={handleAffiliateClick} />
                </MainLayout>
            );
        }

        return (
            <MainLayout hideHeader>
                <div className="max-w-md mx-auto py-12 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl font-poppins font-black text-charcoal mb-4"
                    >
                        Quase lá! {'\uD83C\uDF81'}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15 }}
                        className="text-xeroso-gray mb-10 leading-relaxed"
                    >
                        Complete seu cadastro para desbloquear sua análise personalizada gratuitamente.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="glass-thick p-8 rounded-[32px] text-left"
                    >
                        <WaitlistForm
                            email={email}
                            onComplete={handleWaitlistSubmit}
                            ctaText="DESBLOQUEAR AGORA \u2192"
                        />
                    </motion.div>
                </div>
            </MainLayout>
        );
    }

    // VERSION B: Email -> Teaser -> Pay (9.90) -> Result
    if (version === 'B') {
        if (unlockState === 'paid') {
            return (
                <MainLayout>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-xeroso-orange/10 text-xeroso-orange px-6 py-3 rounded-full text-[10px] font-black tracking-[0.2em] uppercase text-center mb-8"
                    >
                        ACESSO PREMIUM DESBLOQUEADO
                    </motion.div>
                    <ArchetypeCard archetype={archetypeData} />
                    <PerfumeGrid perfumes={perfumes} onAffiliateClick={handleAffiliateClick} />
                </MainLayout>
            );
        }

        return (
            <MainLayout hideHeader>
                <div className="relative">
                    <TeaserBlur isUnlocked={false}>
                        <ArchetypeCard archetype={archetypeData} />
                        <div className="opacity-20 pointer-events-none select-none">
                            <PerfumeGrid perfumes={perfumes} onAffiliateClick={() => { }} />
                        </div>
                    </TeaserBlur>

                    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-charcoal/10 backdrop-blur-[2px]">
                        <PaywallCTA
                            price={9.90}
                            onPay={() => handlePayment(false)}
                        />
                    </div>
                </div>
            </MainLayout>
        );
    }

    // VERSION C: Email -> Teaser -> Waitlist -> Result (Free)
    if (version === 'C') {
        if (unlockState === 'waitlist_joined') {
            return (
                <MainLayout>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-[#E6FFFA] text-[#2C7A7B] px-6 py-3 rounded-full text-[10px] font-black tracking-[0.2em] uppercase text-center mb-8 border border-[#B2F5EA]"
                    >
                        {'\uD83C\uDF89'} BEM-VINDO À WAITLIST{waitlistPosition ? ` - POSIÇÃO #${waitlistPosition}` : ''} - ACESSO LIBERADO
                    </motion.div>
                    <ArchetypeCard archetype={archetypeData} />
                    <PerfumeGrid perfumes={perfumes} onAffiliateClick={handleAffiliateClick} />
                </MainLayout>
            );
        }

        return (
            <MainLayout hideHeader>
                <div className="relative">
                    <TeaserBlur isUnlocked={false}>
                        <ArchetypeCard archetype={archetypeData} />
                        <div className="opacity-20 pointer-events-none select-none">
                            <PerfumeGrid perfumes={perfumes} onAffiliateClick={() => { }} />
                        </div>
                    </TeaserBlur>

                    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-charcoal/10 backdrop-blur-[2px]">
                        <motion.div
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                            className="glass-thick rounded-[32px] p-10 max-w-sm w-full text-center"
                        >
                            <motion.div
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2 }}
                                className="w-16 h-16 bg-cream-warm rounded-full flex items-center justify-center text-3xl mx-auto mb-6"
                            >
                                {'\uD83C\uDF81'}
                            </motion.div>
                            <h3 className="text-xl font-poppins font-black text-charcoal mb-4 uppercase leading-tight">
                                Entre na Waitlist e veja seu resultado
                            </h3>
                            <p className="text-xs text-xeroso-gray mb-8 leading-relaxed">
                                Estamos selecionando 50 pessoas por dia para testar a plataforma gratuitamente.
                            </p>
                            <WaitlistForm
                                email={email}
                                onComplete={handleWaitlistSubmit}
                                ctaText="ENTRAR NA WAITLIST GRÁTIS \u2192"
                            />
                        </motion.div>
                    </div>
                </div>
            </MainLayout>
        );
    }

    // VERSION D: Email -> Teaser -> Pay VIP -> Waitlist -> VIP Result
    if (version === 'D') {
        if (unlockState === 'waitlist_joined') {
            return (
                <MainLayout>
                    <div className="flex flex-col items-center mb-8">
                        <VIPBadge number={vipNumber || 42} />
                    </div>
                    <ArchetypeCard archetype={archetypeData} />
                    <PerfumeGrid perfumes={perfumes} onAffiliateClick={handleAffiliateClick} />
                </MainLayout>
            );
        }

        if (unlockState === 'paid') {
            return (
                <MainLayout hideHeader>
                    <div className="max-w-md mx-auto py-12 text-center">
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                            className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-sm"
                        >
                            {'\uD83D\uDC51'}
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-3xl font-poppins font-black text-charcoal mb-4 uppercase"
                        >
                            Bem-vindo(a) Fundador(a)!
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-xeroso-gray mb-10 leading-relaxed px-6"
                        >
                            Pagamento aprovado. Agora, complete seu perfil VIP para gerar sua credencial oficial.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="glass-thick p-8 rounded-[32px] text-left"
                        >
                            <WaitlistForm
                                email={email}
                                onComplete={handleWaitlistSubmit}
                                ctaText="GERAR CREDENCIAL VIP \u2192"
                            />
                        </motion.div>
                    </div>
                </MainLayout>
            );
        }

        return (
            <MainLayout hideHeader>
                <div className="relative">
                    <TeaserBlur isUnlocked={false}>
                        <ArchetypeCard archetype={archetypeData} />
                        <div className="opacity-10 pointer-events-none select-none blur-md">
                            <PerfumeGrid perfumes={perfumes} onAffiliateClick={() => { }} />
                        </div>
                    </TeaserBlur>

                    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-charcoal/10 backdrop-blur-[2px]">
                        <PaywallCTA
                            price={9.90}
                            onPay={() => handlePayment(true)}
                            isVip={true}
                        />
                    </div>
                </div>
            </MainLayout>
        );
    }

    return null;
}
