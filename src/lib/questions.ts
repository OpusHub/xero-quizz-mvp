import { Question, QuestionOption } from '@/types';

export const QUESTIONS: Question[] = [
    // P0 - Gender
    {
        id: 'P0',
        category: 'GÊNERO',
        title: 'Para começar...',
        subtitle: 'Você busca fragrâncias:',
        type: 'single',
        options: [
            {
                id: 'masculinas',
                label: 'MASCULINAS',
                emoji: '🧔',
                subtitle: 'Fragrâncias para homens',
            },
            {
                id: 'femininas',
                label: 'FEMININAS',
                emoji: '👩',
                subtitle: 'Fragrâncias para mulheres',
            },
        ],
    },
    // ... (Full question content as previously defined) ...
    // P1 - Visual Vibe
    {
        id: 'P1',
        category: 'VISUAL VIBE',
        title: 'Qual dessas vibes combina mais com você?',
        type: 'single',
        options: [
            {
                id: 'classico',
                label: 'Clássico',
                subtitle: 'Sofisticado & Atemporal',
                arquetipo_weight: {
                    classico_atemporal: 3,
                    sofisticado_discreto: 2,
                },
            },
            {
                id: 'moderno',
                label: 'Moderno',
                subtitle: 'Urbano & Minimalista',
                arquetipo_weight: {
                    moderno_urbano: 3,
                    aventureiro_ousado: 1,
                },
            },
            {
                id: 'elegante',
                label: 'Elegante',
                subtitle: 'Refinado & Luxuoso',
                arquetipo_weight: {
                    romantico_sedutor: 3,
                    sofisticado_discreto: 2,
                },
            },
            {
                id: 'fresh',
                label: 'Fresh',
                subtitle: 'Energético & Jovem',
                arquetipo_weight: {
                    esportivo_energetico: 3,
                    aventureiro_ousado: 1,
                },
            },
        ],
    },

    // P2 - Olfactive Family
    {
        id: 'P2',
        category: 'FAMÍLIA OLFATIVA',
        title: 'Que tipo de cheiro te atrai mais?',
        type: 'single',
        options: [
            {
                id: 'amadeirado',
                label: 'Amadeirado',
                subtitle: 'Notas de sândalo, cedro e tabaco',
                emoji: '🪵',
                arquetipo_weight: {
                    classico_atemporal: 3,
                    aventureiro_ousado: 2,
                },
            },
            {
                id: 'fresco_citrico',
                label: 'Fresco / Cítrico',
                subtitle: 'Notas de limão, hortelã e oceano',
                emoji: '🍋',
                arquetipo_weight: {
                    esportivo_energetico: 3,
                    moderno_urbano: 2,
                },
            },
            {
                id: 'floral',
                label: 'Floral',
                subtitle: 'Notas de rosas, jasmim e lavanda',
                emoji: '🌸',
                arquetipo_weight: {
                    romantico_sedutor: 3,
                    sofisticado_discreto: 1,
                },
            },
            {
                id: 'doce_oriental',
                label: 'Doce / Oriental',
                subtitle: 'Notas de baunilha, âmbar e especiarias',
                emoji: '🍯',
                arquetipo_weight: {
                    conquistador_noturno: 3,
                    romantico_sedutor: 2,
                },
            },
            {
                id: 'ousado_niche',
                label: 'Ousado / Niche',
                subtitle: 'Notas exóticas, couro e combinações únicas',
                emoji: '🦅',
                arquetipo_weight: {
                    aventureiro_ousado: 3,
                    conquistador_noturno: 2,
                },
            },
        ],
    },

    // P3 - Occasion (Multiple Choice)
    {
        id: 'P3',
        category: 'OCASIÃO',
        title: 'Onde você mais usa perfume?',
        subtitle: 'Pode marcar mais de uma opção',
        type: 'multiple',
        options: [
            {
                id: 'dia_a_dia',
                label: 'Dia a dia',
                emoji: '☀️',
                arquetipo_weight: {
                    esportivo_energetico: 2,
                    moderno_urbano: 1,
                },
            },
            {
                id: 'noite',
                label: 'Noite',
                emoji: '🌙',
                arquetipo_weight: {
                    conquistador_noturno: 3,
                    aventureiro_ousado: 1,
                },
            },
            {
                id: 'trabalho',
                label: 'Trabalho',
                emoji: '💼',
                arquetipo_weight: {
                    sofisticado_discreto: 2,
                    classico_atemporal: 1,
                },
            },
            {
                id: 'encontros',
                label: 'Encontros',
                emoji: '❤️',
                arquetipo_weight: {
                    romantico_sedutor: 3,
                    conquistador_noturno: 2,
                },
            },
            {
                id: 'academia',
                label: 'Academia',
                emoji: '🏋️',
                arquetipo_weight: {
                    esportivo_energetico: 3,
                },
            },
            {
                id: 'especiais',
                label: 'Ocasiões Especiais',
                emoji: '🎉',
                arquetipo_weight: {
                    classico_atemporal: 2,
                    sofisticado_discreto: 2,
                },
            },
        ],
    },

    // P4 - Budget
    {
        id: 'P4',
        category: 'INVESTIMENTO',
        title: 'Quanto você toparia investir num perfume REALMENTE BOM?',
        type: 'single',
        options: [
            {
                id: 'ate_150',
                label: 'Até R$150',
                emoji: '💸',
                subtitle: 'Quero economia inteligente',
                price_filter: { max: 150 },
            },
            {
                id: '150_300',
                label: 'R$150 - 300',
                emoji: '💰',
                subtitle: 'Equilíbrio custo-benefício',
                price_filter: { min: 150, max: 300 },
            },
            {
                id: '300_600',
                label: 'R$300 - 600',
                emoji: '💎',
                subtitle: 'Invisto em qualidade premium',
                price_filter: { min: 300, max: 600 },
            },
            {
                id: '600_1500',
                label: 'R$600 - 1.500',
                emoji: '🔥',
                subtitle: 'Posso investir em designer/nicho',
                price_filter: { min: 600, max: 1500 },
            },
            {
                id: '1500_plus',
                label: 'R$1.500+',
                emoji: '✨',
                subtitle: 'Quero o melhor, sem olhar preço',
                price_filter: { min: 1500 },
            },
            {
                id: 'nunca_comprei',
                label: 'Nunca comprei / Não sei',
                emoji: '🤔',
                price_filter: { max: 300 },
            },
        ],
    },

    // P5 - Desired Perception
    {
        id: 'P5',
        category: 'PERCEPÇÃO DESEJADA',
        title: 'Como você quer que as pessoas te percebam?',
        type: 'single',
        options: [
            {
                id: 'sofisticado_discreto',
                label: 'Sofisticado e Discreto',
                emoji: '🌸',
                subtitle: 'Você chega sem alarde, mas quem repara se impressiona. Sua presença é sutil, mas memorável.',
                arquetipo_weight: {
                    sofisticado_discreto: 3,
                    classico_atemporal: 2,
                },
            },
            {
                id: 'marcante_inesquecivel',
                label: 'Marcante e Inesquecível',
                emoji: '⚡',
                subtitle: 'Você entra, todos notam e lembram depois. Sua presença é impactante e você não tem medo disso.',
                arquetipo_weight: {
                    conquistador_noturno: 3,
                    aventureiro_ousado: 2,
                },
            },
            {
                id: 'versatil_surpreendente',
                label: 'Versátil e Surpreendente',
                emoji: '🎭',
                subtitle: 'Depende do dia e do momento. Você não se limita a uma única identidade.',
                arquetipo_weight: {
                    moderno_urbano: 2,
                    aventureiro_ousado: 2,
                    romantico_sedutor: 1,
                },
            },
        ],
    },

    // P6 - Pain Point
    {
        id: 'P6',
        category: 'MAIOR DESAFIO',
        title: 'Qual sua MAIOR treta ao escolher perfume?',
        type: 'single',
        options: [
            {
                id: 'nao_sei_qual_combina',
                label: 'Não sei qual combina comigo',
                emoji: '😰',
            },
            {
                id: 'muito_caros',
                label: 'Perfumes bons são muito caros',
                emoji: '💸',
            },
            {
                id: 'medo_de_comprar',
                label: 'Pesquiso muito online mas tenho medo de comprar',
                emoji: '🛒',
            },
            {
                id: 'compro_arrependo',
                label: 'Compro e me arrependo depois',
                emoji: '😔',
            },
            {
                id: 'nao_duram',
                label: 'Não duram o suficiente',
                emoji: '⏱️',
            },
            {
                id: 'nao_entendo',
                label: 'Não entendo nada de perfumaria',
                emoji: '💡',
            },
        ],
    },

    // P7 - Email Capture
    {
        id: 'P7',
        category: 'CONCLUÍDO',
        title: '🎯 Seu Perfume Ideal Está Pronto!',
        subtitle: 'Analisamos suas respostas e encontramos as 5 fragrâncias perfeitas para o seu perfil + onde comprar com os melhores preços.',
        type: 'email',
    },
];

export function getQuestionById(id: string): Question | undefined {
    return QUESTIONS.find(q => q.id === id);
}

export function getOptionById(questionId: string, optionId: string): QuestionOption | undefined {
    const question = QUESTIONS.find(q => q.id === questionId);
    return question?.options?.find(o => o.id === optionId);
}
