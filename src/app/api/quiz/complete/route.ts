import { NextResponse } from 'next/server';
import { QuizAnswers, ArchetypeId, TestVersion } from '@/types';
import { calculateArchetype } from '@/lib/calculateArchetype';
import { getNextVersion } from '@/lib/versionAssignment';
import { selectPerfumes } from '@/lib/perfumes';
import { QUESTIONS } from '@/lib/questions';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { answers, email } = body as { answers: QuizAnswers; email: string };

        if (!answers || !email) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // 1. Calculate Archetype
        const arquetipo = calculateArchetype(answers);

        // 2. Assign A/B/C/D Version (Round-robin)
        const version = getNextVersion();

        // 3. Select Perfumes
        const gender = (answers.P0 === 'masculinas' ? 'M' : 'F') as 'M' | 'F';

        // Parse budget from P4
        // Options: ate_150, 150_300, 300_600, 600_1500, etc.
        // We need to map these IDs to actual PriceFilter objects
        // For now, we'll fetch the option definition to get the filter
        const budgetOption = QUESTIONS.find(q => q.id === 'P4')?.options?.find(o => o.id === answers.P4);
        const budgetFilter = budgetOption?.price_filter;

        const perfumes = selectPerfumes(arquetipo, gender, budgetFilter);

        // 4. Generate Submission ID (mock UUID)
        const submissionId = crypto.randomUUID();

        // In a real app, we would save to database here:
        // await db.quizSubmissions.create({ ... })

        console.log(`[Quiz Complete] Email: ${email}, Arch: ${arquetipo}, Ver: ${version}`);

        return NextResponse.json({
            success: true,
            submissionId,
            arquetipo,
            version,
            perfumes,
        });
    } catch (error) {
        console.error('Error processing quiz completion:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
