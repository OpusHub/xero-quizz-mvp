'use client';

import { QuizProvider } from '@/contexts/QuizContext';
import ResultPage from '@/components/result/ResultPage';
import { useParams } from 'next/navigation';
import { TestVersion } from '@/types';
import { useEffect, useState } from 'react';
import { useQuiz } from '@/contexts/QuizContext';

function ForceVersionWrapper({ children, version }: { children: React.ReactNode, version: TestVersion }) {
    const { setVersion, setState, arquetipo } = useQuiz();
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        // Force version for testing
        setVersion(version);

        // Ensure we have mock data if state is empty (for direct access testing)
        if (!arquetipo) {
            setState(prev => ({
                ...prev,
                arquetipo: 'classico_atemporal',
                isComplete: true,
                version: version,
                submissionId: 'test-direct-access',
                email: 'test@example.com',
                answers: {
                    P0: 'masculinas',
                    P1: 'classico',
                    P2: 'amadeirado',
                    P3: ['trabalho'],
                    P4: '300_600',
                    P5: 'sofisticado_discreto',
                    P6: 'nao_sei_qual_combina',
                    P7: 'test@example.com'
                },
                perfumes: [
                    {
                        id: 'm_bleu_chanel',
                        nome: 'Bleu de Chanel Eau de Parfum',
                        marca: 'Chanel',
                        genero: 'M' as const,
                        arquetipo_match: ['classico_atemporal' as const, 'sofisticado_discreto' as const],
                        familias: ['Amadeirado', 'Aromático'],
                        ocasioes: ['Trabalho', 'Noite', 'Encontros'],
                        intensidade: 'moderada' as const,
                        duracao_horas: 8,
                        preco_medio: 850,
                        link_afiliado: '#',
                        foto_url: '',
                        notas_topo: ['Limão', 'Hortelã'],
                        notas_coracao: ['Gengibre', 'Noz-moscada'],
                        notas_fundo: ['Sândalo', 'Cedro'],
                        descricao_curta: 'Atemporal, profundo e infinitamente sofisticado.',
                        confianca_score: 95
                    },
                    {
                        id: 'm_sauvage_elixir',
                        nome: 'Sauvage Elixir',
                        marca: 'Dior',
                        genero: 'M' as const,
                        arquetipo_match: ['conquistador_noturno' as const, 'aventureiro_ousado' as const],
                        familias: ['Aromático', 'Especiado'],
                        ocasioes: ['Noite', 'Encontros'],
                        intensidade: 'forte' as const,
                        duracao_horas: 12,
                        preco_medio: 1100,
                        link_afiliado: '#',
                        foto_url: '',
                        notas_topo: ['Canela', 'Noz-moscada'],
                        notas_coracao: ['Lavanda'],
                        notas_fundo: ['Sândalo', 'Alcaçuz'],
                        descricao_curta: 'Fresco, bruto e nobre ao mesmo tempo.',
                        confianca_score: 90
                    },
                    {
                        id: 'm_acua_di_gio',
                        nome: 'Acqua di Giò Profondo',
                        marca: 'Giorgio Armani',
                        genero: 'M' as const,
                        arquetipo_match: ['classico_atemporal' as const, 'esportivo_energetico' as const],
                        familias: ['Aquático', 'Fougère'],
                        ocasioes: ['Dia a dia', 'Trabalho'],
                        intensidade: 'moderada' as const,
                        duracao_horas: 7,
                        preco_medio: 650,
                        link_afiliado: '#',
                        foto_url: '',
                        notas_topo: ['Notas Oceânicas', 'Bergamota'],
                        notas_coracao: ['Alecrim', 'Lavanda'],
                        notas_fundo: ['Âmbar', 'Patchouli'],
                        descricao_curta: 'A pureza e o frescor do mar.',
                        confianca_score: 88
                    }
                ]
            }));
        }

        // Small delay to ensure state propagates
        const timeout = setTimeout(() => setIsReady(true), 150);
        return () => clearTimeout(timeout);
    }, [version, setVersion, setState, arquetipo]);

    if (!isReady) return (
        <div className="min-h-screen bg-cream-warm flex items-center justify-center">
            <div className="animate-spin h-8 w-8 text-xeroso-orange">🧴</div>
        </div>
    );

    return <>{children}</>;
}

export default function Page() {
    const params = useParams();
    const version = (params.version as string).toUpperCase() as TestVersion;

    if (!['A', 'B', 'C', 'D'].includes(version)) {
        return <div>Versão inválida</div>;
    }

    return (
        <QuizProvider>
            <ForceVersionWrapper version={version}>
                <ResultPage />
            </ForceVersionWrapper>
        </QuizProvider>
    );
}
