import { QuizAnswers, ArchetypeId } from '@/types';
import { QUESTIONS } from './questions';

// Peso multiplicador por pergunta conforme spec
const PESO_PERGUNTA: Partial<Record<keyof QuizAnswers, number>> = {
    P1: 3,  // Visual Vibe — ALTO
    P2: 3,  // Família Olfativa — ALTO
    P3: 2,  // Ocasião (soma múltiplas) — MÉDIO
    P5: 3,  // Percepção Desejada — ALTO
    P6: 1,  // Pain Point — BAIXO
};

function computeScores(answers: QuizAnswers): Record<ArchetypeId, number> {
    const scores: Record<ArchetypeId, number> = {
        classico_atemporal: 0,
        conquistador_noturno: 0,
        sofisticado_discreto: 0,
        esportivo_energetico: 0,
        romantico_sedutor: 0,
        moderno_urbano: 0,
        aventureiro_ousado: 0,
    };

    (Object.keys(answers) as Array<keyof QuizAnswers>).forEach((questionId) => {
        const answerValue = answers[questionId];
        if (!answerValue) return;

        const question = QUESTIONS.find((q) => q.id === questionId);
        if (!question?.options) return;

        // Multiplicador da pergunta (0 para P0, P4, P7 que não afetam arquétipo)
        const questionWeight = PESO_PERGUNTA[questionId] ?? 0;
        if (questionWeight === 0) return;

        const selectedOptions = Array.isArray(answerValue) ? answerValue : [answerValue];

        selectedOptions.forEach((optionId) => {
            const option = question.options?.find((o) => o.id === optionId);
            if (option?.arquetipo_weight) {
                Object.entries(option.arquetipo_weight).forEach(([archetype, weight]) => {
                    if (archetype in scores) {
                        scores[archetype as ArchetypeId] += weight * questionWeight;
                    }
                });
            }
        });
    });

    return scores;
}

export function calculateArchetype(answers: QuizAnswers): ArchetypeId {
    const scores = computeScores(answers);

    let maxScore = -1;
    let winner: ArchetypeId = 'classico_atemporal';

    Object.entries(scores).forEach(([archetype, score]) => {
        if (score > maxScore) {
            maxScore = score;
            winner = archetype as ArchetypeId;
        }
    });

    return winner;
}

export function getArchetypeScores(answers: QuizAnswers): Record<ArchetypeId, number> {
    return computeScores(answers);
}
