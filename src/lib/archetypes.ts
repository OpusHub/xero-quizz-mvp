import { Archetype, ArchetypeId } from '@/types';

export const ARCHETYPES: Record<ArchetypeId, Archetype> = {
    classico_atemporal: {
        id: 'classico_atemporal',
        name: 'Clássico Atemporal',
        emoji: '🎩',
        description: 'Você aprecia elegância tradicional. Sua escolha olfativa é sofisticada e atemporal, como um terno bem cortado ou um vestido preto impecável. Você valoriza qualidade sobre tendências e busca fragrâncias que transmitam confiança e maturidade.',
        families: ['Amadeirado', 'Chipre', 'Fougère'],
        occasions: ['Trabalho formal', 'Eventos de gala', 'Reuniões importantes'],
    },

    conquistador_noturno: {
        id: 'conquistador_noturno',
        name: 'Conquistador Noturno',
        emoji: '🌃',
        description: 'Você é alguém que não passa despercebido. Sua presença é marcante, especialmente à noite. Fragrâncias intensas e sensuais são sua assinatura. Você gosta de causar impacto e deixar uma impressão duradoura.',
        families: ['Oriental', 'Doce/Gourmand', 'Amadeirado Oriental'],
        occasions: ['Noite', 'Encontros', 'Festas'],
    },

    sofisticado_discreto: {
        id: 'sofisticado_discreto',
        name: 'Sofisticado Discreto',
        emoji: '💼',
        description: 'Você prefere elegância sutil. Sua presença é refinada sem ser chamativa. Perfumes de qualidade que não gritam, mas sussurram classe. Você entende que menos é mais e aprecia a sofisticação silenciosa.',
        families: ['Floral suave', 'Amadeirado leve', 'Aromático'],
        occasions: ['Dia a dia', 'Trabalho', 'Encontros casuais'],
    },

    esportivo_energetico: {
        id: 'esportivo_energetico',
        name: 'Esportivo Energético',
        emoji: '🏃',
        description: 'Você é ativo, jovem de espírito e busca fragrâncias que acompanhem seu ritmo. Frescor e energia são essenciais. Você valoriza perfumes leves que funcionam bem em movimento e te mantêm confiante durante todo o dia.',
        families: ['Cítrico', 'Aquático', 'Aromático fresh'],
        occasions: ['Academia', 'Dia a dia', 'Atividades ao ar livre'],
    },

    romantico_sedutor: {
        id: 'romantico_sedutor',
        name: 'Romântico Sedutor',
        emoji: '❤️',
        description: 'Você aprecia o poder da sedução sutil. Fragrâncias florais, doces e envolventes são sua escolha para criar conexões memoráveis. Você usa perfume como uma ferramenta de encanto e conquista.',
        families: ['Floral', 'Floral Oriental', 'Gourmand suave'],
        occasions: ['Encontros', 'Jantares', 'Ocasiões especiais'],
    },

    moderno_urbano: {
        id: 'moderno_urbano',
        name: 'Moderno Urbano',
        emoji: '🌆',
        description: 'Você é contemporâneo e minimalista. Busca fragrâncias clean, modernas e versáteis que funcionam em múltiplos contextos urbanos. Você valoriza praticidade sem abrir mão de estilo e sofisticação.',
        families: ['Aquático', 'Aromático moderno', 'Amadeirado clean'],
        occasions: ['Trabalho', 'Dia a dia', 'Happy hour'],
    },

    aventureiro_ousado: {
        id: 'aventureiro_ousado',
        name: 'Aventureiro Ousado',
        emoji: '🦅',
        description: 'Você não tem medo de arriscar. Busca fragrâncias únicas, niche, que desafiam convenções e expressam individualidade radical. Você quer se destacar e não segue a manada.',
        families: ['Niche/Couro', 'Oriental complexo', 'Combinações inusitadas'],
        occasions: ['Noite', 'Eventos criativos', 'Qualquer lugar que permita autenticidade'],
    },
};

export const ARCHETYPE_SIMILARITY: Record<ArchetypeId, ArchetypeId[]> = {
    classico_atemporal: ['sofisticado_discreto', 'conquistador_noturno'],
    conquistador_noturno: ['romantico_sedutor', 'aventureiro_ousado'],
    sofisticado_discreto: ['classico_atemporal', 'romantico_sedutor'],
    esportivo_energetico: ['moderno_urbano'],
    romantico_sedutor: ['conquistador_noturno', 'sofisticado_discreto'],
    moderno_urbano: ['esportivo_energetico', 'aventureiro_ousado'],
    aventureiro_ousado: ['conquistador_noturno', 'moderno_urbano'],
};

export function getArchetype(id: ArchetypeId): Archetype {
    return ARCHETYPES[id];
}

export function getSimilarArchetypes(id: ArchetypeId): ArchetypeId[] {
    return ARCHETYPE_SIMILARITY[id] || [];
}
