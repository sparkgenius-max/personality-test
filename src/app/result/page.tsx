'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { PersonalityChart } from '@/components/personality-chart';
import { PDFExport } from '@/components/pdf-export';
import { calculatePersonalityScores, determinePersonalityTypeTranslated, getPersonalityInsightsTranslated } from '@/lib/personality-scoring';
import { RotateCcw, Award, Lightbulb, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import type { QuizAnswer, PersonalityResult } from '@/types/personality';

export default function ResultPage() {
  const router = useRouter();
  const { t, language, isLoading: langLoading } = useLanguage();
  
  const chartRef = useRef<HTMLDivElement>(null);
  const [result, setResult] = useState<PersonalityResult | null>(null);
  const [insights, setInsights] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Wait for language to be loaded before processing results
    if (langLoading || typeof window === 'undefined') {
      return;
    }

    const savedAnswers = localStorage.getItem('quizAnswers');
    const savedIdentity = localStorage.getItem('userIdentity');
    
    if (!savedAnswers) {
      // No quiz data found, redirect to home
      router.push('/');
      return;
    }

    try {
      const answers: QuizAnswer[] = JSON.parse(savedAnswers);
      const identity = savedIdentity ? JSON.parse(savedIdentity) : undefined;
      
      // Calculate scores and determine personality type
      const scores = calculatePersonalityScores(answers);
      const personalityResult = determinePersonalityTypeTranslated(scores, identity, language);
      const personalityInsights = getPersonalityInsightsTranslated(scores, language);
      
      setResult(personalityResult);
      setInsights(personalityInsights);
      
      // Save result to localStorage for PDF export
      localStorage.setItem('personalityResult', JSON.stringify(personalityResult));
      
      setLoading(false);
    } catch (error) {
      console.error('Error processing quiz results:', error);
      router.push('/');
    }
  }, [router, language, langLoading]);

  const handleRetakeTest = (): void => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('quizAnswers');
      localStorage.removeItem('personalityResult');
    }
    router.push('/quiz');
  };

  const handleBackToHome = (): void => {
    router.push('/');
  };

  if (loading || !result || langLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">{t.result.analyzing}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Language Switcher */}
        <div className="flex justify-end mb-6">
          <LanguageSwitcher />
        </div>
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-600 p-3 rounded-full">
              <Award className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {result.identity ? `${result.identity.name}'s ${t.result.title}` : t.result.title}
          </h1>
          <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-lg px-4 py-1">
            {result.primaryType}
          </Badge>
          {result.identity && (
            <div className="mt-4 text-gray-600">
              <p>{t.result.age}: {result.identity.age} • {t.result.gender}: {result.identity.gender.charAt(0).toUpperCase() + result.identity.gender.slice(1).replace('-', ' ')}</p>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Chart */}
          <div ref={chartRef}>
            <PersonalityChart scores={result.scores} />
          </div>

          {/* Scores Breakdown */}
          <Card className="border-blue-100">
            <CardHeader>
              <CardTitle className="flex items-center text-xl text-gray-900">
                <TrendingUp className="w-5 h-5 mr-2" />
                {t.result.yourScores}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(result.scores).map(([dimension, score]) => {
                const percentage = Math.round(score * 20);
                const translatedDimension = t.personality.dimensions[dimension as keyof typeof t.personality.dimensions];
                
                return (
                  <div key={dimension} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{translatedDimension}</span>
                      <span className="text-blue-600 font-bold">{percentage}/100</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Description */}
        <Card className="mb-8 border-blue-100">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">{t.result.about}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed text-lg">
              {result.description}
            </p>
          </CardContent>
        </Card>

        {/* Insights */}
        {insights.length > 0 && (
          <Card className="mb-8 border-blue-100">
            <CardHeader>
              <CardTitle className="flex items-center text-xl text-gray-900">
                <Lightbulb className="w-5 h-5 mr-2" />
                {t.result.keyInsights}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {insights.map((insight: string, index: number) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 flex-shrink-0"></div>
                    <p className="text-gray-700">{insight}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recommendations */}
        <Card className="mb-8 border-blue-100">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">{t.result.recommendations}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {result.recommendations.map((recommendation: string, index: number) => (
                <div key={index} className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-gray-800 font-medium">{recommendation}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Separator className="my-8" />

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <PDFExport result={result} chartRef={chartRef} />
          
          <Button 
            onClick={handleRetakeTest}
            variant="outline" 
            size="lg"
            className="border-blue-200 hover:bg-blue-50"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            {t.result.actions.retakeTest}
          </Button>
          
          <Button 
            onClick={handleBackToHome}
            variant="ghost" 
            size="lg"
            className="hover:bg-blue-50"
          >
            {t.result.actions.backToHome}
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 p-6 bg-white rounded-lg border border-blue-100">
          <p className="text-sm text-gray-600 mb-2">
            <strong>Important:</strong> {t.result.footer.important}
          </p>
          <p className="text-xs text-gray-500">
            {t.result.footer.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}