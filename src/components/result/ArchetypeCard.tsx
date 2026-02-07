'use client';

import { motion } from 'framer-motion';
import { Archetype } from '@/types';

interface ArchetypeCardProps {
    archetype: Archetype;
}

export function ArchetypeCard({ archetype }: ArchetypeCardProps) {
    return (
        <div className="w-full relative py-8 px-4 md:px-0">
            {/* Mr. Xeroso Seal Badge - Floating on right */}
            <div className="absolute top-10 right-0 hidden md:flex flex-col items-center">
                <div className="relative w-32 h-32 rounded-full border-4 border-[#FFF1EB] flex items-center justify-center p-2 text-center group">
                    <div className="absolute inset-0 rounded-full border border-xeroso-orange/20 border-dashed animate-spin-slow"></div>
                    <div className="flex flex-col items-center justify-center">
                        <span className="text-3xl mb-1">😊</span>
                        <span className="text-[8px] font-bold tracking-[0.2em] text-charcoal/40 uppercase leading-none">SELEÇÃO APROVADA</span>
                        <span className="text-[10px] font-extrabold text-xeroso-orange uppercase">PELO MR. XERO</span>
                    </div>
                </div>
            </div>

            <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 bg-[#FFF1EB] text-xeroso-orange px-4 py-1.5 rounded-full mb-4 shadow-sm">
                    <span className="text-xs">🎯</span>
                    <span className="text-[10px] font-extrabold tracking-widest uppercase">RESULTADO DA ANÁLISE</span>
                </div>

                <h1 className="text-3xl md:text-5xl font-poppins font-extrabold text-charcoal mb-4 leading-[1.1]">
                    Seu arquétipo é:<br />
                    <span className="text-xeroso-primary text-xeroso-orange">{archetype.name}</span>
                </h1>

                <div className="bg-[#FFF9F3]/80 backdrop-blur-sm border border-orange-100/50 p-5 md:p-6 rounded-[24px] mb-6">
                    <p className="text-lg md:text-xl text-xeroso-gray leading-relaxed font-inter font-medium">
                        {archetype.description}
                    </p>
                </div>

                <div className="flex flex-wrap gap-6">
                    <div>
                        <h3 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-3">
                            Famílias Olfativas
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {archetype.families.map((family) => (
                                <span
                                    key={family}
                                    className="bg-white border border-gray-100 text-charcoal text-xs font-bold px-4 py-2 rounded-full shadow-sm"
                                >
                                    {family}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-3">
                            Melhores Ocasiões
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {archetype.occasions.map((occasion) => (
                                <span
                                    key={occasion}
                                    className="bg-white border border-gray-100 text-charcoal text-xs font-bold px-4 py-2 rounded-full shadow-sm"
                                >
                                    {occasion}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
