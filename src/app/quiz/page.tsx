'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { QuizQuestion } from '@/components/quiz-question';
import { personalityQuestionsTranslated } from '@/lib/personality-data-translated';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import type { QuizAnswer } from '@/types/personality';

export default function QuizPage() {
  const router = useRouter();
  const { t, language, isLoading } = useLanguage();
  
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  
  const personalityQuestions = personalityQuestionsTranslated[language];
  const totalQuestions = personalityQuestions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  // Load saved answers from localStorage on component mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedAnswers = localStorage.getItem('quizAnswers');
      if (savedAnswers) {
        try {
          setAnswers(JSON.parse(savedAnswers));
        } catch (error) {
          console.error('Error parsing saved answers:', error);
        }
      }
    }
  }, []);

  // Save answers to localStorage whenever answers change
  useEffect(() => {
    if (typeof window !== 'undefined' && answers.length > 0) {
      localStorage.setItem('quizAnswers', JSON.stringify(answers));
    }
  }, [answers]);

  const getCurrentAnswer = (): number | undefined => {
    const answer = answers.find((a: QuizAnswer) => a.questionId === personalityQuestions[currentQuestion].id);
    return answer?.score;
  };

  const handleAnswerChange = (score: number): void => {
    const questionId = personalityQuestions[currentQuestion].id;
    const newAnswers = answers.filter((a: QuizAnswer) => a.questionId !== questionId);
    newAnswers.push({ questionId, score });
    setAnswers(newAnswers);
  };

  const handleNext = (): void => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = (): void => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleFinish = (): void => {
    if (answers.length === totalQuestions) {
      router.push('/result');
    }
  };

  const isCurrentQuestionAnswered = (): boolean => {
    return getCurrentAnswer() !== undefined;
  };

  const isLastQuestion = currentQuestion === totalQuestions - 1;
  const canProceed = isCurrentQuestionAnswered();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Language Switcher */}
        <div className="flex justify-end mb-6">
          <LanguageSwitcher />
        </div>
        
        {/* Header */}
        <Card className="mb-8 border-blue-100">
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <CardTitle className="text-2xl text-gray-900">
                {t.quiz.title}
              </CardTitle>
              <div className="text-sm text-gray-600 bg-blue-100 px-3 py-1 rounded-full">
                {t.quiz.question} {currentQuestion + 1} {t.quiz.of} {totalQuestions}
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>{t.quiz.progress}</span>
                <span>{Math.round(progress)}% {t.quiz.complete}</span>
              </div>
              <Progress value={progress} className="w-full h-2 bg-blue-100" />
            </div>
          </CardHeader>
        </Card>

        {/* Question */}
        <div className="mb-8">
          <QuizQuestion
            question={personalityQuestions[currentQuestion]}
            value={getCurrentAnswer()}
            onChange={handleAnswerChange}
          />
        </div>

        {/* Navigation */}
        <Card className="border-blue-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="border-blue-200 hover:bg-blue-50"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                {t.quiz.navigation.previous}
              </Button>

              <div className="flex items-center space-x-4">
                {/* Answer indicators */}
                <div className="flex space-x-1">
                  {personalityQuestions.map((_: any, index: number) => {
                    const isAnswered = answers.some((a: QuizAnswer) => a.questionId === personalityQuestions[index].id);
                    const isCurrent = index === currentQuestion;
                    
                    return (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full ${
                          isCurrent
                            ? 'bg-blue-600'
                            : isAnswered
                            ? 'bg-green-500'
                            : 'bg-gray-300'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {isLastQuestion ? (
                <Button
                  onClick={handleFinish}
                  disabled={!canProceed}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  {t.quiz.navigation.seeResults}
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  disabled={!canProceed}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {t.quiz.navigation.next}
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>

            {!canProceed && (
              <div className="text-center mt-4 text-sm text-orange-600 bg-orange-50 p-2 rounded">
                {t.quiz.pleaseSelect}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Instructions */}
        <div className="mt-6 text-center text-sm text-gray-600 bg-white p-4 rounded-lg border border-blue-100">
          <p>
            <strong>{t.quiz.instructions.title}</strong> {t.quiz.instructions.content}
          </p>
        </div>
      </div>
    </div>
  );
}