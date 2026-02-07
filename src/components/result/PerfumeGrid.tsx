'use client';

import { motion } from 'framer-motion';
import { Perfume } from '@/types';

interface PerfumeGridProps {
    perfumes: Perfume[];
    onAffiliateClick: (perfumeId: string) => void;
}

const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            type: 'spring',
            stiffness: 300,
            damping: 25,
            delay: i * 0.08,
        },
    }),
};

export function PerfumeGrid({ perfumes, onAffiliateClick }: PerfumeGridProps) {
    return (
        <div className="mt-12">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-poppins font-bold text-charcoal">
                    Sua Seleção Personalizada
                </h3>
                <button className="flex items-center gap-2 text-xs font-bold text-gray-400 border border-gray-100 px-4 py-2 rounded-lg bg-white shadow-sm hover:bg-gray-50 transition-all">
                    <span>{'\u26A1'}</span> Filtrar por preço
                </button>
            </div>

            {/* 2-column grid on mobile, 3-column on desktop */}
            <div className="grid grid-cols-2 gap-3 md:grid-cols-2 lg:grid-cols-3 md:gap-4">
                {perfumes.map((perfume, index) => (
                    <motion.div
                        key={perfume.id}
                        custom={index}
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-50px' }}
                        className="bg-white rounded-card-primary shadow-card border border-gray-50 overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-highlight"
                    >
                        {/* Image & Badge Area */}
                        <div className="relative aspect-[4/5] bg-gradient-to-br from-[#FBFBFB] to-[#F5F5F5] flex items-center justify-center p-4 overflow-hidden">
                            <div className="absolute top-4 left-4 z-10 flex gap-2">
                                {index === 0 && (
                                    <span className="bg-xeroso-orange text-white text-[10px] font-black px-3 py-1 rounded-md shadow-sm">
                                        BEST SELLER
                                    </span>
                                )}
                                <span className="bg-white text-charcoal text-[10px] font-black px-2 py-1 rounded-md shadow-sm flex items-center gap-1">
                                    {'\u2B50'} 4.9
                                </span>
                            </div>

                            {/* Perfume Bottle Emoji (placeholder) */}
                            <motion.span
                                className="text-6xl drop-shadow-2xl"
                                whileHover={{ scale: 1.1, rotate: 3 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                            >
                                {'\uD83E\uDDF4'}
                            </motion.span>
                        </div>

                        {/* Info Area */}
                        <div className="p-3 md:p-4 flex flex-col flex-grow">
                            <p className="text-[10px] font-black text-xeroso-orange tracking-[0.2em] uppercase mb-1">
                                {perfume.marca}
                            </p>
                            <h4 className="text-sm md:text-base font-poppins font-black text-charcoal mb-1 leading-tight">
                                {perfume.nome}
                            </h4>
                            <p className="text-[10px] md:text-xs text-xeroso-gray leading-relaxed mb-2 line-clamp-2">
                                {perfume.descricao_curta}
                            </p>

                            {/* Tags - notas de topo */}
                            <div className="hidden md:flex flex-wrap gap-1.5 mb-3">
                                {perfume.notas_topo?.slice(0, 3).map(nota => (
                                    <span key={nota} className="text-[10px] font-bold bg-[#F9F9F9] text-gray-500 px-2 py-1 rounded-md">
                                        {nota}
                                    </span>
                                ))}
                            </div>

                            {/* Price & CTA */}
                            <div className="mt-auto border-t border-gray-50 pt-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
                                <div className="flex flex-col leading-none">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">POR APENAS</span>
                                    <span className="text-base md:text-lg font-poppins font-black text-charcoal">
                                        R$ {perfume.preco_medio.toFixed(2).replace('.', ',')}
                                    </span>
                                </div>
                                <motion.button
                                    onClick={() => {
                                        onAffiliateClick(perfume.id);
                                        window.open(perfume.link_afiliado, '_blank');
                                    }}
                                    className="h-8 md:h-10 px-3 md:px-5 rounded-full bg-xeroso-orange text-white text-[9px] md:text-[10px] font-black tracking-wider uppercase shadow-orange hover:bg-xeroso-orange-dark transition-all flex items-center gap-1 w-full md:w-auto justify-center"
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    Comprar Agora
                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                                    </svg>
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <p className="text-[10px] text-gray-300 text-center mt-12 leading-relaxed px-8">
                Nota de Transparência: Alguns dos links acima são afiliados. Isso significa que podemos ganhar uma pequena comissão se você fizer uma compra, sem nenhum custo extra para você. O selo "Mr. Xeroso" garante qualidade e performance.
            </p>
        </div>
    );
}
