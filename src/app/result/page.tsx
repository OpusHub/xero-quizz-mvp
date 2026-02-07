import { QuizProvider } from '@/contexts/QuizContext';
import ResultPage from '@/components/result/ResultPage';

export default function Page() {
    return (
        <QuizProvider>
            <ResultPage />
        </QuizProvider>
    );
}
