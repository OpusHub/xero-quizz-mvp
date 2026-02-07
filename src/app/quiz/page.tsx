import { QuizProvider } from '@/contexts/QuizContext';
import QuizPage from '@/components/quiz/QuizPage';

export default function Page() {
    return (
        <QuizProvider>
            <QuizPage />
        </QuizProvider>
    );
}
